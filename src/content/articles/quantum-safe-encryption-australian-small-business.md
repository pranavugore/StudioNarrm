---
title: "Quantum-safe encryption for Australian small businesses: why to start now"
description: "The US NSA has told organisations to move to post-quantum encryption immediately, and eight major tech companies have backed the call. Australia's current deadline is 2030, but that may come forward. What it means for a small business, and a five-step plan you can start this month."
date: 2026-12-04
tags: ["Cyber security", "Post-quantum cryptography", "Small business"]
draft: false
---

In the first week of December 2026, US security agencies urged organisations to speed up their move to quantum-safe encryption. Eight of the biggest tech companies backed that call in a joint statement. For an Australian small business, the practical answer is: don't panic, but don't wait. Nothing you use today has been broken, and most of the change will come through software updates from your suppliers. Australia's current deadline is the end of 2030, but with the NSA now saying "immediately", treat 2030 as the latest date, not the target. This guide explains what happened, what it means for you, and five steps you can start this month.

## Contents

- [What happened this week](#what-happened-this-week)
- [Why quantum computers matter for encryption](#why-quantum-computers-matter-for-encryption)
- [The Australian timeline](#the-australian-timeline)
- [What a small business actually needs to do](#what-a-small-business-actually-needs-to-do)
- [Five steps to start this month](#five-steps-to-start-this-month)
- [Questions to ask your suppliers](#questions-to-ask-your-suppliers)
- [Who should move first](#who-should-move-first)
- [FAQ](#faq)
- [Your next step](#your-next-step)

## What happened this week

Three things landed within a few days of each other.

- **A research finding.** On 1 December, Anthropic published a mathematical result that lowers long-term confidence in some of the new post-quantum encryption standards. Anthropic and independent cryptographers said it poses no practical threat to systems in use today ([iTnews](https://itnews.com.au/news/anthropic-says-mathematical-find-raises-questions-about-some-forms-of-post-quantum-encryption-630775)).
- **A government call to move now.** On 2 December, the US National Security Agency (NSA) told owners and vendors of US national security systems to accelerate their transition to post-quantum cryptography immediately. In a joint statement with the Cybersecurity and Infrastructure Security Agency (CISA) and the White House's Office of the National Cyber Director, it committed to speeding up the upgrade across government and industry. The agencies also said recent advances do not present an immediate and widespread threat ([The Hacker News](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html)).
- **Industry backing.** Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle published a joint statement supporting that guidance and urging organisations to adopt the US standards body NIST's post-quantum algorithms as soon as possible ([same source](https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html)).

Earlier this year, CISA and its G7 partners had already published a call to action asking organisations to start the transition now rather than wait ([CISA](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/4284027)).

So the message is not "panic". It is "start now".

## Why quantum computers matter for encryption

Almost everything private you do online relies on public-key encryption: the padlock on your website, logging in to Xero or Microsoft 365, your VPN, card payments and secure email. The main methods in use today are called RSA and elliptic-curve cryptography (ECC). They're safe against today's computers.

A large enough quantum computer could break RSA and ECC. Nobody has built one yet, and estimates of when someone will vary. The risk today is "harvest now, decrypt later": someone copies encrypted data now and stores it until they can unlock it. If your data needs to stay private for ten years or more, such as health records, legal files, tax records or staff details, that risk applies to you already.

Post-quantum cryptography (PQC) means new encryption methods designed to resist quantum computers. NIST published the first standards in August 2024, and the big software providers have been building them in since.

## The Australian timeline

The Australian Signals Directorate (ASD) recommends that organisations stop using traditional public-key encryption (RSA, Diffie-Hellman, ECDH and ECDSA) by the **end of 2030** ([cyber.gov.au](https://www.cyber.gov.au/business-government/secure-design/planning-post-quantum-cryptography)). Its milestones:

| By | What ASD expects |
|---|---|
| End of 2026 | A refined transition plan |
| End of 2028 | Transition under way, starting with critical systems and sensitive or long-lived data |
| End of 2030 | Transition complete |

Treat these as the latest dates, not the targets. ASD published them before this week's announcements, and Australia usually moves in step with its Five Eyes partners. With the NSA now saying "immediately", these dates may well come forward. Starting now costs little and means you won't be scrambling if they do.

ASD's guidance names small and medium businesses among its audiences. Its advice is to scale the plan to the size of your IT, and to lean on reputable software and your vendors rather than building anything yourself.

## What a small business actually needs to do

You won't be writing encryption code. For most small businesses, the work falls into three buckets:

1. **Updated for you.** Cloud services such as Microsoft 365, Google Workspace, Xero and the major browsers will switch to post-quantum methods through their own updates. Your job is to keep them updated and know that it's happening.
2. **Settings you control.** Your website's hosting and SSL certificate, your domain and CDN (for example Cloudflare), your VPN or remote access, and any custom apps, APIs or automations. Some of these have a setting to switch on. Others need an upgrade.
3. **Things that can't change.** Old routers, firewalls, NAS backup boxes, servers and practice or point-of-sale systems that no longer get updates. These need a replacement plan, and they are often the real risk.

The work that matters is knowing which bucket each of your systems is in.

![Diagram: three kinds of system in a small business. Updated for you by suppliers (Microsoft 365, Google Workspace, Xero, browsers, payment providers); settings you control (website SSL, domain and CDN, VPN, custom apps and automations); and things that can't change and need replacing (old routers, backup boxes, on-site servers). Below, a timeline: start now, a written plan by end of 2026, critical systems moving by end of 2028, and 2030 at the latest.](/articles/quantum-ready-small-business.svg)

## Five steps to start this month

1. **List where encryption lives.** Website and email, cloud apps, remote access and VPN, Wi-Fi and firewall, backups, payment systems, and any custom software or automations that connect to other services. A spreadsheet is enough.
2. **Mark the long-lived data.** Which systems hold information that must stay private for ten years or more? Health, legal, financial, identity and staff records go to the top of the list.
3. **Update what's easy.** Turn on automatic updates, make sure your website supports TLS 1.3 (the current secure-connection standard), and switch on post-quantum options where your host or CDN already offers them.
4. **Ask your suppliers.** For each important vendor, ask whether they have a post-quantum roadmap and when their product will support it. Write down the answers. (Questions are below.)
5. **Write a one-page plan.** What gets updated, what gets replaced, who is responsible and by when, aiming well ahead of ASD's 2028 and 2030 milestones. Review it every six months, since the guidance is moving.

None of this is exotic. It's the same good housekeeping as two-step login and tested backups, with a deadline attached.

## Questions to ask your suppliers

ASD publishes a longer list of [post-quantum questions to ask vendors](https://www.cyber.gov.au/publication/post-quantum-questions-to-ask-your-vendors) and says you don't need to ask every vendor every question. For a small business, these five cover most of it:

- Which of your products will support post-quantum cryptography before the end of 2030, and when?
- Will we need to change a setting, upgrade, or replace hardware to get it?
- Is it included in our current licence, or will it cost more?
- Do any parts of your product have encryption that can't be updated, such as older hardware or firmware?
- How will you tell us when the change happens?

A supplier with a clear answer is a good sign. A supplier with no answer is worth noting in your plan.

## Who should move first

Every business will get there through updates, but some should act sooner:

- **Health practices,** including GP clinics, allied health and dental, because patient records stay sensitive for decades.
- **Accountants, lawyers, conveyancers and financial advisers,** for client files and identity documents.
- **Businesses that supply government or large companies,** because those customers will start asking about it in contracts and security questionnaires.
- **Anyone running older on-site servers or devices** that no longer get updates.

## FAQ

### Should I wait for ASD to update its deadline?

No. The first steps (listing your systems, asking suppliers, switching on what's already available) are cheap and useful whatever the final date is. Businesses that start now will simply be ready sooner.

### Is my encryption broken right now?

No. The US agencies and independent cryptographers say there's no immediate, widespread threat to the encryption in use today. The concern is data stolen now and decrypted years later, and the time it takes to change systems.

### What is post-quantum cryptography?

New encryption methods designed to stay secure even against a large quantum computer. NIST has published standards for them, and the major software and cloud providers are building them into their products.

### Do small businesses in Australia have to do this?

ASD's guidance is a recommendation, not a law, for most private businesses. But it sets the timeline that larger customers, insurers and regulators are likely to follow. Its current end date is 2030, and after the NSA's call to move immediately, expect that to tighten rather than relax.

### Does Microsoft 365, Google Workspace or Xero handle this for me?

Large cloud providers are updating their own services. You still need to check the parts you control: your website, domain, remote access, devices and any custom software or automations that connect to them.

### Can anyone make my business "quantum-proof"?

No one can honestly promise that. Encryption standards keep improving, and this week's research is a reminder of that. The realistic goal is "quantum-ready": you know where your encryption is, you've updated what you can, and you have a plan for the rest that can adapt as standards change.

### How long does a quantum-readiness check take?

For a typical small business, a few days of work spread over a couple of weeks: the inventory, the supplier questions, the easy updates and a written plan.

## Your next step

Start with step 1 this week: list your systems and mark the ones holding long-lived data. If you'd rather have help, [book a free call with Studio Naarm](https://studionaarm.com/#contact). We'll work through the list with you, update what's in reach, put the questions to your suppliers and leave you with a one-page plan that gets you ready well before the deadline.
