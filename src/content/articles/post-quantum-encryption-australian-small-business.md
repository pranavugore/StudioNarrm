---
title: "Post-quantum encryption: what the new warnings mean for Australian small businesses"
description: "Find where your business uses encryption, which data must stay private for years and what to update first: five steps for Australian small businesses after new US post-quantum warnings."
date: 2026-12-04
updated: 2026-12-22
checked: 2026-12-22
tags: ["Cyber security", "Post-quantum cryptography", "Small business"]
image: /articles/og/post-quantum-encryption-australian-small-business.png
imageAlt: "Title card: Post-quantum encryption: what the new warnings mean for Australian small businesses. Studio Naarm article by Pranav Gore."
draft: false
---

In early December 2026, US security agencies urged organisations to start moving to post-quantum encryption now, and eight of the biggest tech companies publicly backed the call. For an Australian small business, the reason to act is simple: anything encrypted today can be copied, stored and unlocked later, once the encryption is broken. Nothing you use has been broken yet, and much of the change will arrive through software updates. But knowing where your encryption is, and which data must stay private for years, is work you can start this week. This is not a technical migration manual, and it does not claim any product is quantum-proof.

![Diagram: harvest now, decrypt later. Today, encrypted data is copied. For years, it is stored. Later, it is unlocked once the encryption is broken. Below, five steps: locate where encryption is used, assess which data must stay private longest, triage what to fix first, implement updates and replacements, and communicate with staff and suppliers.](/articles/post-quantum-readiness-steps.svg)

## Contents

