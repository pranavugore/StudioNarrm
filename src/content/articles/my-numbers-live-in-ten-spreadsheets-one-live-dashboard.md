---
title: "My numbers live in ten spreadsheets: how to get one live dashboard"
description: "Turn scattered Sheets and Excel files into one live dashboard: start with one question, connect your sources, define each metric once and stop rebuilding the Friday report by hand."
date: 2026-12-15
tags: ["Dashboards", "Data", "Small business", "Xero", "Reporting"]
updated: 2026-12-22
checked: 2026-12-22
image: /articles/og/my-numbers-live-in-ten-spreadsheets-one-live-dashboard.png
imageAlt: "Title card: My numbers live in ten spreadsheets: how to get one live dashboard. Studio Naarm article by Pranav Gore."
sources:
  - title: "About data sources"
    publisher: "Data Studio documentation (Google Cloud), formerly Looker Studio"
    url: https://docs.cloud.google.com/data-studio/about-data-sources
  - title: "Data Studio: pricing and features"
    publisher: "Google Cloud"
    url: https://cloud.google.com/data-studio
  - title: "Data refresh in Power BI"
    publisher: "Microsoft Learn"
    url: https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data
  - title: "Digital record keeping for businesses"
    publisher: "Australian Taxation Office"
    url: https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business/setting-up-and-managing-records/business-record-keeping-systems/digital-record-keeping
draft: false
---

Every question means an afternoon of copying. Sales in one sheet, ad spend in another, bookings in a third, wages somewhere in email. By the time the answer lands, it is already out of date, and next Monday someone will rebuild the same Friday report from scratch.

You do not need a data warehouse or a new "analytics culture". You need one place that updates itself around the questions you actually ask, so the numbers are current when you open them. This guide shows how to get there without boiling the ocean. It is not a data-warehouse project plan, and it does not crown one dashboard tool as best for everyone.

## Contents

