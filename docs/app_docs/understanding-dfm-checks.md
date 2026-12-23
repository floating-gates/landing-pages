---
id: understanding-dfm-checks
title: Understanding DfM Checks
description: What Gates compares, and what you need to set first
---

DfM means Design for Manufacturing. The check tells you if your factory can make the part.

Gates finds the features on the part, like holes and pockets. Then it compares them with the rules in your [design playbook](#prepare-your-factory/manuf-contraints). It checks only the rules you wrote.

## Example

You add this rule because your smallest drill is 2 mm:

`SELECT Error FROM holes WHERE ( diameter ) < 2 SAY "Hole is too small";`

A customer uploads a part with a 1.5 mm hole. Gates finds the hole and reads the diameter. You get an **Error** with the text "Hole is too small".

## Before you run a check

1. Upload the CAD file, or get it from an [endpoint](#connect-factory-cad-libraries/add-an-endpoint).
2. Set the [material and the machine](#working-with-projects) in the project.
3. Set a playbook on that machine.

Add the PDF drawing if you have it. Use the same name as the CAD file.

## Check your playbooks

Open [Design Playbook](https://app.floating-gates.com/?menu=Design+Playbook) and see **Playbook Coverage**.

![Playbook coverage, with the number of rules](../../src/data/images/docs-images/live-playbook-coverage.png "full")

- **Empty**: no rules. It checks nothing.
- **Populated**: it has rules.
- **Comprehensive**: 3 rules or more.

## If there are no issues

It means no rule matched. Still look at the part before production. If you find a problem that Gates missed, add a rule for it.

Next, read about [severity](#understanding-dfm-checks/issue-severity-and-blocking-rules).
