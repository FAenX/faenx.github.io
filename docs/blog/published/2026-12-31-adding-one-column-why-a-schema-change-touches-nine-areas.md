---
title: "Adding One Column: Why a Schema Change Touches Nine Areas of a Data Platform"
date: "2026-12-31"
domain: "data-platform-engineering"
kind: "guide"
description: "How to add one column without breaking earlier rows, consumers or access rules: the nine areas a data platform changes and the order that keeps it safe."
keywords: ["schema change", "adding a column", "backfill", "data migration", "data quality", "access control", "data platform engineering"]
draft: false
---

> Draft date: 2026-12-31
> Kind: guide
> Domain: Data Platform Engineering
> Status: Draft in `docs/blog/drafts/`; the frontmatter above is for the published copy

Say the request is one column on a report: the country each applicant is based in. On the request card the work reads as one statement. A week later the same person asks why it is not done. This guide is the answer an engineer can give, with reasons behind every step. It shows what one column touches in a data platform, and the order that lets each part change while the others keep working. By the end you can list the areas for your own platform, put the steps in order, and give the requester a date with reasons behind it.

## Who vouches for what

A column is a small contract between six parties. Each one asserts something, and each one never sees the rest.

| Party | What it asserts | What it never sees |
|---|---|---|
| The requester | what the column means and who reads it | how the value is produced |
| The source | the value for new rows, and how fast it may be fetched | the tables downstream |
| The table | its own shape after the change | whether the values are right |
| The transformation | how derived values are computed from other columns | who is allowed to read them |
| The tests | which values pass and which fail | why a value failed |
| The consumers | their own queries and dashboards | the steps that filled the column |

The requester vouches for meaning, the source for supply, and the platform vouches for everything in between. If a row is wrong later, the first question is which party's assertion failed. A wrong country code in a new row is the source's problem. A blank country on an old row is the platform's, because the backfill is its step.

## What one column touches

Nine areas change, in three bands.

![Nine areas one new column touches, grouped in three bands: the data (source and its limits, tables altered, earlier rows), the change (access rules, transformation code, tests and delivery) and the running system (metadata and quality, consumers and exports, operations)](/blog/diagrams/article-one-column-areas.svg)

The data band comes first. The new field arrives from a source and its limits: the field's origin, and a limited request rate that decides how long a backfill takes. The tables are altered, staging and target, in a migration. The earlier rows lack the column until they are backfilled.

Access rules say who may read the new field. The transformation code holds the logic for the column; the column is filled in the table, and the code merges with other work queued on the same tables. Tests and delivery cover the unit tests rewritten for the column, the test environment and the pipeline that carries the change.

The third band is the running system: the parts that read the column or watch it after delivery. Metadata and quality: lineage, documentation and checks on the values. Consumers and exports: the dashboards, applications and exports that read the table. The transformation serves them the column. Operations: cost, query speed, alerts and the rollback plan.

## The likely wrong turn

The shortcut is to add the column where it is most visible, in the dashboard or the application that asked for it, and to fill it by hand in each place. It works on the day of the demo. After the demo, the dashboard shows a country that the table does not hold, and its totals no longer match a count on the raw rows. Undoing it means finding each typed value by hand.

A second shortcut is to treat the change as one statement on the live table. When earlier rows must be filled and an application keeps writing, the migration for a new column is written in three steps. The column is added first with empty values allowed. Then the release that makes the application write the column goes out, and the earlier rows are filled. Only then does the column refuse empty values.

A transformation tool that rebuilds a table on request has the same effect. Its rebuild takes the shape from the code, so values entered by hand are removed on the next rebuild.

## The change, step by step

![The twelve steps of adding one column in order, from the request to the column shown: impact mapped, source checked, rollback plan written, tables altered, code and tests changed, delivered, earlier rows backfilled, metadata and access refreshed, consumers updated, rollout watched and the column shown](/blog/diagrams/article-one-column-order.svg)

Each step below names the party it trusts, what it checks, and what happens when the check fails. Steps one to four happen before any table changes. The release that makes the application write the column runs before the column refuses empty values.

### Before any table changes

The column is requested. A stakeholder asks, and it reads as one line. The requester is trusted for what the column means. Write that meaning in one sentence and have the requester confirm it.

The impact is mapped. Every consumer of the table is listed: dashboards, applications, exports and the search index. The platform is trusted for this list, because the requester sees only the dashboard they use. The check is a lineage report or a search for every query against the table. A consumer missed here is found by its owner after the rollout, when a report changes shape.

The source is checked: the field's origin and its rate limits. The source is trusted for the value of new rows. The check is the source's own terms: how many requests it allows, and whether it offers a bulk export, which lifts the limit on a backfill. When the rate is low, the backfill date moves. No engineering downstream of the source shortens that time. Give the fetcher one rate limiter, shared by every request it makes: a minimum interval between calls, the wait the source asks for within a fixed bound, and a longer wait after each repeated failure, up to a cap.

