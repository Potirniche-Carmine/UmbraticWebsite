# Install

Download Umbratic, connect at least one coding CLI, and make your first project.

## What you need

- A Mac with macOS 14 or later, Apple silicon or Intel, a PC with Windows 10 (version 2004) or later, x64 or ARM64, or a Linux computer, x86_64 or ARM64, with WebKitGTK 4.1
- At least one of these, with its own account or plan: Claude Code, Codex, Antigravity, Grok Build, or OpenCode

Umbratic itself has no account and costs nothing.

## Download

1. Get the installer for your computer from the [Download page](/download)
2. Open it and install Umbratic
3. Open Umbratic

### Linux

Umbratic is made for Omarchy and Arch, and runs on other distributions too. Paste this in a terminal:

```
curl -fsSL https://umbratic.ai/install.sh | bash
```

It needs WebKitGTK 4.1: on Arch, `sudo pacman -S webkit2gtk-4.1`. To remove Umbratic, end the command with `bash -s -- --uninstall` in place of `bash`. Your teams and messages stay.

## Connect a CLI

Umbratic finds the CLIs you already have. On the first start it shows **Connect at least one**.

1. Beside a CLI, click **Install** if it is not installed. Umbratic uses the CLI's own official installer
2. Click **Sign in** and finish in your browser
3. When it shows **Connected**, click **Continue**

You can add more later in **Settings › Coding agents**. A team can mix them.

To install or sign in by hand on a Mac or Linux, these are each CLI's own commands.

Claude Code:

```
curl -fsSL https://claude.ai/install.sh | bash
claude auth login
```

Codex:

```
curl -fsSL https://chatgpt.com/codex/install.sh | sh
codex login
```

Antigravity (run `agy` once to sign in):

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
agy
```

Grok Build:

```
curl -fsSL https://x.ai/cli/install.sh | bash
grok login
```

OpenCode:

```
curl -fsSL https://opencode.ai/v2/install | bash
opencode auth login
```

## Your first project

1. Click **+** (**New project**) in the rail down the left edge
2. Give the project a name
3. Click **Add folder…** and choose your project folder
4. Click **Create**
5. Click **+** beside **Chats**, write what you want and send it

The lead answers, asks you a question, or starts tasks. More in [Projects](/docs/projects) and [Chats and your team](/docs/chats).

## Updates

Umbratic looks for a new version of itself and of your CLIs when it opens, and then every ten hours. When one is ready, **Update available** shows in the title bar.

1. Open **Settings › Updates & about**
2. Click **Update**, then **Restart to update**

Your unsent drafts are kept. To stop the automatic check, turn off **Check for updates automatically**.

On Linux, click **Update** in **Settings › Updates & about**. It runs the install command for you and starts Umbratic again. You can also run that command yourself.

> Umbratic 0.5.1 starts fresh. The first time it opens over an earlier version, it asks you to press **Continue**, which clears your earlier projects, chats, automations, skills, saved environments, settings and backups. This cannot be undone, and unsent drafts go too.

## It keeps running

Closing the window does not quit Umbratic. It stays in the menu bar on a Mac, in the notification area on Windows and in the tray on Linux, and tells you with a system notification when a lead asks something, or a task waits, finishes or fails.

To quit, choose **Quit Umbratic** from that icon, or **Quit** on Linux. To have it start with your computer, turn on **Launch at login** in **Settings › General**.

On a Linux desktop without a tray, closing the window quits Umbratic.
