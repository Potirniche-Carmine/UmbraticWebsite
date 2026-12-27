# Direct Messages

A direct message is a plain chat with one model, as in the model's own app, with your project's folders and tools at hand.

## Start a chat

1. Open a [project](/docs/projects)
2. Click a model under **Direct Messages** in the sidebar
3. Write and send

A model opens the chat you last had with it in that project. For another one, click **New chat** in the **Chats** panel on the right.

The chat works in the project's folders. For another folder in this chat only, click **+** in the message box and choose **Add folder…**. It shows above the message box, where you can remove it.

## Choose the models

Until you choose, **Direct Messages** lists the default model of each CLI you are signed in to.

1. Click the gear beside **Direct Messages**, or open **Settings › Direct Messages**
2. Click **Add** for another model, or the × beside one to take it off the list

Drag the models into the order you want, there or in the sidebar. The list is the same in every project, and each project has its own chats with each model.

## The header

| Control | What it does |
| --- | --- |
| The ⇄ on the model's picture | Changes the model. Once the chat has messages, another model starts a new chat |
| **Worktree** | Has the chat work in a git worktree of its own, apart from your open files. Set before the first message, in a project with a folder |
| Effort | How hard the model thinks, where the model offers a choice |
| **Fast** | The CLI's fast mode, where it has one |
| The context ring | How full the chat's memory is. Click it for **Compact** and **New chat** |
| The panel button | Shows or hides the **Chats** panel |

## Past chats

The **Chats** panel on the right lists your chats with that model in the project, newest first.

- **New chat** starts another
- A chat's **⋯** menu has **Rename…**, **Archive** and **Delete…**
- A chat with nothing new for 48 hours is archived by itself. See [Archived chats](/docs/chats#archived-chats)

In the sidebar, a yellow dot on a model means a chat needs you, and a blue one that it has answered.

## Subagents

A model in a direct message can hand parts of a job to subagents, which run on the same CLI and model unless you ask for another. When they are back, it answers you from everything they found.

## Access

The **Access** control at the foot of the message box is the same one team chats use: **Read**, **Auto** or **Full**. See [Chats and your team](/docs/chats#access-what-agents-may-do).
