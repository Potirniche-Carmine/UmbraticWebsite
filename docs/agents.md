# Your AI CLIs

Every agent in Umbratic is a coding CLI you already have, signed in with your own account and running with its own tools on the plan you already pay for.

## The five CLIs

- **Claude Code**
- **Codex**
- **Antigravity**
- **Grok Build**
- **OpenCode**, which runs the providers you set up in it, and [local models](/docs/local-models)

You need at least one. A team can mix them, and that is where Umbratic helps most: work spread over several subscriptions, and one AI checking another's.

## Connections

**Settings › Connections** lists them. Click a CLI to open its page.

- **Install**, **Sign in** and **Sign out** use the CLI's own commands
- Umbratic tells you when a CLI has an update
- **Manage plan** opens the CLI's own plan page

Each CLI's page has three tabs:

| Tab | What it holds |
| --- | --- |
| **Plugins** | The CLI's plugins: install, enable, disable, remove |
| **Connectors** | MCP servers the CLI can use. **Add connector…** adds one |
| **Skills** | The skills that CLI can read |

## Usage limits

The rings at the foot of the sidebar show how much of each CLI's usage limits you have used. Click one for each limit, how full it is, and when it resets.

With members on **Auto**, Umbratic keeps the team where there is room and moves work when a CLI reaches its limit. See [Auto](/docs/channels#auto).

## Models

Click the ⇄ on a member's picture, or on the model in a direct message, to pick a model. **Auto** is first, and your current model is listed right under it so changing its effort takes one click.

## Browser access

Agents can browse web pages with Playwright.

1. Open **Settings › General** and turn on **Browser access**
2. If Umbratic asks to download Chromium, click **Download**
3. Choose which CLIs may browse with the switch beside each

**Browser** chooses which browser they use: Chromium, Google Chrome or Microsoft Edge, of those you have.

When an agent opens a browser, a **Browser** row appears in the **Running** card at the right of the chat. Click it to watch the page live.

## What agents may do

The **Access** control at the foot of the message box sets it for every agent: **Read**, **Auto** or **Full**. See [Access](/docs/channels#access-what-agents-may-do).
