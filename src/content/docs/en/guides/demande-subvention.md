---
title: Grant application
description: The main steps of a grant application for a cultural-industry project, explained with diagrams.
---

This guide explains, step by step, how a **grant application** works for a cultural project (music, publishing, visual arts, film, video games, crafts...). A grant is **money given by a public body** to support a project: you don't pay it back, but it must be spent on the planned project.

:::note[General example]
This guide describes a **typical path**. Each funder (Canada Council for the Arts, CALQ, SODEC, city, MRC...) has its own rules, amounts and deadlines: always read its program before you start.
:::

## The whole path at a glance

```mermaid
flowchart TD
  A["Project idea"]:::person --> B["Find a funding<br/>program"]:::external
  B --> C{"Is my project<br/>eligible?"}
  C -- No --> B
  C -- Yes --> D["Prepare the application:<br/>description, budget,<br/>schedule, CVs, letters"]:::data
  D --> E["Submit the application<br/>before the deadline"]
  E --> F["Review by the funder<br/>and a jury"]:::external
  F --> G{"Decision"}
  G -- Refused --> H["Read the feedback,<br/>improve the application"]:::risk
  H --> E
  G -- Accepted --> I["Sign the agreement,<br/>receive the 1st payment"]:::new
  I --> J["Carry out the project"]:::new
  J --> K["Send the final report,<br/>receive the balance"]:::data
```

## Who does what

```mermaid
sequenceDiagram
  participant P as Applicant
  participant F as Funder
  participant J as Jury
  P->>F: Questions about the program
  F-->>P: Advice and eligibility
  P->>F: Complete application
  F->>J: Eligible applications sent on
  J-->>F: Assessment and recommendation
  F-->>P: Decision letter
  P->>F: Signed agreement
  F-->>P: First payment
  P->>F: Final report and receipts
  F-->>P: Payment of the balance
```

## Typical schedule

Expect **close to a year** between the first idea and the end of the project. Reviewing the applications alone takes several months.

```mermaid
gantt
  title Example of a one-year schedule
  dateFormat YYYY-MM-DD
  axisFormat %b
  section Preparation
  Find a program              :a1, 2027-01-01, 30d
  Build the application       :a2, after a1, 45d
  section Submission
  Deadline                    :milestone, m1, after a2, 0d
  Review and jury             :a3, after a2, 90d
  section Project
  Carrying out                :a4, after a3, 150d
  Final report                :a5, after a4, 30d
```

## Example budget

A funder rarely pays for the **whole** project. It often asks the budget to show other sources of money: other grants, expected income (sales, tickets), and your own contribution (money or working time).

```mermaid
pie title Where the money comes from (example $20,000 project)
  "Main grant" : 10000
  "Other grant" : 4000
  "Expected income" : 3000
  "Applicant's contribution" : 2000
  "Sponsors" : 1000
```

## The steps in detail

### 1. Find the right program

1. List the possible funders: federal, provincial, municipal, private foundations.
2. Read the **program guide**: who can apply, which projects, which amounts, which deadline.
3. If in doubt, **call the program officer**: advising you is their job.

### 2. Prepare the application

1. **Project description**: what, why, for whom, with whom. Keep it clear and concrete.
2. **Budget**: expenses and income must be **balanced** (total income equals total expenses).
3. **Schedule**: the main steps and their dates.
4. **Attachments**: CVs, examples of past work (portfolio), support letters, quotes.

### 3. Submit the application

1. Submit online, on the funder's portal, **a few days before** the deadline (portals slow down on the last day).
2. Keep a full copy of your application and the acknowledgement of receipt.

### 4. After the decision

- **Accepted**: read and sign the agreement, note the report dates, keep all your invoices.
- **Refused**: ask for the jury's feedback. Refusals are common: improve the application and resubmit at the next deadline.

## Checklist

This sheet sums up the documents to prepare. Print it and tick as you go.

<div class="safety-sheet">

<button type="button" class="safety-print" data-print-sheet>Print</button>

<div class="safety-sheet-header">
  <p class="safety-sheet-kicker">Checklist</p>
  <p class="safety-sheet-machine">Grant application (cultural project)</p>
</div>

#### Before you start

- ☐ Program chosen and program guide read
- ☐ Eligibility checked (person, organisation, type of project)
- ☐ Deadline written in the calendar

#### The application

- ☐ Project description (goals, audience, partners)
- ☐ Balanced budget (expenses = income)
- ☐ Schedule
- ☐ CVs of the key people
- ☐ Portfolio or examples of past work
- ☐ Support letters and quotes

#### Submission

- ☐ Application proofread by someone else
- ☐ Submitted a few days before the deadline
- ☐ Copy of the application and acknowledgement kept

#### After the decision

- ☐ Agreement read and signed
- ☐ Invoices and proof of expenses kept
- ☐ Final report sent on time

</div>
