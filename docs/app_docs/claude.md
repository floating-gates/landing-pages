---
id: connect-claude
title: Claude
description: Register the AI Connect MCP server with Anthropic using your Gates API key.
---

Connect Claude to Gates and ask about your projects and issues in the chat.

## Get the API key

Click your name at the bottom left. Open **API keys & Licences**. Press **Generate** under **Set API keys** and copy the key.

![Where to generate the API key](../../src/data/images/docs-images/live-api-keys.png "full")

Do not share this key. It gives access to your factory data.

## Add the connector

1. Open [Connectors](https://claude.ai/customize/connectors) in Claude.
2. Press **Add**, then **Add custom connector**.
3. Paste the server URL: `https://app.floating-gates.com/api/mcp`
4. Choose **API key** and paste your key. Send it as **Authorization: Bearer**.
5. Press **Add**.

If you see **Request headers** and not **API key**, add a header with the name `Authorization` and the value `Bearer your-key`. Keep one space after Bearer.

On a Team or Enterprise plan the owner has to add it first. Then you connect to it.

## Use it in Claude Code

Run this in the terminal. Put your key at the end.

```bash
claude mcp add --transport http floating-gates https://app.floating-gates.com/api/mcp --header "Authorization: Bearer your-key"
```

Run `claude mcp list` to check it.

## Test it

Ask "Which issues are still open in my projects?"

If it does not work, check the URL and the key again. If you generated a new key, remove the connector and add it again with the new one.
