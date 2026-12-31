# Settings

Every setting in Umbratic, what it does, and what it starts as. Open Settings with `⌘,` on a Mac or `Ctrl+,` on Windows and Linux. Use **Search** at the top to find any setting by its name or what it does. Each change is saved at once.

## General

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Your name** | You | Shown on your messages and at the foot of the sidebar |
| **Theme** | System | **System**, **Light** or **Dark**. System follows your computer |
| **Launch at login** | Your system's setting | Starts Umbratic with your computer |
| **Keep computer awake** | Off | **While working** keeps the computer and its screen on while agents work, and **Always** while Umbratic is open |
| **Also when lid is closed** | Off | On a Mac, with Keep computer awake on. Asks for administrator permission, and lets the Mac sleep again if Umbratic quits or the battery drops to 15% |

## Chats

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Send with Enter** | On | On: Enter sends and Shift+Enter starts a new line. Off: Enter starts a new line and ⌘Enter or Ctrl+Enter sends |
| **Dictate with Cohere Transcribe** | Off | Writes what you say with a speech model on this computer, in place of the system's dictation. Works on Mac, Windows and Linux, and lets the iPhone app dictate even when the computer has no microphone |
| **Suggest replies** | On | Shows your likely next message in gray in the empty message box. Enter sends it and Tab edits it |
| **Queue messages while the team works** | Off | What you send during a run waits for its answer instead of steering it |
| **Archive chats after** | 48 hours | Archives chats with nothing new for **24 hours**, **48 hours** or **72 hours**, or **Never**. Recommended. Archived chats are deleted after 30 days |

### Dictation

With **Dictate with Cohere Transcribe** on, Umbratic downloads a small speech model, about 450 MB, and the microphone in the message box writes with it. It runs on your computer, in 14 languages, and nothing you say leaves it.

- Click the microphone and speak. It shows **Loading dictation…** while the model starts, then your words appear in gray as you say them
- Click the microphone again or press Esc, and they stay as ordinary text
- Use the dropdown beside the microphone to switch between **Cohere Transcribe** and **System dictation**, or choose a microphone
- Dictation also ends when you type, click away, switch apps, or after 10 minutes
- The model unloads after 3 minutes of idle time to free memory

Turning the switch off deletes the model.

## Notifications

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Questions** | On | Sends a notification when a lead or agent asks you something |
| **Tasks** | On | Sends a notification when a task waits, finishes or fails |
| **Automations** | On | Sends a notification when an automation runs |
| **Notification sound** | On | Plays the system sound with notifications |

## Shortcuts

Every shortcut, and a way to change each. See [Keyboard shortcuts](/docs/keyboard).

## Coding agents

The coding agents Umbratic can run, each with its own page for plugins, connectors, skills and sign-in. See [Your AI CLIs](/docs/agents).

## Team

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Big jobs** | Use workers | **Use workers** has the lead design big jobs and workers build them; **Ask me** asks each time; **Lead alone** has the lead build it all. Applies to new chats |
| **Files to copy for workers** | .env, .env.local, .env.development | Files git ignores that are copied into each new worktree, so a worker has what your project needs to run |

## Direct Messages

The models listed under **Direct Messages** in the sidebar. **Add** adds one, the × beside a model removes it, and dragging changes the order. Until you choose, it is the default model of each CLI you are signed in to.

## Browser & computer

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Browser access** | Off | Lets coding agents browse web pages with Playwright, with a switch for each CLI |
| **Browser** | Chrome, else Edge, else Chromium | The browser agents use, of those you have |
| **Computer use** | Off | Lets coding agents control app windows in the background, with a switch for each CLI |

## Approvals

Lists every app, command, file and tool you chose **Always allow** for, with app icons, and lets you remove any of them. An app is remembered everywhere; an exact command, a file or a tool is remembered only in its project.

## Skills

Every skill saved in Umbratic, its description, and which automations use it. Click one to read, edit or delete it.

## Local models

Models that run on your computer. See [Local models](/docs/local-models).

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Internet access** | Off | On a Mac, lets agents on local models use the internet |

## Phone & remote

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Remote control** | Off | Lets your other computers and iPhone reach this computer |

With it on, choose how your devices reach this computer: **Tailscale**, **Cloudflare**, or **Your own server**. See [Remote control](/docs/remote-control).

## Updates & about

| Setting | Starts as | What it does |
| --- | --- | --- |
| **Check for updates automatically** | On | Umbratic looks for a new version of itself and of your CLIs when it opens, then every ten hours |

Also shows the version you have, **Data**: the folder everything is kept in, with **Open folder**, and **Logs**, with **Copy** and **Open folder**. See [Data and privacy](/docs/data).

## Set outside Settings

| Where | Setting | Starts as |
| --- | --- | --- |
| The message box | **Access** | Auto |
| **Members** | The team of a new chat | The team of the newest chat in the project |
| The chat, at a usage limit | **Continue when the limit resets** | On, then as in the project's newest chat |
| The Board | **Workers** | On |
| The Board | How far back **Done** goes | 24 hours |
