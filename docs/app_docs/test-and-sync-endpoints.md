---
id: test-and-sync-endpoints
title: Test and Sync Endpoints
description: Check the connection and bring the files into projects
---

Test the endpoint right after you [add it](#connect-factory-cad-libraries/add-an-endpoint).

![Two endpoints, one open with its files](../../src/data/images/docs-images/2-endpoints.png "full")

1. Open [Endpoints](https://app.floating-gates.com/?menu=Endpoints).
2. Press **Test Presence**.
3. Open the endpoint. **Remote Directory Found** must say **Reachable**.

## Get the files

1. Press **Find Files** to see the CAD files in the folder.
2. Press **Sync Files to Projects** to make projects from them.
3. Press **Run Issue Finder Now** to check them.

Then open [Projects](https://app.floating-gates.com/?menu=Projects) and look under **Projects from Internal Endpoints**.

## If it is not reachable

Go to the PC and check:

- Is it on, and on the same network?
- Is the client running? Start it again if somebody restarted the PC. See [Windows](#connect-factory-cad-libraries/good2manufactured/install-good2manufactured-win), [Linux](#connect-factory-cad-libraries/good2manufactured/install-good2manufactured) or [macOS](#connect-factory-cad-libraries/good2manufactured/install-good2manufactured-mac).
- Is port 9997 open?
- Did the IP change?
- Is the folder path correct?

## Infrastructure Status

![Infrastructure Status with no endpoints yet](../../src/data/images/docs-images/live-endpoint-status.png "full")

This is the page with no endpoints. **Directory Links** counts the folders Gates can reach. **Libraries Covered by Design Playbook** counts the endpoints with [rules](#prepare-your-factory/manuf-contraints).
