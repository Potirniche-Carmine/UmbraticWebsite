# Remote control

Follow and steer your team from your iPhone. Your phone reaches Umbratic on your computer over your own Tailscale network, or through a relay you run yourself.

Remote control is off until you turn it on. Umbratic has no account and runs no server: nothing of yours passes through us. Everything between your iPhone and your computer is encrypted end to end, so neither Tailscale nor a relay can read it.

## What you can do from your iPhone

- Read your channels and direct messages
- Send messages and start new chats
- Answer what your agents ask, such as allowing a command
- See the Board and what each task changed
- Stop a task

Settings, sign-ins, installs, files on your computer, and applying or pushing changes stay on the computer. The phone cannot reach them.

Your computer has to be on, with Umbratic open.

## Set up with Tailscale

Tailscale is the simple way. It is a free app that puts your own devices on a private network, so your iPhone can reach your computer from anywhere.

1. Install [Tailscale](https://tailscale.com/download) on your computer and on your iPhone
2. Sign in to the same Tailscale account on both
3. In Umbratic on your computer, open **Settings › Remote** and turn on **Remote control**
4. Click **Use** beside **Tailscale**
5. Click **Pair a phone**
6. Open Umbratic on your iPhone and scan the code

Your iPhone now reaches your computer directly. Keep Tailscale on, on both.

If Umbratic says **Not running on this computer**, open Tailscale on your computer and sign in. On Windows, allow Umbratic through the firewall if Windows asks.

## Set up with your own relay

If you would rather not use Tailscale, run the small open-source relay yourself. It passes on encrypted messages it cannot read, and it answers to your computer alone.

1. In **Settings › Remote**, turn on **Remote control**
2. Click **Add** beside **Relay address**
3. Click **Copy** to copy this computer's key. The relay needs it
4. Set the relay up: see [Run your own relay](/docs/relay)
5. Paste the relay's address into the same dialog and click **Use**
6. Click **Pair a phone**, then open Umbratic on your iPhone and scan the code

## Pair, remove, and turn off

- **Pair a phone** shows a code for five minutes. One code pairs one phone
- A computer can have up to 3 phones
- **Remove** beside a phone shuts it out at once. To use it again, pair it again
- **Remove** beside Tailscale or the relay removes every phone
- Turning **Remote control** off closes every connection at once. Your phones stay paired and return when you turn it on again

## How it stays private

- Your iPhone and your computer agree on keys when you scan the code. From then on every message between them is sealed with AES-256, and only those two can open it
- A phone is let in only if it holds the key your computer took from it when you paired
- Your phone's keys are kept in the iPhone's Keychain, behind Face ID
- With Tailscale, Umbratic listens only on your computer's Tailscale address. Other devices on your Tailscale network get nothing from it without a pairing
- A relay sees which devices connect and how much they send, and nothing of what they say

More in [Data and privacy](/docs/data).
