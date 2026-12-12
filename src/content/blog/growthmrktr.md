---
title: How GrowthMRKTR helps me review ad spend
description: A walkthrough of budget pacing, lead quality, and the three Claude analysts behind GrowthMRKTR, using a sample Meta Ads account.
publishDate: 2026-12-12
tags: [React, TypeScript, Claude, Marketing analytics]
---

Imagine it’s halfway through a 30-day month. A client has a $6,000 ad budget and has spent $2,400. There’s room to spend more. Before I raise the daily budget, I want to know what happened to the leads we already paid for.

I built GrowthMRKTR for that part of a paid media review. It brings Meta Ads reporting, a GoHighLevel sales funnel, and campaign recommendations into one place. I ran GrowthMRKTR locally with fictional data for the screenshots below.

## What would it take to hit the budget?

The Budget Pacer compares the share of the budget spent with the share of the month elapsed. We’ve spent 40% of the budget in 50% of the month, so our pace is 80%. GrowthMRKTR flags that as underpacing.

The useful number for tomorrow is **$240 a day**. That’s the remaining $3,600 spread over 15 days. So far we’ve averaged $160 a day. Catching up would mean spending 50% more each day.

![Budget Pacer showing $2,400 spent, $3,600 remaining, and an 80% pace on day 15 of 30.](../../assets/growthmrktr/budget-pacer.png)

That’s a big enough increase to make me check the sales pipeline first.

## What counts as a lead?

The Funnel Tracker pulls opportunities from GoHighLevel and groups them by source. I can compare how many leads came in, how many turned into wins, and how much revenue those wins brought in.

![Funnel Tracker comparing leads, wins, win rates, and revenue for Meta Ads, organic search, and referrals.](../../assets/growthmrktr/source-attribution.png)

In this example, Meta Ads accounts for 80 of 120 leads but only 6 of 12 wins. Referrals have the highest win rate at 20%, though that’s based on just 15 leads.

One detail changes how I read those numbers. Say someone fills out a form on Monday and comes back on Thursday to request a consultation. If that creates two opportunities under the same email address, counting both would make one interested person look like two leads.

GrowthMRKTR keeps the most recently created opportunity for each email address. It keeps records without an email separate. That makes the report useful for counting contacts, but there’s a trade-off. If Monday’s form and Thursday’s request have different sources, only Thursday’s source appears for that contact. I can use this view to compare outcomes by recorded source. I’d need the earlier records to answer which ad first brought someone in.

## Where would I spend the extra $80 a day?

For that question I’d open the AI Strategist. The Express backend prepares a shared snapshot of campaign and ad performance for the selected dates. Three Claude analysts review it in parallel, each with a different focus.

- **Creative** looks for ads that may be wearing out.
- **Bidding and budget** looks for places to shift spend between campaigns.
- **Audience** looks for signs that the same people are seeing the ads too often.

The backend waits for all three reviews, sorts the recommendations by priority, and sends them to the React interface using server-sent events. The first suggestion I see depends on its priority, even if the analyst that produced it finished last.

I’d take a suggestion to increase spend on a campaign with cheap leads back to the funnel report. If that source has plenty of leads but few wins, I’d check where people drop out before committing the extra $80 a day.

[Explore the GrowthMRKTR source on GitHub](https://github.com/YasirAleem/growthmrktr)
