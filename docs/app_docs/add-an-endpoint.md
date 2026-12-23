---
id: add-an-endpoint
title: Add an Endpoint
description: Connect a PC so Gates can read the CAD files on it
---

An endpoint is a PC in your factory with CAD files. Add it here and Gates reads the files from its folder.

## Prepare the PC

1. Install the [client](#connect-factory-cad-libraries/good2manufactured) and start it.
2. Open port **9997** in the firewall.
3. Note the IP address and the path of the CAD folder.

## Add it in Gates

Turn on **Parse your Network for Manufacturability** in [Factory Features](https://app.floating-gates.com/?menu=Factory+Features). You need the Enterprise plan. Then open [Endpoints](https://app.floating-gates.com/?menu=Endpoints) and scroll down to **Add Endpoints**.

![The Add Endpoints form](../../src/data/images/docs-images/live-add-endpoint.png "full")

| Field | What to write |
| --- | --- |
| IP Address | IP of the PC, like `192.168.1.2` |
| Port | Always 9997 |
| Where CAD & GD&T are located | Folder path on that PC |
| Warning Email | Who gets the warnings |
| Name | Optional. Use one you remember, like "Lab PC" |
| Compatible Machine | The machine for these parts |

Press **Add Endpoint**. If the button is grey, something is still empty.

If there is no machine in the list, [add one](#prepare-your-factory/production-machines) with a material first. You can choose only one machine. If the PC has parts for two machines, use two folders.

Give the PC a fixed IP address. If the IP changes, Gates cannot find it.

Next, [test the endpoint](#connect-factory-cad-libraries/test-and-sync-endpoints).