The rollback plan is written: how each later step is undone, and which release has to go back first. The check is to run the rollback once on a copy. Skipping it costs nothing on the day the column is added. The cost appears at the rollback, when nobody can say whether the application release or the rule against empty values goes back first.

### The tables and the earlier rows

From here to delivery, each step runs first in a test environment that uses the same engine as production, and then in production.

The tables are altered, staging and target. The column is added with empty values allowed, so the application can keep writing rows. A query that names its columns keeps running and returns the same rows. A query that selects every column gains the new one, which is one reason the impact map lists every consumer. The table is trusted for its shape only. The shape of the migration, with names the reader supplies:

```sql
-- 1. add the column; empty values are allowed
ALTER TABLE <table> ADD COLUMN <column> <type>;
-- 2. fill the earlier rows
UPDATE <table> SET <column> = <value> WHERE <column> IS NULL;
-- 3. refuse empty values from now on (the statement differs by engine)
ALTER TABLE <table> ALTER COLUMN <column> SET NOT NULL;
```

The third statement fails if any row is still empty, so it runs after the next three steps. A rollback that drops the column removes the column the application now writes, which is why the plan names the release that goes back first.

The code and tests change. The transformation logic is written, and the tests that cover it are changed to cover the new column. The transformation is trusted for derived values, never for who reads them. A failing test stops the release before the backfill.

The change is delivered: the release that makes the application write the column goes out through the test environment and the pipeline. Run the tests against the engine that serves the tables, not against a small sample. A query that rebuilds a very large table in one pass needs more working space than the engine's workers are given, and the job fails when that space runs out. A table of that size is built one slice at a time, and a new column on it inherits the same limit.

The history is backfilled: earlier rows are filled within the source limits. The value used to fill them is chosen for what the consumer will see. One example is a column that sorts records into a category, where one category existed before the column did. Filling every earlier row with that category keeps the old records where their readers already expect to find them. The check is a count. The number of rows per group and period in the finished table must equal the count on the raw rows, and every record in a finished table must exist in the table it was built from. A failed count stops the release. The fix is in the transformation or the backfill, never in the check.

With every writer now supplying the column and the earlier rows filled, the column can refuse empty values.

### The systems that read the column

Metadata and access are refreshed: lineage, documentation, quality rules, and who may read the field. A quality rule is a check on the column itself: a year inside a range, a country code in the right form, a value that is not blank. A rule that fails names the column and the rule. It does not say whether the source sent a wrong value or the backfill left the row blank. That question goes back to the parties above.

The consumers are updated: dashboards, applications and exports. Each owner confirms that their dashboard or export returns the rows it returned before, plus the column. One that does not was missed in the impact map.

The rollout is watched: the pipeline run, the alerts and the cost. An alert in the first run after the change is treated as caused by the change until a comparison with the run before it shows otherwise.

The column is shown: a demo for the stakeholders.

## Access: who may read the new column

A column can carry a value that not every reader should see. The access rule belongs with the change, before the column reaches a dashboard.

A rule that lives inside a dashboard tool is hard to audit and easy to miss in a column change. This guide keeps such rules in the database it controls: a registry of dashboards, the groups each is attached to, and, for each dataset behind a dashboard, the column that holds the region or country. An access rule that names a column changes when that column does, so it belongs in the impact map.

Set the default before the change: when a reader belongs to no group attached to the dashboard, the dashboard is not shown.

Moving such a rule is itself a backfill. Copying the existing assignments means calling the dashboard tool over HTTP, so run the copy as a separate command before the cut-over, not inside a migration. The command must refuse to finish when it cannot read the full list, because an empty answer from a service that was down must not be taken as nothing to register.


## Where this comes from

The order and checks in this guide are the ones I follow when I add a column to the data models I build.

## Limits and failure modes

The order here is for a column that is added. A removal is not the same change run backwards. The rollback of a removal recreates the columns but not their values. Once the column is dropped, the values are gone. A removal needs a copy of the data before the column goes.

A full refresh of a table drops it first and rebuilds it from the code. That is correct for a table the code owns and wrong for one a person has edited. A hand-edited table is the second wrong turn.

The backfill is bounded by the source. When the source is slow, the step is slow, and the date given to the requester has to say so.

Keep a migration to the database alone. When a backfill needs another service, the work moves to a command that runs before the migration, and the migration checks the result.

The checks catch wrong shapes and wrong counts. They do not catch a value that is plausible and wrong. That failure goes back to the requester, who vouches for meaning.

## Before you call it ready

- The impact map lists every consumer of the table, including the search index and each export.
- The source's request rate is written down, and the backfill date follows from it.
- The rollback plan names the release that goes back first.
- The release that makes the application write the column went out before the backfill, and the rule against empty values ran after both.
- Earlier rows are filled with a value a consumer would recognise as correct.
- A reconciliation test compares the finished counts with the raw counts and fails on a mismatch.
- A quality rule exists for each new value, and one of them fails on a blank.
- The change ran through the test environment against the serving engine.
- The downgrade was run once on a copy, and you know what it does not restore.
- The demo uses a row from before the change.
