# Tailscale

The free and easiest way. Your iPhone reaches your computer over your own Tailscale network, and Umbratic serves the connection itself, so there is nothing to run.

[Tailscale](https://tailscale.com) is a free app that puts your own devices on a private network, called a tailnet, so they can reach each other from anywhere.

## Before you start

- Umbratic on your computer, and the Umbratic app on your iPhone
- A Tailscale account. The free plan is enough

## Set up

1. Install [Tailscale](https://tailscale.com/download) on your computer and on your iPhone
2. Sign in to the same tailnet on both
3. In Umbratic on your computer, open **Settings › Remote** and turn on **Remote control**
4. Click **Use** beside **Tailscale**

The Tailscale row shows **Ready** once your phone can reach this computer, or **Connecting…** or **Offline** on the way. Umbratic listens on your computer's Tailscale address, and on no other. Keep Tailscale on, on both devices.

If the row says **Not running on this computer**, click **Get Tailscale**, or open Tailscale on your computer and sign in. On Windows, allow Umbratic through the firewall if Windows asks.

## Stop using Tailscale

Click **Remove** beside **Tailscale**. Every paired phone is removed, and Umbratic stops listening on your Tailscale address.

## Pair your phone

1. In **Settings › Remote**, click **Pair a phone**
2. Open Umbratic on your iPhone and tap **Scan**, then point it at the code

Cannot scan it? Under **Or open this link on your iPhone**, click **Copy** and send yourself the link by AirDrop, Messages or Notes, or with Universal Clipboard. Tap it on your iPhone, or copy it there and tap **Paste a link** in the app.

The code expires after five minutes. Once your phone is listed, click **Done**. Your phone appears in **Settings › Remote** once it is paired. More in [Pair a phone](/docs/remote-control#pair-a-phone).
