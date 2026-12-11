---
id: install-client
title: Good2Manufactured (Client)
description: Put the Good2Manufacture agent on every Windows, Linux, or macOS machine that holds CAD or GD&T.
---

The Good2Manufacture Client is a small agent that runs next to your files. It speaks to the [Good2Manufacture Server](#what-is-gates/install) and fetches the latest CAD and GD&T revisions so the server can evaluate them.

A client without a server cannot evaluate files. Install the server first, then put this agent on each endpoint.

## Client Requirements

| Component | Specification |
| --- | --- |
| Required Package | `good2manufactured` |
| Windows | Windows 10 or 11 (64-bit), package `good2manufactured.exe` |
| Linux | x64 host, package `good2manufactured` |
| macOS | macOS 12 or newer, package `good2manufactured` |
| Memory | 4 GB RAM minimum |
| Network | Reachable from the server on TCP port 9997 |
