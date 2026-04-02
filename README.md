This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## OT Asset Summary

The following table summarizes the demo asset inventory defined in `ot_asset_management.sql`, grouped by Purdue Model level. Data queried directly from the SQLite schema.

| Purdue Level | Total Assets | Asset Types | Total Vuln Exposures | Unpatched | Unpatched Critical |
|:---:|:---:|---|:---:|:---:|:---:|
| 0 | 2 | Sensor, RTU | 0 | 0 | 0 |
| 1 | 4 | PLC, RTU | 5 | 4 | **2** |
| 2 | 3 | HMI, SCADA Server | 2 | 1 | **1** |
| 3 | 1 | SCADA Server | 1 | 1 | 0 |

> **3 unpatched critical vulnerabilities** span Levels 1–2 — the highest-risk exposure sits in Level 1 Basic Control devices (PLCs and RTUs) where a compromise can directly affect physical processes.

## MCP Integrations

This project uses the [Model Context Protocol (MCP)](https://modelcontextprotocol.io) to connect Claude Code to external systems during development and demo workflows. MCP servers provide Claude with structured access to live data and services without requiring custom API glue code.

### Configured MCP Servers

| Server | Purpose |
|---|---|
| **GitHub MCP** | Manage repositories, branches, pull requests, and issues directly from Claude Code |
| **Data Analytics Connection** | Query ServiceNow enterprise data in Snowflake using natural language — covers accounts, pipeline, renewals, customer health, and GTM metrics |
| **Sales Success Center** | Retrieve sales enablement content and competitive intelligence from the SSC knowledge base |
| **ServiceNow MCP Demo** | Authenticate and interact with a ServiceNow demo instance for live product demonstrations |
| **ValueMelody** | Access historical and pipeline value engineering data for deal support and business case generation |

### How It Works

MCP servers run as local processes that Claude Code connects to over a defined protocol. Each server exposes a set of **tools** (callable functions) and optionally **resources** (readable data). Claude can invoke these tools mid-conversation to fetch live data, take actions in external systems, or retrieve context that informs its responses.

Configuration lives in `.claude/settings.json` under the `mcpServers` key. To add a new integration, register a new server entry pointing to its executable or command, then restart Claude Code.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
