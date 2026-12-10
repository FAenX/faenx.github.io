# Why We Deleted Our Metrics Exporter

> Draft date: 2026-12-10
> Domain: Data Platform Engineering
> Status: Published
> LinkedIn URL: [to fill after posting]
> Medium URL: [to fill after posting]

---

The system was stuck at zero executors. The autoscaler said "no jobs running, nothing to scale." The jobs said "no executors available, pending." Both were right. The exporter we built to feed the autoscaler its scaling signal was counting the wrong thing, and the wrong thing was zero by definition when the system was empty. We had engineered a circular dependency into the architecture and called it a metrics pipeline.

## The problem with one tier

The upstream query engine had no elastic executor scaling. One executor tier handled everything: small interactive queries from dashboards and large analytics workloads that pulled gigabytes through memory. You sized the cluster for the worst case. That meant overprovisioning for interactive traffic most of the time, or underprovisioning and watching large queries run out of memory.

We needed elastic scaling. Two executor tiers: small for interactive queries, large for analytics and ETL. Both tiers should scale to zero when idle. The question was how to drive the scaling decision.

## The exporter

We built a sidecar metrics exporter. It ran alongside the query engine coordinator, polled the job queue, and published metrics that KEDA could read. KEDA is a Kubernetes-based event-driven autoscaler. It reads a metric and scales a Deployment or StatefulSet up or down based on thresholds you configure.

The exporter's logic was straightforward. Count the number of running jobs. If running jobs exceed a threshold, scale up. If running jobs drop below a threshold, scale down. The metric was `dremio_running_jobs`.

This is the standard pattern for KEDA. You expose a metric, KEDA reads it, KEDA scales the workload. Redis queue depth, Kafka lag, Prometheus counter. Count the thing that represents work, scale based on the count.

The exporter worked fine when executors were already running. Jobs landed, the count went up, KEDA scaled. Jobs finished, the count dropped, KEDA scaled down. We tested it under load and watched the executor pools grow and shrink.

Then we tested scale-to-zero.

## The circular dependency

Scale the executors to zero. Submit a query. The query enters the queue. The coordinator tries to assign it to an executor. There are no executors. The job sits in the pending state.

The exporter polls the job queue. It counts running jobs. The query is not running. It is pending. The count is zero. KEDA reads zero. No scale-up triggered.

The query stays pending. The exporter polls again. Still zero running jobs. KEDA reads zero again. Nothing happens.

The system is in equilibrium at zero. The autoscaler needs running jobs to scale up. Running jobs need executors to run on. Executors need the autoscaler to scale them up. The dependency is circular, and the cycle has no entry point when the system is empty.

```yaml
# The exporter's metric
dremio_running_jobs{tier="small"} 0
dremio_running_jobs{tier="large"} 0

# KEDA's scaling rule
scaleUpThreshold: 2  # scale up when running_jobs > 2
```

The threshold is never met because running jobs is always zero when there are no executors to run them. The metric measures the state of the system after work has started, not the intent to do work.

We tried patching the exporter to count pending jobs as well. That introduced a different problem: a single pending job would trigger scale-up, the executor would start, the job would run and finish, and then the executor would sit idle until KEDA scaled it back down. With noisy traffic, the cluster thrashed. With quiet traffic, executors started for one query and shut down thirty seconds later.

Counting pending jobs also meant the exporter had to understand the difference between a job that was pending because no executors were available and a job that was pending because the coordinator was processing it. That logic belongs in the query engine, not in a sidecar that scrapes its API.

## What we did instead

We deleted the exporter.

The query engine coordinator already knows how many executors it needs. It classifies every incoming query as small or large using the queue name as the primary signal and the plan cost as a secondary fallback. It knows which tier the query should run on. It knows how many queries are in each queue. The information that the exporter was trying to reconstruct from the outside was already inside the coordinator.

Instead of exporting a metric about the system's current state, the coordinator publishes its intent. For each tier, it publishes a Prometheus gauge that says how many executors it wants:

```java
// In the ElasticResourceAllocator
Gauge.builder("elastic.desired.small", () -> desiredSmallExecutors)
    .register(meterRegistry);

Gauge.builder("elastic.desired.large", () -> desiredLargeExecutors)
    .register(meterRegistry);
```

The coordinator computes the desired count from the queue depth and the queries in flight. If there are three small queries in the queue and two small executors running, the gauge reads `3`. If there are no queries, the gauge reads `0`.

