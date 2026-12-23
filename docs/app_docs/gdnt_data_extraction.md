---
id: gdnt-recognition
title: GD&T Data Extraction
description: Read the tolerances from the CAD model or from the PDF drawing
---

Gates can read the tolerances from the STEP file, or from the PDF drawing using AI.

![A part with its PDF drawing](../../src/data/images/docs-images/live-model-and-drawing.png "full")

1. Open the project and press the play button.
2. Choose **Extract Tolerances (3D/2D)**.
3. Press **Run GD&T analysis**.
4. Read the list under **Found Tolerances**.

The labels also show on the model. Press **Hide MBD Overlay** to hide them.

## No GD&T found in this CAD model

The panel shows this message when Gates finds no tolerances in the model.

![The GD&T panel when the file has no tolerances](../../src/data/images/docs-images/live-gdt-panel.png)

Usually the STEP file has only the shape. Go back to your CAD program and export it again as AP242 with PMI. Upload the new file and run it again.

Check the drawing too. The **GD&T** button has a green tick if the project has a PDF. Open it and make sure it is the drawing of this part.

Next, read [GD&T Results and Tolerances](#understanding-dfm-checks/gdt-results-and-tolerances).
