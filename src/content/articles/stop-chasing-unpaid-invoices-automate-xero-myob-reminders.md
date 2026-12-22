---
title: "Stop chasing unpaid invoices: how to automate Xero and MYOB reminders"
description: "How invoice reminder automation works for Australian small businesses on Xero or MYOB: the standard path, what to leave for a person, and how to stop writing awkward chase emails."
date: 2026-12-09
tags: ["Automation", "Xero", "MYOB", "Small business", "Cash flow"]
updated: 2026-12-22
checked: 2026-12-22
image: /articles/og/stop-chasing-unpaid-invoices-automate-xero-myob-reminders.png
imageAlt: "Title card: Stop chasing unpaid invoices: how to automate Xero and MYOB reminders. Studio Naarm article by Pranav Gore."
sources:
  - title: "What to do when you haven't been paid"
    publisher: "business.gov.au"
    url: https://business.gov.au/finance/financial-trouble/what-to-do-when-you-havent-been-paid
  - title: "Getting paid on time"
    publisher: "Victorian Small Business Commission"
    url: https://www.vsbc.vic.gov.au/guidance/getting-paid-on-time/
  - title: "Invoicing software: automated reminders"
    publisher: "Xero Australia"
    url: https://www.xero.com/au/accounting-software/send-invoices/
  - title: "Send smart invoice reminders"
    publisher: "MYOB Help"
    url: https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders
draft: false
---

Cash sitting in other people's accounts while you rewrite the same reminder email is one of the most common drains on small businesses. The fix is usually simple: when a job is done, the invoice goes out from Xero or MYOB, polite reminders follow on a schedule you set, and the sequence stops the moment payment lands. You only step in for the few that still haven't paid.

This guide walks through how that works in practice, what Xero and MYOB already do for you, where a workflow earns its keep, and what to leave alone. It is not legal or debt-collection advice for disputed or long-overdue debts.

## Contents

