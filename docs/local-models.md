# Local models

Run a model on your own computer. Nothing you write to it leaves the computer, and it costs nothing to use.

## What you need

- A Mac with Apple silicon and macOS 26.4 or later, or a PC with Windows
- At least 24 GB of memory. On Windows, a graphics card's memory counts together with the computer's
- OpenCode, which runs the model as an agent

## Download a model

1. Open **Settings › Local models**
2. Click **Download** beside a model, and confirm

| Model | Memory it needs |
| --- | --- |
| **Qwen4 35B A3B** | About 24 GB |
| **Qwen4 35B A3B Uncensored** | About 24 GB |
| **Qwen3.6 27B** | About 36 GB |
| **Muse Glimmer 1.5 30B** | About 36 GB, on a Mac |

On Windows PCs with a supported NVIDIA or AMD graphics card, **Strata** offers **Qwen4 35B A3B** in three packs: **Compact** (12 GB), **Balanced** (22 GB), and **Ultra** (30 GB). Each pack is marked **Recommended** for its card size and starts, more slowly, on a 6 GB card.

Each model carries a mark for your computer:

- **Recommended**: it runs well here
- **Not recommended**: it may run slowly, or not load at all
- **Too large**: it needs more memory than this computer has, and cannot be downloaded

**Import…** adds a model file of your own in GGUF format (available with **Splash** and **llama.cpp**).

## Use it

Pick the model for a team member or a direct message, like any other model. It loads at the first message, and its name shows with a green dot while it is in memory.

- A model stays loaded for 15 minutes after its last use, then makes room. It loads again at the next message
- **Unload** frees the memory at once
- One model is in memory at a time
- Worker and subagent headers show live **tok/s** generation speed while running

## Model settings

Click a model's settings for:

| Setting | Default | What it does |
| --- | --- | --- |
| **Context length** | 128K when it fits cleanly, else 64K | How much the model can keep in mind. More needs more memory |
| **KV cache** | 8-bit | How finely that memory is stored. Fewer bits need less memory |
| **Allow subagents** | On | Lets the model hand work to subagents in direct messages |

The dialog shows how much memory the model needs as you change them. Changes apply the next time the model starts.

## The engine

Models run on **Splash** on a Mac, **Strata** on Windows PCs with a supported NVIDIA or AMD graphics card, and **llama.cpp** on other Windows PCs and Windows on Arm. The engine row shows the version with **Check for updates** and one-click updates.

## Internet access

On a Mac, agents on a local model reach only their model and Umbratic's own tools. To let them use the internet, turn on **Internet access** in **Settings › Local models**. It starts off.
