# Tailscale

The free and easiest way. Your other computers and iPhone reach Umbratic over your own Tailscale network from anywhere, with nothing to expose publicly and no relay to run.

[Tailscale](https://tailscale.com) is a free app that puts your own devices on a private network, called a tailnet, so they can reach each other across the world without opening ports on your router.

Leave Umbratic running on one computer, such as a mini PC at home, and pick up your team from your Mac, your PC or your iPhone.

## Before you start

- Umbratic on the computer you want to reach, and Umbratic on your other computer or iPhone
- A Tailscale account. The free plan is enough

## Set up

1. Install [Tailscale](https://tailscale.com/download) on both devices
2. Sign in to the same tailnet on both
3. On the computer you want to reach, open **Settings › Phone & remote** and turn on **Remote control**
4. Click **Use** beside **Tailscale**

The Tailscale row shows **Ready** once your devices can reach this computer, or **Connecting…** or **Offline** on the way. Umbratic listens on your computer's Tailscale address, and on no other — and only while **Remote control** is turned on. Keep Tailscale on, on both devices.

If the row says **Not running on this computer**, click **Get Tailscale**, or open Tailscale on your computer and sign in. On Windows, allow Umbratic through the firewall if Windows asks after you turn on **Remote control**.

## Pair a device

1. On the computer you want to reach, open **Settings › Phone & remote** and click **Pair a device**. A **16-word pairing phrase** appears, with a QR code for iPhone
2. On your other computer, click **+** beside **Environments** in the sidebar (**Add environment**) and type or paste the 16 words. It counts them as you go, such as **7 of 16 words**. Give the computer a **Name** if you like, or leave it empty to use its own name, and click **Add**
3. On iPhone, open Umbratic and tap **Scan** to scan the QR code — or tap **Enter phrase** to type or paste the 16 words

The phrase stays good for 24 hours, until a device uses it, so you can type it whenever you get to your other device. While Umbratic stays open, an unused phrase is replaced by a new one every 24 hours; restarting Umbratic also makes a new one. Once your device is listed, click **Done**.

The phrase carries your computer's Tailscale address and port, and Umbratic records its MagicDNS name so it recovers by itself if its Tailscale IP changes. To connect with a specific Tailscale IP or MagicDNS name instead, click **Custom address** in **Add environment**.

## Use it from another computer

The computer you paired shows under **Environments** in the sidebar, with a green dot while it is online and a red one while it is offline. Click it to switch: its projects, direct messages and Board open in this window, with full control over its CLIs, local models, folders, team and settings. Click **This Mac** (**This PC** on Windows) to come back.

Tailscale environments stay connected in the background, so switching is immediate. More in [Environments in the sidebar](/docs/remote-control#environments-in-the-sidebar).

## If a device can't reach the computer

If your tailnet uses custom access controls, they have to let your own devices reach each other, for example with this grant:

```json
{"src": ["autogroup:member"], "dst": ["autogroup:self"], "ip": ["*"]}
```

Tailscale's own ping works even without it. To check, open `http://<the computer's Tailscale IP>:<port>/api/relay` in a browser on the other device: it should show `not_found`. The port is the `tailscale` value in `remote/state.json`, in [Umbratic's data folder](/docs/data).

## Stop using Tailscale

Click **Remove** beside **Tailscale**. Every paired device is removed, and Umbratic stops listening on your Tailscale address.
