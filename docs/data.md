# Data and privacy

Your work stays in one folder on your computer. Umbratic has no account and no telemetry, and sends nothing of its own but the feedback you choose to send.

## Where your work is

| System | Folder |
| --- | --- |
| Mac | `~/Library/Application Support/Umbratic` |
| Windows | `%APPDATA%\Umbratic` |
| Linux | `~/.local/share/umbratic` |

**Settings › Updates & about** shows the path, with **Open folder**.

In it:

- A database with your projects, chats, settings, and what each agent did
- `backups`: a copy of the database, made by itself before an update changes it, and a database that could no longer be read
- `logs`: Umbratic's warnings and errors
- `skills`: the skills your leads saved
- `remote`: the keys and paired devices of [remote control](/docs/remote-control), if you use it

## What Umbratic connects to

- **GitHub**, for updates to Umbratic
- **Each CLI's own maker**, for that CLI's updates
- **What you choose to download**, such as a local model, the speech model for dictation, or Chromium for browsing
- **Your own Tailscale network or relay**, if you turn on remote control
- **feedback.umbratic.ai**, only when you click **Send** in **Send feedback**

That is all. Umbratic sends no analytics, telemetry or crash reports.

## Your AIs, your accounts

Each agent is a CLI signed in with your own account. What it reads and writes goes to that provider, under its terms, as it does in a terminal. Umbratic does not sit in between.

A [local model](/docs/local-models) runs on your computer, and nothing you write to it leaves it.

## Inside your computer

Umbratic's window and its engine talk only on your computer, proving their shared launch key once before talking directly.

The engine listens on no network address but your computer's own. The one exception is remote control over Tailscale, where it also listens on your computer's Tailscale address, and only while you have that turned on.

## Remote control

It is off until you turn it on. When it is on, everything between your devices and your computer is encrypted end to end, so neither Tailscale nor a relay can read it. See [Remote control](/docs/remote-control).

## Send feedback

The **Leave feedback** button above the message box, or at the bottom right of the **Board**, opens **Send feedback**. Choose **Bug**, **Idea** or **Feedback**, write, and click **Send**. Nothing leaves your computer before you do.

What you write is encrypted on your computer before it is sent, with a key only Umbratic's maintainer holds, so nothing on the way and nothing where it is kept can read it. Only three things go with it unencrypted: whether it is a bug, an idea or feedback, your Umbratic version, and your system, such as `macOS 15.1 · arm64`. It is kept in a database on Cloudflare with the day it arrived, and nothing else: no name, email, account, address or exact time. Your internet address is used only to stop too many reports in a minute, and is not kept.

Tick **Include logs** to add the end of Umbratic's logs, encrypted with the rest. The code that sends and keeps it is in [`feedback/`](https://github.com/Potirniche-Carmine/Umbratic/tree/main/feedback) on GitHub.

## Logs

Umbratic keeps its warnings and errors in `logs/engine.log` in the data folder, so a problem can be looked into later. The log holds no keys, prompts or messages, is kept from growing without end, and is sent nowhere by itself.

**Settings › Updates & about** has **Copy** under **Logs**, which copies the end of the log with your home folder and account name left out, and **Open folder**.

For more detail, set this before you open Umbratic:

```
UMBRATIC_LOG=debug
```

## Open source

Umbratic is MIT-licensed, so you can read the engine, the app and the updater yourself on [GitHub](https://github.com/Potirniche-Carmine/Umbratic). The website's own promises are on the [Privacy](/privacy) page.
