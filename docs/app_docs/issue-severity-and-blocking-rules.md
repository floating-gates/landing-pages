---
id: issue-severity-and-blocking-rules
title: Issue Severity and Blocking Rules
description: What Error, Warning and Info mean, and how to use them
---

Every issue has a severity. Use it to decide what to fix first.

![The 3 levels of severity](../../src/data/images/docs-images/live-severity.png)

- **ERROR**: the part cannot be made like this. Fix it before production.
- **WARNING**: it can be a problem. Somebody has to check it.
- **INFO**: only a note.

## Who sets it

If a person [opened the issue](#working-with-projects/proj-output/open-detected-issues), that person chose it. If Gates found it, it comes from the rule in your [design playbook](#prepare-your-factory/manuf-contraints).

Use **Error** for something you cannot make:

`SELECT Error FROM holes WHERE ( diameter ) < 2 SAY "We have no drill under 2 mm";`

Use **Warning** for something you can make but want to check first:

`SELECT Warning FROM holes WHERE ( depth ) > 50 SAY "Deep hole, check the tool";`

Do not use Error for everything. People will stop reading them.

## What blocks a part

Use this in your team:

1. Do not start production with an open ERROR.
2. Reply to every WARNING before you move it to **OK**.
3. Read the INFO. It does not block anything.