An event-driven autoscaler reads those gauges through native Prometheus triggers and scales the corresponding StatefulSet. No middleman. No polling. No inference about what the coordinator wants. The coordinator says what it wants, and the autoscaler makes it happen.

The key change is the signal source. The exporter reported system state: how many jobs are running. The coordinator reports system intent: how many executors I need. State is a lagging indicator when the system is empty. Intent is available immediately.

QueueType is the single source of truth for tier classification. The scaling logic and the downstream tag filter both read the same overridden classification, so tier routing always agrees. A query classified as large by the allocator is also tagged as large by the executor selector. This fixed a separate bug where large queries were landing on small executors and running out of memory.

## What went wrong later

The direct-gauge approach fixed the circular dependency. It also exposed problems the exporter had been hiding.

The first problem was cold start. When an executor starts, it takes time to register with the coordinator. During that window, the coordinator has no jobs registered on the new executor, so the idle-reset thread sees zero activity and starts counting down. If the startup takes longer than the idle threshold, the thread resets the gauge to zero before the executor has done any work. The autoscaler scales the executor right back down.

We added a cold-start guard. The guard suppresses the idle-reset countdown during executor startup, when no jobs are registered yet. A wall-clock backstop force-resets the gauges after 90 minutes if they are stuck non-zero with no active jobs, so a broken executor does not keep the pool alive forever.

The idle-reset thread itself runs in the background and resets the gauges to zero after 30 minutes of inactivity. This is what drives scale-to-zero. When the coordinator stops publishing non-zero desired counts, the gauges drop, and the autoscaler removes the executors.

The second problem was fail-fast. Large queries were queuing behind small executors when no large executors were available, waiting for the autoscaler to spin one up. The queue grew, latency spiked, and the query eventually ran on a small executor anyway because the allocator gave up waiting. We changed the allocator to fail fast: if no large-tagged executors are available, the query is rejected immediately instead of falling back to a small executor and risking OOM. The client retries, and by then the large executor has started.

The third problem was operational. Deleting the exporter meant deleting the Kubernetes API client it used to query pod status, and deleting the ResourcePlatform abstraction that sat between the exporter and the cluster API. Read-only RBAC is all that remains. Fewer moving parts, fewer permissions, fewer things to break. But the operational visibility we lost from the exporter, the ability to see job counts and executor status through a sidecar, had to be replaced with queries to the coordinator's metrics endpoint directly. That is a better source of truth, but it required updating dashboards and runbooks.

## The principle

When the scaling signal depends on the thing being scaled, the system can never start. The exporter counted running jobs, but running jobs require executors, and executors require the autoscaler, and the autoscaler requires the count of running jobs. The cycle has no entry point at zero.

The signal must come from workload intent, not workload state. The coordinator knows how many executors it needs before any of them are running. Publishing that intent directly, as a gauge, breaks the cycle. The autoscaler reads intent and acts on it. The system starts from zero because intent is non-zero before state is.

---

## Diagram

![Circular dependency vs. direct gauge publishing](./2026-12-10-why-we-deleted-our-metrics-exporter.svg)

---

## LinkedIn version

We built a KEDA-based metrics exporter to drive elastic executor scaling on a data lakehouse query engine. The exporter counted running jobs and fed the count to KEDA. It worked fine under load. Then we tested scale-to-zero and the system got stuck.

The exporter counted running jobs. With zero executors, all jobs were pending, not running. The count was zero. KEDA read zero. No scale-up. The system stayed at zero. The scaling signal depended on the thing being scaled, and the cycle had no entry point.

The fix was deleting the exporter. The coordinator now publishes desired executor counts directly as Prometheus gauges. The autoscaler reads intent, not state. The system starts from zero because intent is non-zero before state is.

Read the full article: https://faenx.github.io/blog/why-we-deleted-our-metrics-exporter/

---

## Revision checklist (from docs/writing.md)

- [x] Opening states the stakes within the first 2-3 sentences
- [x] No sentence could move unchanged into an article on another topic
- [x] Every claim of importance carries a fact
- [x] Contrast constructions, groups of three, and signpost phrases are rare and deliberate
- [x] Sentence rhythm is varied; at least one paragraph commits to a view
- [x] Ending adds something; it does not repeat
- [x] Every fact, number, and code example traces to the repos or data.ts
- [x] Would the intended reader say it this way?
- [x] No invented metrics, experiences, or quotes
