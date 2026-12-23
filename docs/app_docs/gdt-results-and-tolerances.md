---
id: gdt-results-and-tolerances
title: GD&T Results and Tolerances
description: Read the tolerances and compare them with your machine
---

Run the [GD&T extraction](#working-with-projects/proj-output/gdnt-recognition) first. The tolerances show on the model and in the panel.

![Tolerances on the 3D model](../../src/data/images/docs-images/gdt-on-model.png)

Read the values under **Found Tolerances**. Press **Hide MBD Overlay** if the labels cover the part.

## Compare with your machine

Find the smallest tolerance in the list. Compare it with the precision of your machine. You can see it on the [Machines](https://app.floating-gates.com/?menu=Machines) page.

| Machine | Precision |
| --- | --- |
| FDM 3D Printer | ±0.1 mm |
| SLS 3D Printer | ±0.03 mm |
| CNC 3-Axis | ±0.01 mm |
| SLA 3D Printer | ±0.005 mm |

If the drawing says ±0.05 mm, use the CNC. The FDM printer cannot do it.

If no machine can do it, ask the designer if the part really needs that tolerance.

## Check the values

AI reads the values from the PDF, so check them.

1. Press **GD&T** to open the drawing.
2. Compare the important values.
3. Check the units. Some drawings are in inches, not mm.

If a value is wrong, [open an issue](#working-with-projects/proj-output/open-detected-issues) on that surface.
