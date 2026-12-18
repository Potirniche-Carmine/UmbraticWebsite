# Remote control

Follow and steer your team from your iPhone. Your phone reaches Umbratic on your computer one of three ways, and everything between them is encrypted end to end.

Remote control is off until you turn it on. Umbratic has no account and runs no server, so nothing of yours passes through us.

## What you can do from your iPhone

- Read your channels and direct messages
- Send messages, dictate with the microphone, and start new chats
- Answer what your agents ask, such as allowing a command
- See the Board and what each task changed
- Stop a task

Settings, sign-ins, installs, files on your computer, and applying or pushing changes stay on the computer. The phone cannot reach them.

Your computer has to be on, with Umbratic open.

## Choose a way

Open **Settings › Remote** and turn on **Remote control**. Three ways are listed. Pick one. **Setup guide** there opens these pages.

| Way | Costs | What you run | Choose it when |
| --- | --- | --- | --- |
| [Tailscale](/docs/remote-tailscale) | Free | Nothing | You can install Tailscale on both devices. The easiest |
| [Cloudflare](/docs/remote-cloudflare) | Free plan | A relay on your Cloudflare account | You would rather not use Tailscale |
| [Your own server](/docs/remote-server) | Your server | A relay on your server, behind Caddy | You want everything on machines you run |

With Tailscale, Umbratic serves the connection itself. The other two are a **relay**: a small open-source program you run, which passes sealed messages between your phone and your computer and answers only to your computer.

## How it stays private

- Your iPhone and your computer agree on keys when you pair. From then on every message between them is sealed with AES-256, and only those two can open it
- A phone is let in only if it holds the key your computer took from it when you paired
- A phone may do only what is listed above. Everything else is refused by your computer
- Your phone's keys are kept in the iPhone's Keychain, behind Face ID

### What a relay sees

A relay sees the public keys of your computers and phones, each phone's name, when a device is connected, how much it sends, and the addresses devices connect from, as any web server does. It keeps none of the addresses and logs nothing.

It cannot see what you ask, what your agents answer, or your files. It holds no key that opens a message, and none that lets it speak for a device.

To someone who only found its address, a relay shows nothing: every request is answered as not found.

### With Tailscale

Umbratic listens only on your computer's Tailscale address. Other devices on your Tailscale network get nothing from it without a pairing.

## Pair a phone

Once a way is set up:

1. In **Settings › Remote**, click **Pair a phone**. A QR code appears, with the pairing link under **Or open this link on your iPhone**
2. Open Umbratic on your iPhone and tap **Scan**, then point it at the code

If you cannot scan the code, click **Copy** beside the link and send it to yourself by AirDrop, Messages or Notes, or with Universal Clipboard. Tap it on your iPhone, or copy it there and tap **Paste a link** in the app.

Once your phone is listed, click **Done**.

- A pairing expires after five minutes. One code pairs one phone
- A computer can have up to 3 phones
- Each paired phone is listed in **Settings › Remote**

## Remove a phone

- **Remove** beside a phone shuts it out at once. To use it again, pair it again
- **Remove** beside the way you use removes every phone
- Turning **Remote control** off closes every connection at once. Your phones stay paired, and come back when you turn it on again

Removing a relay in Umbratic does not delete it. See [Remove a relay](#remove-a-relay).

## Your relay

These apply to a relay on [Cloudflare](/docs/remote-cloudflare) or on [your own server](/docs/remote-server).

### A second computer

A relay can answer to several computers. Its `OWNER` takes each computer's key, separated by commas. Copy each key from **Settings › Remote** on that computer.

- On Cloudflare, deploy again with all of them, or change `OWNER` under **Workers › your relay › Settings › Variables**. A deploy sets `OWNER` to exactly what you give it:

```sh
npx wrangler deploy --var OWNER:FIRST-KEY,SECOND-KEY
```

- On your own server, start it with all of them: `npm start -- --owner FIRST-KEY,SECOND-KEY`

Each computer sees and removes only its own phones. Taking a key out of `OWNER` cuts that computer and its phones off until you put it back.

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
| At 1,600,000 | Phones wait until midnight UTC |

A phone connected all day uses about a fifth of that. A phone left untouched for two minutes is sent less, and after ten minutes it pauses until you touch it.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| **Not running on this computer** beside Tailscale | Click **Get Tailscale**, or open Tailscale on your computer and sign in |
| The iPhone cannot reach the computer over Tailscale | Turn Tailscale on, on the iPhone, in the same tailnet. On Windows, allow Umbratic through the firewall if Windows asks |
| The relay address is not accepted | In **Address**, use the `https://` address alone, with no path. Check that the relay's `OWNER` holds **This computer's key** |
| The pairing code expired | Click **Pair a phone** again |
| The phone says it is no longer paired | Pair it again |
| The phone says it is paused | Touch it. It reconnects |
| The phone waits until midnight UTC | Your relay reached its daily limit |