- [Why invoice chasing eats the week](#why-invoice-chasing-eats-the-week)
- [What "done" looks like](#what-done-looks-like)
- [Built-in reminders vs a workflow](#built-in-reminders-vs-a-workflow)
- [The standard path, step by step](#the-standard-path-step-by-step)
- [Xero and MYOB specifics](#xero-and-myob-specifics)
- [Tone, timing and when to stop](#tone-timing-and-when-to-stop)
- [What to leave for a person](#what-to-leave-for-a-person)
- [What to measure](#what-to-measure)
- [FAQ](#faq)
- [Your next step](#your-next-step)

## Why invoice chasing eats the week

The work is not hard. It is frequent, awkward and easy to postpone. A job finishes on Thursday. The invoice waits until Monday. The first reminder waits another fortnight. By then you are writing a careful email, checking whether they paid overnight, and guessing which version of the invoice they still have open.

Three things make it worse than it looks:

- **It depends on memory.** If nobody marks the job done, nothing starts.
- **Exceptions hide inside the pile.** Part payments, disputes and "special terms" sit next to clean invoices, so the whole list feels like judgement work.
- **The cost is quiet.** An unpaid invoice does not shout the way a missed enquiry does. Cash just arrives late, or not at all.

That is why invoice follow-up scores well as a [first business process automation](https://studionaarm.com/articles/business-process-automation-which-admin-task-to-automate-first/): the rules are clear, the tools connect, and a wrong or late invoice has a real cost.

## What "done" looks like

A good invoice automation has one trigger and one outcome.

**Trigger:** a job is marked complete (in your job system, CRM, spreadsheet or project tool), or an invoice is created and sent in Xero or MYOB.

**Outcome:** the customer is billed promptly, then reminded on a schedule until they pay or you take over.

In plain steps:

1. Invoice is created from the completed job (or approved draft).
2. Invoice is sent from Xero or MYOB.
3. Reminders go out at set intervals while the balance is still unpaid.
4. The sequence stops when the invoice is paid, voided or written off.
5. Anything odd drops to a person, with enough context to act.

If you cannot write those five lines for your business, fix the process on paper before you automate it.

## Built-in reminders vs a workflow

Xero and MYOB both have invoice reminders ([Xero](https://www.xero.com/au/accounting-software/send-invoices/), [MYOB](https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders)). For many businesses, turning those on is the right first move. Use what you already pay for.

| Option | Use it when | Limit: do not assume |
|---|---|---|
| Built-in Xero or MYOB reminders | Someone already creates and sends every invoice promptly. Your reminder wording and timing are the same for almost every customer. You do not need a nudge when a job finishes but nobody has billed yet. You are happy managing exceptions inside the accounting software. | Reminders chase invoices that already exist; they do not create the invoice when a job finishes. Xero sends them before and after the due date at timings you pick ([Xero](https://www.xero.com/au/accounting-software/send-invoices/)). MYOB sends them before, on or after the due date, only to customers you have turned reminders on for ([MYOB](https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders)). Do not assume they pause for a dispute on their own: turn them off for that customer or invoice. |
| A workflow on top (we usually build these in n8n) | Invoices wait because "create invoice" is a separate chore after the real work. Job details live in ServiceM8, a CRM, a form or a sheet, and someone retypes them into Xero or MYOB. You want a Slack or email alert when an invoice is ageing, not only another customer email. Different customer types need different schedules (for example trade accounts vs one-off jobs). You want a clear hand-off list: "these five still unpaid after reminder three". | It is one more account to own and monitor. Do not assume it replaces reconciliation: payments without a reference still need a person. |

Start with the built-in tools if the only gap is follow-up emails. Add a workflow when the gap is *getting the invoice out in the first place*, or connecting job systems to accounting.

We have not tested reminders on every Xero or MYOB plan for this guide, so check the reminder settings in your own file before you rely on them.

## The standard path, step by step

This is a common, dependable path. Adjust the systems; keep the shape.

### 1. Decide what "job done" means

Pick one signal the business already trusts: a status in the job app, a checked box on a form, an approved timesheet, a signed-off quote. If two people disagree about when a job is finished, automation will disagree with one of them every time.

### 2. Create the invoice from that signal

Map the fields once: customer, line items, amounts, due date, reference. Prefer creating a **draft** first if amounts sometimes need a human check. Prefer sending straight away only when pricing is fixed and the source data is clean.

### 3. Send from Xero or MYOB, not from a side inbox

The invoice should live in the accounting system as the source of truth. Reminders and payment matching work better when everything points back to that record.

### 4. Run reminders on a schedule you can defend

A simple sequence many small businesses use:

- Reminder 1: a few days after the due date
- Reminder 2: about a week later
- Reminder 3: a final notice, then hand to a person

Exact days depend on your terms. What matters is consistency, and stopping automatically when the balance hits zero.

### 5. Alert a human for the leftovers

After the last reminder, do not keep emailing into the void. Send an internal alert with the invoice link, amount, days overdue and what has already been sent. That is the list you work on Friday morning, not a vague feeling that "a few are overdue".

### 6. Log failures loudly

If Xero or MYOB is down, a customer email bounces, or a required field is missing, someone should get an alert. Silent failure is how automation loses trust in week two.

## Xero and MYOB specifics

Both products can send invoices and track payments. The automation question is how much of the *around* work you still do by hand.

**Xero.** Strong option when you already run the business from Xero invoices and bank reconciliation. Use its reminder settings for the standard chase ([Xero](https://www.xero.com/au/accounting-software/send-invoices/)). Use a workflow when jobs finish somewhere else and you need draft invoices created from that system, or when you want internal ageing alerts alongside customer reminders.

**MYOB.** Same pattern: let MYOB own the invoice and payment state. Automate the create-and-send step from your job or CRM tools, and the internal follow-up list, where MYOB's own reminders are not enough for how you work. MYOB lets you set reminders per customer and turn them off for a specific customer ([MYOB](https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders)).

**Either way:**

- Keep credentials in the automation platform's encrypted store, not in a shared spreadsheet
- Prefer accounts and workflows you own (n8n can run in your own account or on Australian-hosted servers)
- Test on real unpaid invoices in a safe way before you let anything email customers unattended
- Agree who can approve a first send if amounts ever vary

You do not need to change accounting software to fix chasing. Connect the tools you already use.

## Tone, timing and when to stop

Automation fails socially before it fails technically. A rude or premature reminder can cost more than a late payment.

Rules that keep the tone safe:

- **Assume goodwill in the first reminder.** People forget. "Friendly nudge" beats "overdue notice" early on.
- **Put the invoice details in every message.** Amount, due date, invoice number, and a way to pay or reply. Do not make them hunt.
- **Stop the moment it is paid.** Double reminders after payment are how you train customers to ignore you.
- **Pause for known disputes.** If someone has replied "we're querying line 2", that invoice leaves the automatic sequence until a person puts it back.
- **Match your brand.** A trade business and a design studio can share the same schedule and still sound like themselves.

Write the three emails (or reuse the accounting software templates) before you turn anything on. Read them out loud. If you would be embarrassed to receive one, rewrite it.

## What to leave for a person

Do not automate the edge cases first. Build the standard path, then let exceptions drop out.

Leave for a human:

- Part payments and payment plans
- Disputed invoices and credit notes
- Customers on special terms you negotiate case by case
- Anything that needs a phone call
- Writing off bad debt
- Changing amounts after the invoice was sent

Also leave alone, for now:

- A full "order to cash" rebuild across every department
- AI that invents reminder wording differently every time (fixed templates are clearer and easier to approve)
- Chasing personal favours or mates' rates through the same sequence as everyone else, unless you really mean to

If a case needs judgement, the workflow's job is to notice it and hand it over, not to pretend it is standard.

## What to measure

Track a quiet week of chasing before you change anything: how many invoices you followed up, how long each chase took, and how old unpaid invoices were on average.

After go-live, check at two weeks and at six:

- **Time to invoice** after a job is marked done
- **Days sales outstanding**, or a simple average days-to-pay
- **Hours spent** writing reminder emails
- **Number of invoices** still unpaid after reminder three (your human list)

If time-to-invoice drops but days-to-pay does not, the send is working and the schedule or terms need a look. If both improve, keep the workflow and pick the next admin job with the same discipline we describe in our guide to choosing what to automate first.

## FAQ

### Can Xero or MYOB do this without extra software?

Often, yes, for reminders alone. Use a workflow when invoices are late because job data lives elsewhere, or when you want internal alerts and a clean exception list as well as customer emails.

### Will customers get annoyed?

They get more annoyed by silence followed by a stressed phone call. Short, polite, predictable reminders with clear payment details are normal business practice. Keep a person in the loop for anything that needs care.

### What if someone pays by bank transfer without the reference?

Reconciliation still needs a human sometimes. Automation helps you see which invoices are still open; it does not replace matching tricky payments.

### Do I need an AI agent for invoice chasing?

Usually no. Reminder sequences are fixed rules. Use AI later if you need to read messy job notes or emails to draft an invoice, with a person approving anything financial.

### How much does a first invoice automation cost?

It depends on scope. At Studio Naarm, [fixed-price automation projects](https://studionaarm.com/automation/) start from $2,400 + GST, and a focused first automation is typically live in about two weeks. Turning on built-in Xero or MYOB reminders can be free apart from your time.

### Who should own the workflow?

You should. The accounting file, the automation account and the credentials ought to be in your name, with documentation so someone else can maintain them. That is one of the checks we recommend when you [hire a small business automation consultant](https://studionaarm.com/articles/how-to-hire-a-small-business-automation-consultant/).

## Your next step

This week, do three things:

1. Count how many unpaid invoices you currently have, and how old the oldest is.
2. Write (or tighten) three reminder templates you are willing to send.
3. Note whether the real gap is *follow-up* or *creating the invoice when the job finishes*.

If follow-up is the only gap, turn on Xero or MYOB reminders and stop there for now. If invoices wait on retyping or memory, [book a free automation check with Studio Naarm](https://studionaarm.com/#contact). We will scope a fixed-price fix around your tools, build the standard path first, and leave the awkward exceptions for you to handle with a clear list instead of a Friday-night guilt pile.
