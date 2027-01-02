# Chats and your team

A chat is where you write to a lead, and its team does the work in your project's folder.

## Start a chat

1. Open a [project](/docs/projects)
2. Click **+** beside **Chats**, or press `⌘N` on a Mac or `Ctrl+N` on Windows and Linux
3. Write what you want and send it

- The chat names itself after what you ask
- It works in the project's folders. For another folder in this chat only, click **+** in the message box and choose **Add folder…**. It shows above the message box, where you can remove it
- It starts with the team of the newest chat in the project
- Start a new chat for each new piece of work

## The team

Every chat has a team, listed in the **Members** panel on the right.

| Member | What it does |
| --- | --- |
| **Lead** | Reads everything you write, shows its work live as it goes, and answers while it works. Builds small and medium jobs itself; on big jobs, designs and sets the standard, then has workers build the rest (change under **Big jobs** in **Settings › Team**) |
| **Workers** | Do the tasks, in parallel. One to eight of them |
| **Reviewer** | Checks each finished task without knowing who wrote it, and passes it or sends it back |

Your first team is one lead, one worker and a reviewer. Until you choose, the lead runs on the default model of the first CLI you are signed in to, in the order Claude Code, Codex, Antigravity, Grok Build, and the others run on the same model as the lead.

- Click the ⇄ on a member's picture to choose its model, from any CLI you have connected
- Put the reviewer on a different CLI than the workers, and one AI's work is checked by another
- **Add a worker** and **Remove a worker** change how many work at once
- **Remove the reviewer** turns reviews off, and **Add a reviewer** turns them on again. Turning the reviewer off or changing its model while it checks a task stops that check at once
- Each chat keeps its own team

Press `⌘⇧T` on a Mac or `Ctrl+Shift+T` on Windows and Linux to show or hide the panel.

## Usage limits

When a CLI reaches its usage limit, the work pauses, and the chat says until when. It never moves to another CLI by itself.

- **Continue when the limit resets** is ticked to begin with, so the work goes on by itself
- Untick it, and the chat waits for you to press **Continue**
- To go on sooner, pick another model for that member

## Tasks

The lead's own work shows live under your message—the files it reads, commands it runs, and notes along the way—and folds into one line, such as **Worked for 2m 14s**, once it answers. Click it to see the steps again.

When the lead starts a task, it appears as a row under the lead's message, with the worker, its model, and where the task stands: **Working**, **Waiting**, **Done**, **Failed** or **Stopped**.

- Click a task to open its thread, follow the worker, or reply to it. You never have to
- The thread shows the reviewer's verdict: **Passed** or **Sent back**
- **Stop** in a thread stops that task. `⌘.` on a Mac or `Ctrl+.` on Windows and Linux stops the whole team
- A yellow dot on a chat in the sidebar means something there waits on you

When the last task is back, the lead answers what you asked, from everything its workers found.

## Changes land by themselves

Workers that write work in their own git worktrees, so they never trip over each other or your open files. Once the reviewer passes a task, its changes are applied to your folder's branch as one commit, with a line like:

```
Changed 4 files · +120 −8 · View · Undo · Push · Open PR
```

- **View** shows what changed
- **Undo** takes the commit back
- **Push** and **Open PR** appear when your folder has a remote

When git cannot apply a worker's changes, for example because of unsaved edits in the same file, the task says **Waiting on lead** while the lead clears the way and applies them itself. It asks you only about edits that are yours.

## Access: what agents may do

The **Access** control at the foot of the message box sets what your agents may do without asking. It applies to the whole team and to every direct message.

| Access | What it means |
| --- | --- |
| **Read** | Agents only read. No edits and no commands |
| **Auto** | Each CLI's own automatic mode. Routine work goes ahead, and anything risky asks you first with **Don't allow**, **Always allow** and **Allow**. Codex has its own reviewer decide instead of asking you. This is the default |
| **Full** | Agents ask nothing |

When an agent asks to use a tool, run a command or open or use an app, **Always allow** remembers your answer. An app is remembered everywhere; an exact command, a file or a tool is remembered only in that project. Review or remove saved approvals in **Settings › Approvals**.

## Notes

What every agent should keep in mind goes in the project's **Notes**, at the top of the sidebar. See [Notes](/docs/projects#notes).

## Skills

A skill is a set of instructions any CLI can read. Ask the lead to save how something is done, and it writes a skill; the chat shows **Saved skill** with its name. Add one to a message from the **+** menu in the message box, or with `@`.

## The message box

- **+** adds **Files**, a folder with **Add folder…**, a **Goal** or **Skills**
- `@` asks what you are looking for: **Files**, **Folders** or **Skills**, and subagents or connectors when there are any. Pick one and type to search it, or type right after `@` to search everything. `Esc` goes back
- The microphone dictates. The dropdown beside it switches between **Cohere Transcribe** and **System dictation**, or chooses a microphone
- While the team works, what you send steers the run. To have it wait for the answer instead, turn on **Queue messages while the team works** in **Settings › Chats**
- When an agent has finished, your likely next message waits in gray in the empty box. Press `Enter` to send it, `Tab` to change it first, or just type your own. Turn this off with **Suggest replies** in **Settings › Chats**
- A waiting message shows in a bar above the box with **Send now**, **Edit** and **Remove**

## Rename, archive, delete

Open a chat's **⋯** menu in the sidebar:

- **Rename…**
- **Mark as read**
- **Archive** puts it under **Archived**, near the top of the sidebar
- **Delete…** deletes its messages and its automations. Nothing in its folder is touched

## Archived chats

A chat with nothing new for 48 hours is archived by itself. One that is working, waiting for you, unread, holds a draft or has an automation is not.

- Click **Archived** in the sidebar to see those of every project, direct chats included
- To archive all chats of a project at once, right-click **Archived** in the sidebar, or click **⋯** beside it, and choose **Archive all chats…**. Chats that are working, waiting for you, or have an automation stay
- Click one to read it. Writing in it, or **Unarchive**, brings it back
- An archived chat is deleted after 30 days. One with work that has not landed, or with an automation, is kept
- Choose 24, 48 or 72 hours, or **Never**, under **Archive chats after** in **Settings › Chats**. We recommend leaving it on: it keeps your lists clear and saves storage
