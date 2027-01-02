# Remote control

Use Umbratic on your computer from another computer or your iPhone. Leave it running on one computer, such as a mini PC at home, and pick up your team from anywhere. Your devices reach it over your own Tailscale network or through a relay you run, and everything between them is encrypted end to end.

Remote control is off until you turn it on. Umbratic has no account and runs no server, so nothing of yours passes through us.

## What you can do remotely

- Read your projects, their chats and direct messages
- Send messages, dictate with the microphone, and start new chats
- Answer what your agents ask, such as allowing a command. On iPhone you can choose **Allow** or **Don't allow** only, not **Always allow**
- See the Board and what each task changed
- Run, pause, resume, edit or delete an automation from the Board
- Open a project's artifacts
- Stop a task

From **another computer** under **Environments**, you also have full control over that computer's coding agents, local models, projects, chats, folders, team, and git changes (while pairing and microphone controls stay local). From **iPhone**, settings, sign-ins, installs, files, and applying or pushing changes stay on the computer.

Your computer has to be on, with Umbratic open.

## Choose a way

Open **Settings › Phone & remote** and turn on **Remote control**. Three ways are listed. Pick one. **Setup guide** there opens these pages.

| Way | Costs | What you run | Choose it when |
| --- | --- | --- | --- |
| [Tailscale](/docs/remote-tailscale) | Free | Nothing | You want the easiest, direct connection from anywhere with no public ports |
| [Cloudflare](/docs/remote-cloudflare) | Free plan | A relay on your Cloudflare account | You want a relay on Cloudflare instead of Tailscale |
| [Your own server](/docs/remote-server) | Your server | A relay on your server, behind Caddy | You want everything on machines you run |

With Tailscale, Umbratic serves the connection itself over your private tailnet. The other two are a **relay**: a small open-source program you run, which passes sealed messages between your devices and answers only to your computer.

## How it stays private

- Your devices agree on keys when you pair, with the Noise protocol. From then on every message between them is sealed with AES-256, and only those two can open it
- A device is let in only if it holds the key your computer took from it when you paired
- A remote device may do only what is listed above. Everything else is refused by your computer
- On iPhone, keys are kept in the Keychain behind Face ID; on another computer, they stay in Umbratic's own data folder

### What a relay sees

A relay sees the public keys of your computers and paired devices, each device's name, when a device is connected, how much it sends, and the addresses devices connect from, as any web server does. It keeps none of the addresses and logs nothing.

It cannot see what you ask, what your agents answer, or your files. It holds no key that opens a message, and none that lets it speak for a device.

To someone who only found its address, a relay shows nothing: every request is answered as not found.

### With Tailscale

Umbratic listens only on your computer's Tailscale address, and only while **Remote control** is on. Other devices on your Tailscale network get nothing from it without a pairing.

## Pair a device

Once a way is set up:

1. In **Settings › Phone & remote**, click **Pair a device**. A QR code and a **16-word pairing phrase** of common everyday words appear
2. On another computer, click **+** beside **Environments** in the sidebar (**Add environment**) and type or paste the 16 words (click **Copy phrase** to copy them). It counts them as you go, such as **7 of 16 words**. Give the computer a **Name** if you like, and click **Add**
3. On iPhone, open Umbratic and tap **Scan** to scan the QR code — or tap **Enter phrase** to type or paste the 16 words

When using **Cloudflare** or **Your own server**, **Pair a device** also shows your **Relay address**; enter it beside the phrase when pairing. Over Tailscale, the 16-word phrase already carries your computer's Tailscale address, and **Add environment** also offers **Custom address** if you want to connect with a specific Tailscale IP or MagicDNS name.

Once your device is listed, click **Done**.

- A pairing phrase stays good for 24 hours, until a device uses it. While Umbratic stays open, an unused phrase is replaced every 24 hours; restarting Umbratic also makes a new one. One phrase or QR pairs one device
- A computer can have up to 16 paired devices over Tailscale, or up to 3 through a Cloudflare relay
- Each paired device is listed in **Settings › Phone & remote**

