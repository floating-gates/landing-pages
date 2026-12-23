---
id: cad-revisions
title: CAD Revisions
description: Keep all the versions of a part in one project
---

Use **Revisions** to keep all versions of a part in one project.

![A project with 5 revisions](../../src/data/images/docs-images/live-project-revisions.png "full")

Turn it on in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features). It is available from the Pro plan.

## Upload the versions

1. Open your Huckster Interface. Write your email and press **Continue**.
2. Drop all STEP files of the part in the CAD box. Every file becomes one revision.
3. Drop the PDF drawings in the GD&T box if you have them.
4. Press **New project**.

Use the same name for the PDF and the STEP. `clutch2.pdf` goes with `clutch2.step`.

Upload only versions of the same part. Make a new project for a different part.

## Compare them

Open the project and press the branch icon at the top.

![The revision history of a clutch part](../../src/data/images/docs-images/live-revision-history.png "full")

The green row is the **Committed** revision, the one you use now. All other rows are compared with it. Here revision 5 has a boss height of 9.3 and not 8.1, and one hole pattern is removed.

Press the arrow to use another revision. Press **Project** to go back to the 3D model.

## Add a new version

Use the form on the same page. Drop the file, write a label like Rev B and what you changed. Press **Add revision**.

![Add a revision to an existing project](../../src/data/images/docs-images/live-add-revision.png "full")

For files on an [endpoint](#connect-factory-cad-libraries/add-an-endpoint) you do not need to upload. The client sends the latest version from the folder.
