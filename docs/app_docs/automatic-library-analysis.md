---
id: automatic-library-analysis
title: When DfM Analysis happen?
description: When Gates checks a file, and how to start it yourself
---

Gates checks a file when it arrives, or when you start it. First check what is on in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features).

![Factory Features on the Enterprise plan](../../src/data/images/docs-images/live-factory-features.png "full")

- Turn on **Issues Discovery** to check the files that customers upload.
- Turn on **Manufacturing Features Discovery** to find holes and pockets, and to use the design playbook.
- Turn on **Parse your Network for Manufacturability** to read files from your factory PCs.

Check every switch, also on the Enterprise plan. A feature can be available in your plan and still be off.

## Start it yourself

For one part, open the project. Press the play button and choose **Discover Issues**.

For a factory PC, open [Endpoints](https://app.floating-gates.com/?menu=Endpoints) and press **Run Issue Finder Now**.

## See the results

Open [Summary](https://app.floating-gates.com/?menu=Summary). It shows how many files came from customers, how many from endpoints and how many issues are possible.

![The numbers on the Summary page](../../src/data/images/docs-images/live-factory-summary.png "full")

If you see no issues at all, check that your machine has a [design playbook](#prepare-your-factory/manuf-contraints). Without a playbook the check fails. For files on a PC, [test the endpoint](#connect-factory-cad-libraries/test-and-sync-endpoints) too.