## Environments in the sidebar

On your computer, paired computers appear under **Environments** pinned at the bottom of the sidebar beside **This Mac** (**This PC** on Windows). Click one to open its projects, direct messages and Board in this window.

- An environment connects when you click it, or choose **Connect** in its menu, and stays connected, so switching back is immediate, with a short fade
- While an agent writes, only the new words are sent over the link, and only for the chat you have open (both computers need 0.5.5)
- Every connected environment sends system notifications even while you are looking at another computer, naming which environment it came from; click or tap a notification to switch straight to that environment and open its chat or task (on iPhone, every paired computer stays connected for notifications while the app is open and briefly after leaving it)
- **Disconnect** in its menu stops it until you open it again
- A green dot means the computer is online; a red dot means it is offline
- Right-click an environment, or click its **⋯**, to **Rename…**, **Connect** or **Disconnect**, or **Remove…** it

A Linux server needs no pairing: add it with **SSH**. See [Servers over SSH](/docs/remote-ssh).

## Remove a device

- **Remove** beside a device shuts it out at once. To use it again, pair it again
- **Remove** beside the way you use removes every paired device
- Turning **Remote control** off closes every connection at once. Your devices stay paired, and come back when you turn it on again

Removing a relay in Umbratic does not delete it. See [Remove a relay](#remove-a-relay).

## Your relay

These apply to a relay on [Cloudflare](/docs/remote-cloudflare) or on [your own server](/docs/remote-server).

### A second computer

A relay can answer to several computers. Its `OWNER` takes each computer's key, separated by commas. Copy each key from **Settings › Phone & remote** on that computer.

- On Cloudflare, deploy again with all of them, or change `OWNER` under **Workers › your relay › Settings › Variables**. A deploy sets `OWNER` to exactly what you give it:

```sh
npx wrangler deploy --var OWNER:FIRST-KEY,SECOND-KEY
```

- On your own server, start it with all of them: `npm start -- --owner FIRST-KEY,SECOND-KEY`

Each computer sees and removes only its own paired devices. Taking a key out of `OWNER` cuts that computer and its devices off until you put it back.

### Remove a relay

- On Cloudflare, delete the Worker: **Workers › your relay › Settings › Delete**
- On your own server, stop it and delete its pairings: the `relay/state` folder, or `/var/lib/umbratic-relay` when it runs as a service

Either deletes every pairing with it.

### Limits

A relay counts what your devices send it each UTC day, and slows your computer's updates so a day's use stays inside Cloudflare's free plan.

| Messages that day | Your computer sends updates |
| --- | --- |
| Up to 800,000 | Up to four times a second |
| Up to 1,400,000 | Once a second |
| Up to 1,600,000 | Every five seconds |
| At 1,600,000 | Remote devices wait until midnight UTC |

A device connected all day uses about a fifth of that. A device left untouched for two minutes is sent less, and after ten minutes it pauses until you touch or click it.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| **Not running on this computer** beside Tailscale | Click **Get Tailscale**, or open Tailscale on your computer and sign in |
| Another computer or iPhone cannot reach the computer over Tailscale | Turn Tailscale on, on both devices, in the same tailnet. On Windows, allow Umbratic through the firewall if Windows asks after turning on **Remote control**. If your tailnet uses custom access controls, see [If a device can't reach the computer](/docs/remote-tailscale#if-a-device-can-t-reach-the-computer) |
| The relay address is not accepted | In **Address**, use the `https://` address alone, with no path. Check that the relay's `OWNER` holds **This computer's key** |
| The pairing phrase says it does not check out | Check the spelling and order of the 16 words, or click **Copy phrase** |
| The pairing expired | Click **Pair a device** again |
| The device says it is no longer paired | Pair it again |
| The device says it is paused | Click or tap it. It reconnects |
| The device waits until midnight UTC | Your relay reached its daily limit |
