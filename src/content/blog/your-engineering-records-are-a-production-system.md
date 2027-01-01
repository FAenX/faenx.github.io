---
title: "Your Engineering Records Are a Production System"
date: "2026-12-13"
domain: "platform-engineering"
description: "Locks pinned to versions that no longer exist, evidence at paths nobody resolves. Records rot and need validation, integrity, identity and garbage collection."
keywords: ["platform engineering", "process architecture", "record validation", "ai-assisted development", "contract engineering", "data integrity"]
tags: ["process architecture", "record validation", "data integrity", "ai-assisted development"]
draft: false
---

The lock file said the protocol was at version 3.1.0, released and stable. The skills it certified had moved past that point weeks earlier. Nothing in the file was corrupt. It described a repository that no longer existed, and every check that trusted it inherited the error.

We found this the boring way: a validator failed on an unrelated change, and the failure traced back to a lock file certifying a ref the code had already left behind. Five record types were wrong in that repository, all in different ways, none of them the result of anyone being careless. That afternoon produced a correction sweep and, eventually, a redesign of how we think about process records. The records a process generates are a production system. They drift, they rot, they lie, and they need an architecture that assumes it.

## What an AI-assisted process actually produces

The contract-driven engineering protocol we run on [Rusha](/projects/rusha/) is published as [contract-engineering-skills](https://github.com/Rusha-Corp/contract-engineering-skills). Each unit of work, a packet, carries a spec, decision records, a threat model, evidence files, a handoff record, tracker events, and a lock file that certifies which versions of which skills the work ran under. That is eight record types per packet, and the protocol has run task packets into the high thirties.

The code lives in git. The reasoning lives in the records. If the records are wrong, the next session, human or agent, inherits a corrupted map of why the system is the way it is. You can rebuild code from first principles. You cannot rebuild decisions you never recorded correctly.

Here is what the records looked like when we finally ran validators over the whole store:

- The lock file pinned skill hashes to a release ref that the skills had already moved past. The hash check compared skills at a ref where they no longer matched.
- Evidence was referenced by file path. The validator resolves evidence by ID. Every one of those references was silently unresolvable.
- Handoff records were missing the structured sender and receiver-status fields the graph rules require. Records that could not be validated, in a store whose entire purpose is validity.
- Packets carried `owner: droid` as a bare string. When you come back a month later and ask who decided this, a string that says "droid" answers nothing.
- Baseline references contained file paths but no commit SHA, so the lineage of "what did this packet start from" was anchored to nothing.

Read that list again and notice what it does not contain. It contains no bugs, no malice, and no typos. Every one of those records was correct, or close enough, on the day it was written. The rot came from movement around the records: the schema evolved, the refs moved, the packets closed and aged. Records rot for the same reason production data rots. The world moves and the record stays.

## The wrong approach: records as documentation

The standard treatment of process records is the documentation treatment. Write them, link them, file them, trust them. When someone notices something odd, they fix the file in front of them and move on.

This fails in two ways. First, nobody reads the records until something is already wrong, so drift compounds silently. A stale lock does not announce itself; it waits for a validator, or worse, for a decision made on top of it. Second, ad-hoc fixes are invisible. Someone patches a file, the patch itself leaves no record, and the store now contains a corrected record whose correction history is gone. A process store that cannot explain its own corrections is a process store you cannot trust during an incident, which is precisely when you need it.

The deeper mistake is the category error. Documentation is prose for humans, and its standard is readability. Records are data consumed by tools and future sessions, and their standard is validity. Applying the documentation treatment to data produces exactly what we had: a store that reads fine and resolves nothing.

## What we did instead: run the records like production data

Production data systems earned their architecture the hard way: schema enforcement, integrity checks, identity on every row, and garbage collection. We applied the same four moves to the record store. All of it is in the public repository, in the validators and the correction sweep.

**Validate records like code.** Continuous integration now runs three kinds of validators over the record store. Schema validators check types and required fields. Graph-rules validators check that references resolve: a handoff names a sender, an evidence reference matches a real evidence ID. Packet-rules validators check scope and lineage: every changed file is claimed by some packet, and every packet's baseline carries a 40-character commit SHA. A record that fails validation does not merge. This is what caught all five failures, not review. No human reads a lock file closely enough to notice that a hash was computed at a ref two weeks stale. A validator does, every time, for free.

**Integrity data must describe the present.** The lock file now pins the ref that its hashes were actually computed at, and its status field says `development` when the content is unreleased. This sounds like a small thing. It is not. An integrity file that describes the past is a lie with a version number on it, and every consumer downstream inherits the lie. When the pinned ref and the real ref diverge, the correct move is to update the pin or the content, never to let the certificate stand.

**Ownership is an identity, not a string.** A record owned by the string `droid` is a record with no owner. The corrected records carry a structured owner: identity, identity type, an authentication reference, and a signature timestamp.

```yaml
# Before
owner: droid

# After
owner:
  identity: emmanuel
  identity_type: human
  authentication_ref: gpg-signed-commit
  signed_at: "2026-11-16T18:19Z"
```

The question a record exists to answer is "who decided this, and how would I verify it." A bare string answers neither half. The same discipline applies to agent-attributed work: an agent session that decides something is a decision with a real identity behind it, the operator who authorized the session, and that identity belongs in the record.

**Fix the data without redesigning the process.** Every correction in the sweep was scoped the same way: record corrections only, no skill, schema, or protocol changes. Data fixes and process changes have different failure modes and different review needs. Mixing them means every typo repair gets reviewed as a protocol change, or worse, every protocol change sneaks in disguised as a repair. The separation is the same one databases draw between a data migration and a schema migration. Both change the database. Only one of them should ever require a design review.

![A work packet passing the validators into the record store, and a grooming check, still in design, that reads the store and sends corrections back as packets](/blog/diagrams/article-records.svg)

## What went wrong later

The validators caught the rot. The cleanup is where the next problem showed up, and it is the problem we are still working on.

Corrections had to travel through the same packet machinery as feature work. Scope gates, baseline references, handoff records: full ceremony for what was, in several cases, a field rename inside a YAML file. That is correct by default, because you want the correction itself to be recorded. But it means correction cost scales with feature cost, and the incentive it creates is to not correct, to leave the rot for the next session. Any system where the cost of honesty is higher than the cost of rot will accumulate rot. That is not a character flaw in engineers. That is a price signal.

Detection had the complementary problem. Rot was found when the next packet tripped a validator, which means each failure had been sitting in the store for weeks before anyone knew. Detection by collision is detection too late.

The response is a grooming workflow, now in design review. A doctor command walks the record store and writes a grooming report: broken YAML, unresolved references, unlinked governance records. Passive detection, run on demand or on a schedule, before anything collides with it. Systematic cleanup gets a lighter maintenance-packet lane, so a correction no longer needs to impersonate a feature to get merged. Detection becomes cheap and constant. Correction becomes proportionate to what it fixes.

Grooming is garbage collection for records. You would not run a production database with no vacuum job and call the dead tuples a surprise. A record store is the same system at lower stakes and higher subtlety, because the rows are your own reasoning.

## The principle

A record store that lies is worse than no records. It consumes the same maintenance and returns corrupted judgment. The defenses are the ones data systems have used for decades: validate on write, pin integrity data to the present, put identity on every row, separate data fixes from schema changes, and collect the garbage on a schedule.

The trap is thinking this only applies to elaborate protocols with lock files and graph validators. Every team that runs AI-assisted development is generating a record store, whether they designed one or not. Session transcripts, review notes, decision threads in chat, one-off docs: all of it is records, and all of it rots. The only choice you get is whether validity is enforced by a machine on write, or discovered by a human at the worst possible moment.
