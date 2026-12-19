# Tailscale

The free and easiest way. Your other computers and iPhone reach Umbratic over your own Tailscale network from anywhere, with nothing to expose publicly and no relay to run.

[Tailscale](https://tailscale.com) is a free app that puts your own devices on a private network, called a tailnet, so they can reach each other across the world without opening ports on your router.

## Before you start

- Umbratic on the computer you want to reach, and Umbratic on your other computer or iPhone
- A Tailscale account. The free plan is enough

## Set up

1. Install [Tailscale](https://tailscale.com/download) on both devices
2. Sign in to the same tailnet on both
3. On the computer you want to reach, open **Settings › Remote** and turn on **Remote control**
4. Click **Use** beside **Tailscale**

The Tailscale row shows **Ready** once your devices can reach this computer, or **Connecting…** or **Offline** on the way. Umbratic listens on your computer's Tailscale address, and on no other — and only while **Remote control** is turned on. Keep Tailscale on, on both devices.

If the row says **Not running on this computer**, click **Get Tailscale**, or open Tailscale on your computer and sign in. On Windows, allow Umbratic through the firewall if Windows asks after you turn on **Remote control**.

## Stop using Tailscale

Click **Remove** beside **Tailscale**. Every paired device is removed, and Umbratic stops listening on your Tailscale address.

## Pair a device

1. On the host computer, open **Settings › Remote** and click **Pair a device**
2. On another computer, click **+** beside **Environments** in the sidebar (**Add environment**), enter the **16-word pairing phrase** (or click **Copy phrase**), and click **Add**
3. On iPhone, open Umbratic and tap **Scan** to scan the QR code — or tap **Enter phrase** to type or paste the 16 words

The 16-word phrase carries your computer's Tailscale address and port automatically, and Umbratic records its MagicDNS name so it recovers automatically if its Tailscale IP ever changes. If you prefer to connect using a specific Tailscale IP or MagicDNS hostname, click **Custom address** in **Add environment**.

The pairing expires after five minutes. Once your device is listed, click **Done**. Paired Tailscale environments stay connected in the background for instant switching. More in [Pair a device](/docs/remote-control#pair-a-device).
