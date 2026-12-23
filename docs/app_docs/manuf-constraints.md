---
id: manuf-contraints
title: Manufacturing Constraints
description: Write the rules of your factory in a design playbook
---

Write the limits of your factory in a **Design Playbook**. Gates checks every part against it.

## Create the playbook

1. Turn on **Manufacturing Features Discovery** in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features).
2. Open [Design Playbook](https://app.floating-gates.com/?menu=Design+Playbook).
3. Write a name, like `Bracket-AL6061`, and press **Add Playbook**.

## Add a rule

Press the arrow to open the playbook. Go to **DfM Queries**.

![The rule builder](../../src/data/images/docs-images/live-playbook-rule.png "full")

Choose from the lists. You do not have to write any code.

- **SELECT**: Error, Warning or Info.
- **FROM**: the feature, like Holes or Pockets.
- **WHERE**: diameter or depth, and the number in mm.
- **SAY**: the message people will see on the issue.

This rule finds holes under 2 mm:

`SELECT Error FROM holes WHERE ( diameter ) < 2 SAY "Hole is too small";`

Check **Generated Query**. Then press **Add Query to Playbook**.

## Set it on a machine

Do not skip this. Without it **Discover Issues** fails.

![Choose the playbook on each machine](../../src/data/images/docs-images/live-machine-playbook.png "full")

1. Open [Machines](https://app.floating-gates.com/?menu=Machines).
2. Choose your playbook under **Design Playbook** on the machine card.
3. Scroll down and press **Update Machine Fleet**.
4. Press OK in the popup.

It does not show a saved message. Reload the page to check it.

Make separate playbooks for separate machines. A 3D printer and a CNC do not have the same limits.
