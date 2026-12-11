---
id: good2manufactured
title: Install Good2Manufactured (Client) 
description: A lightweight agent for Windows, Linux, and macOS that securely exposes local CAD files to the Good2Manufacture server.
---


## 1. Download the client

Log into the [Admin Panel](https://app.floating-gates.com/dashboard?menu=Admin) or open the [Good2Manufacture download page](https://floating-gates.com/good2manufacture) and take the binary for this operating system.

## 2. Open port 9997

The agent listens on port **9997**. Allow inbound TCP 9997 on the endpoint before you register it.

## 3. Start the agent

Platform-specific steps live in the client chapters:

- [Windows Install](#good2manufactured/install-good2manufactured-win)
- [Linux Install](#good2manufactured/install-good2manufactured)
- [macOS Install](#good2manufactured/install-good2manufactured-mac)

## 4. Register the endpoint

Open [Endpoint Setup](https://app.floating-gates.com/?menu=Endpoints), enter the IP of the machine, and set the root directory that holds the CAD library.

![Reachability test](../../src/data/images/docs-images/reachable.png)

When the row is healthy, the server can see the files on that PC and will keep parsing the latest revision.
