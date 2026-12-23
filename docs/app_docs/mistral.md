---
id: connect-mistral
title: Mistral
description: Register the AI Connect MCP server with Mistral using your Gates API key.
---

Connect Mistral to Gates and ask about your parts in the chat.

## Get the API key

Click your name at the bottom left. Open **API keys & Licences**. Press **Generate** under **Set API keys** and copy the key.

![Where to generate the API key](../../src/data/images/docs-images/live-api-keys.png "full")

Do not share this key. It gives access to your factory data.

## Add the connector

Open [Connectors](https://console.mistral.ai/connectors) in Mistral and create a new custom connector.

![The custom connector form in Mistral](../../src/data/images/docs-images/custom-connector.png)

| Field | Value |
| --- | --- |
| Server | `https://app.floating-gates.com/api/mcp` |
| Authentication Method | Custom |
| Connection header | Authorization |
| Global header | Bearer |
| Value | Your API key |

Create it and connect.

## Test it

Start a new chat and select the connector. Ask "Did you find any issues today?"

![Mistral answers with data from Gates](../../src/data/images/mistral_output.png)

If it does not connect, copy the key again and check that there is no space in it. Check that the server ends with `/api/mcp`. If you generated a new key, change it in Mistral too.
