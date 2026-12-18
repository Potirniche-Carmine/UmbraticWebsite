# Data and privacy

Your work stays in one folder on your computer. Umbratic has no account, no server, and no telemetry.

## Where your work is

| System | Folder |
| --- | --- |
| Mac | `~/Library/Application Support/Umbratic` |
| Windows | `%APPDATA%\Umbratic` |

**Settings › About** shows the path, with **Open folder**.

In it:

- A database with your channels, chats, settings, and what each agent did
- `backups`: a copy of the database, made by itself before an update changes it
- `skills`: the skills your leads saved
- `remote`: the keys and paired phones of [remote control](/docs/remote-control), if you use it

## What Umbratic connects to

- **GitHub**, for updates to Umbratic
- **Each CLI's own maker**, for that CLI's updates
- **What you choose to download**, such as a local model, the speech model for dictation, or Chromium for browsing
- **Your own Tailscale network or relay**, if you turn on remote control

That is all. Umbratic sends no analytics, telemetry or crash reports.

## Your AIs, your accounts

Each agent is a CLI signed in with your own account. What it reads and writes goes to that provider, under its terms, as it does in a terminal. Umbratic does not sit in between.

A [local model](/docs/local-models) runs on your computer, and nothing you write to it leaves it.

## Inside your computer

Umbratic's window and its engine talk only on your computer, and what passes between them is encrypted with AES-256.

The engine listens on no network address but your computer's own. The one exception is remote control over Tailscale, where it also listens on your computer's Tailscale address, and only while you have that turned on.

## Remote control

It is off until you turn it on. When it is on, everything between your iPhone and your computer is encrypted end to end, so neither Tailscale nor a relay can read it. See [Remote control](/docs/remote-control).

## Logs

Umbratic writes no log files unless you ask. To find a problem, start it with logging on by setting these before you open it:

```
UMBRATIC_LOG=debug
UMBRATIC_LOG_FILE=1
```

The log is then kept in `logs/engine.log` in the data folder, and is kept from growing without end.

## Open source

Umbratic is MIT-licensed, so you can read the engine, the app and the updater yourself on [GitHub](https://github.com/Potirniche-Carmine/Umbratic). The website's own promises are on the [Privacy](/privacy) page.
