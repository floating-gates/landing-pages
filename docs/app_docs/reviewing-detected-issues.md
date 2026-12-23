---
id: reviewing-detected-issues
title: Reviewing Detected Issues
description: Read an issue, find it on the part and close it
---

Open the project and click **Issues** on the left. You see the issues found by Gates and the ones written by people. The second kind has the label **HUMAN FOUND**.

![An issue and its surface on the model](../../src/data/images/docs-images/live-issue-on-part.png "full")

## Close an issue

1. Start with the **ERROR** ones.
2. Read which surface it is. Find it on the model.
3. Decide what to do. Change the design, change the machine or accept it.
4. Write it in the reply and press **Send**.
5. Move the switch from **ISSUE** to **OK**.

Do not close it without a reply. Other people need to know what you decided.

## Find issues with Gates

Turn on **Issues Discovery** in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features). It is available from the Pro plan.

Press the play button in the project and choose **Discover Issues**. Press **Discover Issues** again at the bottom of the panel. It runs 4 steps.

![Issue Discovery stopped because the machine has no playbook](../../src/data/images/docs-images/live-issue-discovery.png)

Step 4 fails if the machine has no playbook. The message is **The selected Machine does not have a Playbook assigned**. To fix it, go to [Machines](https://app.floating-gates.com/?menu=Machines) and choose a [design playbook](#prepare-your-factory/manuf-contraints) for that machine. Then run it again.

Use **Show Problematic Only** in [Projects](https://app.floating-gates.com/?menu=Projects) to see only the projects with problems.
