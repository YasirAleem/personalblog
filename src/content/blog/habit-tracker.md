---
title: Designing a habit tracker that counts weeks
description: A demo project exploring how to track a reading habit across busy days, missed check-ins, and late nights.
publishDate: 2026-12-12
tags: [React, TypeScript, SQLite]
---

If I read for ten minutes on Monday and skip Tuesday, what should the tracker show on Wednesday? For this demo, I picked a goal of reading on four days each week. That makes Wednesday a chance to get to two out of four.

## A week of reading

Here’s how the weekly view would look by Sunday evening.

| Day | Minutes read | Days toward goal |
| --- | ---: | ---: |
| Monday | 10 | 1 of 4 |
| Tuesday | 0 | 1 of 4 |
| Wednesday | 25 | 2 of 4 |
| Thursday | 10 | 3 of 4 |
| Friday | 0 | 3 of 4 |
| Saturday | 15 | 4 of 4 |
| Sunday | 20 | 5 of 4 |

Saturday earns the week. Sunday adds another reading day, and the next goal starts on Monday. If I met my goal in each of the previous two weeks, the tracker now shows a three-week streak.

## What happens after midnight?

Suppose I finish a chapter at 11:55 p.m. and remember to log it at 12:05 a.m. on Monday. A check-in that always uses the current time would put that reading session in the wrong week.

I’d give the React form a date field that defaults to today, with a shortcut for yesterday. In SQLite, I’d keep one row per habit and local calendar date. Logging another chapter on the same day would update the minutes on that row. That way, two chapters on Monday still count as one reading day.

The TypeScript code could then count qualifying days in each Monday-to-Sunday window. If I correct a date later, the weekly totals and streak would follow from the same reading log.
