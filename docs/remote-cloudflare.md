# Cloudflare

Run your own relay on your Cloudflare account's free plan. Your other computers and iPhone reach your computer through it from anywhere, without Tailscale.

The relay is one small open-source file in the `relay` folder of [Umbratic on GitHub](https://github.com/Potirniche-Carmine/Umbratic). It passes on sealed messages it cannot read, and answers only to your computer. It keeps itself inside the free plan, which refuses use past its limits and never bills you.

## Before you start

- A [Cloudflare](https://dash.cloudflare.com/sign-up) account. The free plan is enough
- [Node](https://nodejs.org) on your computer, to deploy from a terminal

## Copy this computer's key

1. In Umbratic, open **Settings › Phone & remote** and turn on **Remote control**
2. Click **Add** beside **Cloudflare**. The **Relay address** dialog opens
3. Click **Copy** beside **This computer's key**

The relay calls this key `OWNER`. Leave the dialog open.

## Deploy the relay

1. Download [Umbratic from GitHub](https://github.com/Potirniche-Carmine/Umbratic) and open a terminal in its `relay` folder:

```sh
git clone https://github.com/Potirniche-Carmine/Umbratic.git
cd Umbratic/relay
```

2. Install what it needs:

```sh
npm ci
```

3. Sign in to Cloudflare, and approve it in your browser:

```sh
npx wrangler login
```

4. Deploy, with your key in place of `YOUR-KEY`:

```sh
npx wrangler deploy --var OWNER:YOUR-KEY
```

5. It prints an address ending in `workers.dev`, such as `https://umbratic-relay.you.workers.dev`. That is your relay's address

### Or deploy from your browser

[Deploy to Cloudflare](https://deploy.workers.cloudflare.com/?url=https://github.com/Potirniche-Carmine/Umbratic/tree/main/relay) copies the relay to your account with no terminal. Paste your key as `OWNER` where it asks, or afterwards under **Workers › your relay › Settings › Variables**.

## Add it to Umbratic

1. In the **Relay address** dialog, paste the relay's `https://` address into **Address**
2. Click **Use**

Umbratic keeps the address once the relay answers this computer. If it is not accepted, check that `OWNER` holds this computer's key.

## Pair a device

1. In **Settings › Phone & remote**, click **Pair a device**
2. On another computer, click **+** beside **Environments** in the sidebar (**Add environment**), enter the **16-word pairing phrase** (or click **Copy phrase**) and your **Relay address**, and click **Add**
3. On iPhone, open Umbratic and tap **Scan** to scan the QR code — or tap **Enter phrase** to enter the 16 words and your **Relay address**

The pairing phrase stays good for 24 hours, until a device uses it. Once your device is listed, click **Done**. To add a second computer, remove the relay, or see its limits, see [Your relay](/docs/remote-control#your-relay).
