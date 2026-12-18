# Channels and your team

A channel is a room for one piece of work. You write to its lead, and its team does the work in your project folder.

## Make a channel

1. Click **+** beside **Channels**, or press `⌘N` on a Mac or `Ctrl+N` on Windows
2. Give it a name
3. Click **Add folder…** to tie it to a project folder
4. Click **Create**

- The first folder is where the team works and commits
- You can add more folders later from the folder button in the channel's header. The team can read and write those too
- A channel with no folder works in a folder of its own that Umbratic keeps

## The team

Every channel has a team, listed in the **Members** panel on the right.

| Member | What it does |
| --- | --- |
| **Lead** | Reads everything you write. Can read, edit files, and run commands directly per **Access**, and spawns workers as background subagents for parallel work |
| **Workers** | Do the tasks, in parallel. One to eight of them |
| **Reviewer** | Checks each finished task without knowing who wrote it, and passes it or sends it back |

A new team is one lead, one worker and a reviewer, all on **Auto**.

- Click the ⇄ on a member's picture to choose its model, or leave it on **Auto**
- **Add a worker** and **Remove a worker** change how many work at once
- The reviewer can be turned off from its picker
- Each channel keeps its own team

Press `⌘⇧T` on a Mac or `Ctrl+Shift+T` on Windows to show or hide the panel.

## Auto

A member on **Auto** runs on its CLI's own default model, and Umbratic chooses the CLI:

- The lead takes the first CLI with room in your usage limits
- Workers are spread over the CLIs with the most room
- The reviewer is put on a different CLI than the workers, so one AI's work is checked by another

When a CLI reaches its limit partway through a task, the work moves to another CLI, with a line such as "Moved to Codex: Claude Code is at its limit until 3:40 PM". If none has room, the work pauses and goes on by itself when the limit resets.

Auto never seats OpenCode. Pick it by hand for a member if you want it.

## Tasks

When the lead starts a task, it appears as a row under the lead's message, with the worker, its model, and where the task stands: **Working**, **Waiting**, **Done**, **Failed** or **Stopped**.

- Click a task to open its thread, follow the worker, or reply to it. You never have to
- The thread shows the reviewer's verdict: **Passed** or **Sent back**
- **Stop** in a thread stops that task. `⌘.` on a Mac or `Ctrl+.` on Windows stops the whole team
- A yellow dot on a channel in the sidebar means something there waits on you

When the last task is back, the lead answers what you asked, from everything its workers found.

## Changes land by themselves

Workers that write work in their own git worktrees, so they never trip over each other or your open files. Once the reviewer passes a task, its changes are applied to your folder's branch as one commit, with a line like:

```
Changed 4 files · +120 −8 · View · Undo · Push · Open PR
```

- **View** shows what changed
- **Undo** takes the commit back
- **Push** and **Open PR** appear when your folder has a remote

## Access: what agents may do

The **Access** control at the foot of the message box sets what your agents may do without asking. It applies to the whole team and to every direct message.

| Access | What it means |
| --- | --- |
| **Read** | Agents only read. No edits and no commands |
| **Auto** | Each CLI's own automatic mode. Routine work goes ahead, and anything risky asks you first with **Allow** and **Don't allow**. This is the default |
| **Full** | Agents ask nothing |

## Notes

**Notes**, in the channel's header, hold what the team should keep in mind there. The lead keeps them current, and you can edit them. They are written in Markdown and saved when you click away or press `⌘S` or `Ctrl+S`.

In a long chat, the lead starts afresh from the Notes, so the channel never runs out of memory of what matters.

## Skills

A skill is a set of instructions any CLI can read. Ask the lead to save how something is done, and it writes a skill; the chat shows **Saved skill** with its name. Add one to a message from the **+** menu in the message box, or with `@`.

## The message box

- **+** adds **Files**, a **Folder**, a **Goal** or **Skills**
- `@` mentions a file, a subagent, a skill or a connector
- The microphone dictates. The dropdown beside it switches between **Cohere Transcribe** and **System dictation**, or chooses a microphone
- While the team works, what you send steers the run. To have it wait for the answer instead, turn on **Queue messages while the team works** in **Settings › General**
- A waiting message shows in a bar above the box with **Send now**, **Edit** and **Remove**

## Rename, clear, remove

Open a channel's **⋯** menu in the sidebar:

- **Rename…**
- **Mark as read**
- **Clear history…** empties the channel: its team stops, and its messages and tasks are deleted, with any changes not applied yet. Its folders, team, Notes and automations stay. It cannot be undone
- **Remove…** deletes the channel and its automations