- [What happened](#what-happened)
- [Why move now: harvest now, decrypt later](#why-move-now-harvest-now-decrypt-later)
- [How to go about it: five steps](#how-to-go-about-it-five-steps)
- [Where encryption hides in a small business](#where-encryption-hides-in-a-small-business)
- [Questions to ask your suppliers](#questions-to-ask-your-suppliers)
- [Who should move first](#who-should-move-first)
- [What you don't need to do](#what-you-dont-need-to-do)
- [FAQ](#faq)
- [Your next step](#your-next-step)

## What happened

- **US agencies said move now.** On 2 December, the US National Security Agency (NSA) told owners and vendors of national security systems to accelerate their move to post-quantum cryptography immediately. In a joint statement with the Cybersecurity and Infrastructure Security Agency (CISA) and the White House's Office of the National Cyber Director, it committed to speeding up the upgrade across government and industry ([The Hacker News](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html)).
- **Big tech backed it.** Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle published a joint statement supporting that guidance and urging organisations to adopt post-quantum algorithms as soon as possible ([same source](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html)).
- **New research added urgency.** A day earlier, Anthropic published a mathematical result that lowers long-term confidence in some of the new post-quantum standards. Anthropic and independent cryptographers said it poses no practical threat to systems in use today ([iTnews](https://itnews.com.au/news/anthropic-says-mathematical-find-raises-questions-about-some-forms-of-post-quantum-encryption-630775)).

The agencies themselves say there is no immediate, widespread threat to today's encryption. The message is not "panic". It is "start now".

## Why move now: harvest now, decrypt later

Almost everything private your business does online relies on public-key encryption: the padlock on your website, logging in to Xero or Microsoft 365, your VPN, card payments and secure email. The main methods in use today, RSA and elliptic-curve cryptography, are safe against today's computers. A large enough quantum computer could break them.

Nobody has built that computer yet. The risk is that attackers don't need to wait for it. They can copy encrypted data now, store it cheaply, and unlock it later. CISA and its G7 partners call this "harvest now, decrypt later" and say it is already happening ([CISA](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4284027)).

So the useful question for a small business isn't "when will quantum computers arrive?". It's **"how long does my data need to stay private?"** Health records, legal files, tax and financial records, identity documents and staff details stay sensitive for years or decades. If that data travels or is stored under today's encryption, it is already exposed to this risk.

The second reason to start now is that change takes time. Finding every place encryption is used, waiting on suppliers and replacing old equipment never happens in a week.

## How to go about it: five steps

The Australian Signals Directorate (ASD) suggests a five-step approach in its [post-quantum planning guidance](https://www.cyber.gov.au/publication/planning-for-post-quantum-cryptography). Scaled to a small business, it looks like this.

### Step 1: Locate

List where your business uses encryption: website, email, cloud apps, remote access, Wi-Fi and firewall, backups, payment systems, and any custom software or automations that connect to other services. A spreadsheet is enough.

### Step 2: Assess

For each one, note what data passes through it and how long that data must stay private. Mark anything sensitive for five years or more.

### Step 3: Triage

Put long-lived sensitive data and systems you can't easily update at the top. Leave the low-risk, auto-updating tools for later.

### Step 4: Implement

Turn on automatic updates, make sure your website uses TLS 1.3 (the current secure-connection standard), switch on post-quantum options where your host or CDN offers them, and plan replacements for equipment that no longer gets updates.

### Step 5: Communicate

Ask your suppliers about their plans (questions below), tell staff what's changing, and review the list every six months while the guidance keeps moving.

## Where encryption hides in a small business

| Where | What to check | Who usually fixes it | Do not assume |
|---|---|---|---|
| Website and SSL certificate | TLS 1.3, post-quantum options at your host or CDN | Your web host or developer | That the padlock alone means post-quantum protection |
| Domain and CDN (e.g. Cloudflare) | Post-quantum key exchange switched on | You or your developer, often one setting | That it is already on for your plan; check the setting |
| Email (Microsoft 365, Google Workspace) | Supplier's post-quantum roadmap | The supplier, through updates | That a roadmap date covers your plan or region |
| Cloud apps (Xero, MYOB, CRM, booking) | Supplier's post-quantum roadmap | The supplier, through updates | That a large supplier has a plan; ask |
| VPN and remote access | Whether it can be updated or must be replaced | Your IT provider | That an older VPN will get a post-quantum update |
| Routers, firewalls, Wi-Fi | Firmware still supported? | Your IT provider, sometimes replacement | That a device out of support will ever be updated |
| Backups and NAS boxes | Encryption of stored backups, device still supported? | You or your IT provider | That old backups get re-encrypted automatically |
| Custom apps, APIs and automations | Libraries and connections they use | Whoever built them | That the builder is still maintaining them |
| Practice, point-of-sale or on-site servers | Vendor support and update path | The vendor, or replacement | That support continues past the current version |

We have not tested any supplier's post-quantum support for this article; the table lists what to check, not who is ready.

If automations or custom apps connect your systems, the ownership questions in our guide to [hiring a small business automation consultant](/articles/how-to-hire-a-small-business-automation-consultant/) help you find out who holds the accounts and can update them.

## Questions to ask your suppliers

ASD publishes a longer list of [post-quantum questions to ask vendors](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors) and suggests matching how deep you go to the risk of each product or service. For a small business, these five cover most of it:

- Does your product already support post-quantum cryptography, and if not, when will it?
- Will we need to change a setting, upgrade, or replace hardware to get it?
- Is it included in our current licence, or will it cost more?
- Do any parts of your product use encryption that can't be updated, such as older hardware or firmware?
- How will you tell us when the change happens?

A supplier with a clear answer is a good sign. A supplier with no answer is worth noting on your list.

## Who should move first

Everyone will get there, but businesses holding long-lived sensitive data should start first:

- **Health practices,** including GP clinics, allied health and dental, because patient records stay sensitive for decades.
- **Accountants, lawyers, conveyancers and financial advisers,** for client files and identity documents.
- **Businesses that supply government or large companies,** because those customers will start asking about it in contracts and security questionnaires.
- **Anyone running older on-site servers or devices** that no longer get updates.

## What you don't need to do

- **Write or choose encryption yourself.** Use reputable software and suppliers, and keep them updated.
- **Panic-buy a "quantum-proof" product.** Nobody can honestly promise that, and this month's research shows the standards are still being tested.
- **Replace everything at once.** Start with the data that must stay private longest and the systems that can't update themselves.

## FAQ

### What does "harvest now, decrypt later" mean?

Attackers copy encrypted data today and store it until they can break the encryption, for example with a future quantum computer. Data that must stay private for years is at risk even though it can't be read today.

### Why act now if quantum computers can't break encryption yet?

Because data copied today can be unlocked later, and because finding and updating every place your business uses encryption takes time. US agencies have urged organisations to start immediately for both reasons.

### Is my encryption broken right now?

No. The US agencies and independent cryptographers say there's no immediate, widespread threat to the encryption in use today.

### What is post-quantum encryption?

New encryption methods designed to stay secure even against a large quantum computer. The US standards body NIST has published standards for them, and the major software and cloud providers are building them into their products.

### Does Microsoft 365, Google Workspace or Xero handle this for me?

Large cloud providers are updating their own services. You still need to check the parts you control: your website, domain, remote access, devices, and any custom software or automations that connect to them.

### Can anyone make my business "quantum-proof"?

No one can honestly promise that. The realistic goal is "quantum-ready": you know where your encryption is, you've updated what you can, and you have a plan for the rest that can adapt as standards change.

## Your next step

Start with step 1 this week: list where your business uses encryption and mark the systems that hold long-lived data. If you'd rather have help, [ask Studio Naarm for a Quantum-ready check](/quantum-ready/) at a fixed price. We'll work through the list with you, update what's in reach, put the questions to your suppliers and leave you with a short plan for the rest.

## Sources

- [NSA urges immediate post-quantum migration](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html), The Hacker News, 3 December 2026
- [Anthropic says mathematical find raises questions about some forms of post-quantum encryption](https://itnews.com.au/news/anthropic-says-mathematical-find-raises-questions-about-some-forms-of-post-quantum-encryption-630775), iTnews, 1 December 2026
- [Preparing for the Post-Quantum Era: A Call to Action](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4284027), CISA and G7 Cyber Security Working Group partners, 3 September 2026
- [Planning for post-quantum cryptography](https://www.cyber.gov.au/publication/planning-for-post-quantum-cryptography), Australian Signals Directorate, published 6 July 2022, last reviewed 22 September 2025
- [Post-quantum questions to ask your vendors](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors), Australian Signals Directorate, published 16 July 2026, last reviewed 5 November 2026
