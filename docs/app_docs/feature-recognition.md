---
id: feature-recognition
title: Feature Recognition
description: Find the holes, pockets and other features on a part
---

Feature recognition finds the holes, pockets, slots and thin walls on the 3D model. The rules in your [design playbook](#prepare-your-factory/manuf-contraints) use them.

![Features found on a part](../../src/data/images/docs-images/feature-detection.png)

## Run it

1. Turn on **Manufacturing Features Discovery** in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features). It is available from the Pro plan.
2. Open the project. Set the material and the machine.
3. Press the play button and choose **Analyze Manufacturing Features**.
4. Press **Run Feature Recognition**.

![The feature panel](../../src/data/images/docs-images/live-feature-panel.png)

See the list in **Features**. Use **Part Setup** to check the material and machine of every solid. **Console** shows the messages of the solver.

## If it shows 0 features

The result can be 0 even when the part has visible holes. Always look at the part before you accept it.

Check **Part Setup** first. Press **Re-run Analysis**. If it is still 0, check the part by hand and [open an issue](#working-with-projects/proj-output/open-detected-issues) for what you find.