- [Why ten spreadsheets feel inevitable](#why-ten-spreadsheets-feel-inevitable)
- [What "one live dashboard" means](#what-one-live-dashboard-means)
- [Spreadsheet vs dashboard](#spreadsheet-vs-dashboard)
- [Start with one question](#start-with-one-question)
- [The standard path, step by step](#the-standard-path-step-by-step)
- [Where the data usually lives](#where-the-data-usually-lives)
- [Looker Studio, Power BI or a custom app](#looker-studio-power-bi-or-a-custom-app)
- [What to leave alone for now](#what-to-leave-alone-for-now)
- [What to measure](#what-to-measure)
- [FAQ](#faq)
- [Your next step](#your-next-step)

## Why ten spreadsheets feel inevitable

Spreadsheets are brilliant for exploring. They are a poor home for a number everyone has to trust every week.

They multiply for ordinary reasons:

- **Each system exports its own file.** Xero, Shopify, the booking tool and the ad platform do not share a view, so someone pastes.
- **Someone needed an answer yesterday.** A one-off sheet becomes the unofficial report because it worked once.
- **Definitions drift.** "Revenue" in the sales sheet is invoices raised; in finance it is cash received; in the board pack it is something else again.
- **The cost is quiet.** Wrong or late numbers do not shout the way a missed enquiry does. You just decide with stale data.

That is why "my numbers live in ten spreadsheets" sits next to cash-flow and "questions my reports can't answer" on our [insights and dashboards](https://studionaarm.com/data-viz/) work. The pain is not a lack of charts. It is a lack of one agreed, current answer.

Scheduled reporting also ranks as an easy first automation when Monday mornings are spent copying figures. Our guide to [which admin task to automate first](https://studionaarm.com/articles/business-process-automation-which-admin-task-to-automate-first/) puts it in that list for a reason: the rules are clear once you define the metrics.

## What "one live dashboard" means

A live dashboard is not a prettier spreadsheet. It is a view that:

1. Pulls from the systems you already use (or from a clean store fed by them)
2. Refreshes on a schedule you can name (hourly, daily, weekly)
3. Uses metrics defined once, in plain English
4. Answers a small set of questions without someone rebuilding anything

**Trigger:** new data lands in accounting, CRM, bookings, ads or sheets.

**Outcome:** the same headlines and charts update themselves, and everyone looking at them sees the same definitions.

If you cannot write the questions the dashboard must answer in a few lines, you are not ready for ten charts. You are ready for a conversation about what decisions need numbers.

## Spreadsheet vs dashboard

Keep spreadsheets for modelling, one-off analysis and working drafts. Move to a dashboard when:

- The same report is rebuilt every week or month
- More than one person needs the same numbers
- Arguments start with "which version is right?"
- The answer is always out of date by the time it is finished

Stay in a spreadsheet when:

- You are still exploring a new question
- The calculation changes every time (scenario planning, one-off quotes)
- Only you use it, and it takes minutes, not hours

A common pattern that works: sheets (or the source systems) hold the raw or lightly cleaned data; the dashboard is the shared front door. Do not try to make one Excel file do both jobs forever.

## Start with one question

The failure mode is "build us a dashboard of everything". That produces a wall of charts nobody opens.

Pick **one** decision you make regularly that currently needs a scavenger hunt. Examples we hear often:

- Was it the weather, the new ad or the price change that moved sales?
- Which jobs are profitable once labour and materials are in?
- Will next week's cash cover wages, super and suppliers?
- Which channels bring enquiries that actually become paying work?

Write the question down. Then write the handful of numbers you need to answer it. Only then choose charts. Our approach on the [data-viz page](https://studionaarm.com/data-viz/) is the same: you lead with the questions, we build the views, one question at a time.

If cash timing is the real worry, a rolling forecast from invoices, bills and pay runs may matter more than a sales overview. Say that out loud before anyone draws a pie chart.

## The standard path, step by step

This is the path we build most often. Adjust the tools; keep the shape.

### 1. Name the audience and the refresh

Who opens this, how often, and on what device? An owner on a phone on Monday morning needs different density to a bookkeeper reconciling on a desktop. Agree the refresh: daily is enough for most small businesses; hourly only when something truly changes that fast.

### 2. List the sources, not the dreams

Write down where each number lives today: Xero or MYOB, HubSpot or Pipedrive, Shopify, Google Ads, booking software, Google Sheets, a CSV email. If a number only lives in someone's head, that is a process problem first, not a dashboard problem.

### 3. Define each metric once

For every headline, write one sentence: what it counts, what it excludes, and which system is the source of truth. "Revenue = paid invoices in Xero, excluding GST, in Australian dollars." Arguments end when the definition is written down.

### 4. Connect and load on a schedule

Pull the data into one place on a timer. That might be Looker Studio connectors, a Power BI dataset, or a small pipeline (we often use n8n into a database or a clean sheet). Add simple checks: row counts, missing keys, totals that should roughly match the source. Bad data delivered faster is not a win.

### 5. Build the thinnest useful view

Four headlines, one trend, one breakdown, one comparison is enough for a first version. Filters for period and maybe location or channel. Ship that, use it for two weeks, then add the next question.

### 6. Hand over ownership

The dashboard account, the data sources and the definitions should be yours. Document what refreshes when, who to call when a number looks wrong, and how to change a definition without inventing a second version of the truth.

## Where the data usually lives

| Source | Typical numbers | Watch-outs |
|---|---|---|
| Xero / MYOB | Revenue, costs, invoices, bills, cash | GST treatment; invoice date vs payment date |
| CRM | Enquiries, pipeline, win rate | Duplicate contacts; stages that mean different things to different people |
| Bookings / jobs | Volume, utilisation, lead time | "Job done" status that nobody updates |
| Online store / POS | Orders, AOV, product mix | Refunds and channels muddling totals |
| Ads / email | Spend, clicks, leads | Last-click myths; leads that never became customers |
| Spreadsheets | Manual targets, headcount, one-off adjustments | Silent edits; no audit trail |

You do not need to replace these tools. You need them to feed one view. Connecting them is often the same family of work as [workflow automation](https://studionaarm.com/automation/): scheduled pulls, clean keys, alerts when a feed fails.

## Looker Studio, Power BI or a custom app

| Tool | Suits | Limit: do not assume |
|---|---|---|
| **Looker Studio** (Google now calls it Data Studio) | Many Australian small businesses already in Google Workspace. Fast to share, fine for clear operational views. The self-service tier is free ([Google Cloud](https://cloud.google.com/data-studio)), and Google's own connectors cover Sheets, Ads and Analytics ([Data Studio docs](https://docs.cloud.google.com/data-studio/about-data-sources)). | Limits show up with complex models, strict governance or very large data. Connectors built by partners may cost money ([Data Studio docs](https://docs.cloud.google.com/data-studio/about-data-sources)). |
| **Power BI** | Teams already on Microsoft 365 who want richer modelling and tighter IT control. Strong when finance already lives in that world. | On shared capacity a model gets up to eight scheduled refreshes a day; 48 needs Premium, PPU or Fabric capacity ([Microsoft Learn](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)). Do not assume "live" means real time. |
| **A small custom web app** | When the dashboard is part of how the team works day to day (filters tied to roles, actions next to the numbers, or a look that has to match a product). We build these when the off-the-shelf tools fight the workflow more than they help. | You own the code and its upkeep. Do not assume it is cheaper to run than an off-the-shelf tool. |

We have not benchmarked these tools against each other on your data; the table is about general fit, not a performance test.

Choose the tool for the people who will open it, not for the most impressive demo. A quiet Looker Studio page that gets used beats a museum of charts.

Creative shapes (timelines, flows, maps) help when you are explaining or persuading. For the weekly operating view, start boring: headlines, trend, breakdown, share. You can see both styles on our [dashboards page](https://studionaarm.com/data-viz/).

## What to leave alone for now

Do not start with:

- **Every metric anyone has ever requested.** You will never finish, and nobody will trust the pile.
- **Perfect historical cleanup back to year one.** Clean from a sensible start date; fix history only when a decision needs it.
- **AI that "explains the business" unsupervised.** Useful later for drafting commentary; dangerous as the first source of truth.
- **Replacing Xero, the CRM and the booking tool in one project.** The dashboard sits on top; system replacement is a different job.
- **Real-time everything.** Daily refresh solves most "ten spreadsheets" pain. Real-time costs attention and complexity.

Also leave judgement to people: which cost centre to blame, whether to cut an ad, whether a quiet week is weather or a problem. The dashboard shows; you decide.

## What to measure

Before you build, time one reporting cycle: how long the Friday (or Monday) pack takes, how many files are touched, and how often someone says the numbers disagree.

After go-live, check at two weeks and at six:

- **Hours spent** assembling the recurring report
- **Time from period end to usable numbers**
- **Disagreements** about whose figure is right (should fall)
- **Decisions** that used the dashboard (a short note is enough)

If assembly time drops but nobody opens the page, the questions were wrong. If people open it but still keep shadow spreadsheets, a definition is missing or a source is still trusted more than the feed.

## FAQ

### Do I have to stop using spreadsheets?

No. Stop using them as the shared weekly source of truth. Keep them for analysis and working notes.

### What if my data is a mess?

Then cleaning is step one. Duplicate customers, mixed date formats and unnamed columns will make a dashboard look broken even when the charts are fine. A short cleanup often pays for itself before any visualisation work.

### Can I just use Xero's or Shopify's built-in reports?

Yes, when one system holds the whole question. The ten-spreadsheet problem appears when the question spans systems: sales vs ads, jobs vs labour, invoices vs bank vs pipeline. That is when a combined view earns its keep.

### How long does a first dashboard take?

For a focused first view with clear sources, weeks rather than months. Scope, definitions and a reliable refresh matter more than chart decoration.

### How much does it cost?

It depends on sources and complexity. At Studio Naarm we agree a fixed price in writing before we start, the same way we do for [automation projects](https://studionaarm.com/automation/). Beware of open-ended "analytics retainers" with no defined first question.

### Who should own the dashboard?

You should. Accounts, data sources and metric definitions in your name, with a short run sheet so someone else can maintain them. That ownership test is the same one we recommend when you [hire help for automation](https://studionaarm.com/articles/how-to-hire-a-small-business-automation-consultant/).

## Your next step

This week, do three things:

1. List every spreadsheet and export you touched for last week's numbers.
2. Write **one** question those files were trying to answer.
3. For that question, write the metric definitions in plain English (source, inclusions, exclusions).

If the question lives inside a single system, tighten that system's reports and stop there for now. If it spans sheets and tools, [tell Studio Naarm what you are trying to see](https://studionaarm.com/#contact). We will help you pick the first question, connect the sources, and leave you with one live view instead of another Friday copy-paste. Examples of how we approach connected data and dashboards are on our [work](https://studionaarm.com/work/) and [data-viz](https://studionaarm.com/data-viz/) pages.
