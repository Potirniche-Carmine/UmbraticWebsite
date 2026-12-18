# Run your own relay

A relay lets your iPhone reach your computer without Tailscale. Here are three places to run one, easiest first.

You only need this if you are not using Tailscale. With Tailscale there is nothing to run: see [Remote control](/docs/remote-control).

The relay is one small open-source program in the `relay` folder of [Umbratic on GitHub](https://github.com/Potirniche-Carmine/Umbratic). It passes on encrypted messages it cannot read, and answers only to your computer.

## Before you start

Each way below needs **this computer's key**:

1. In Umbratic, open **Settings › Remote** and turn on **Remote control**
2. Click **Add** beside **Relay address**
3. Click **Copy**

Leave that dialog open. When your relay has an address, paste it there and click **Use**.

## 1. Cloudflare

The easiest. Cloudflare's free plan is enough, and the relay keeps itself inside it.

1. Make a [Cloudflare](https://dash.cloudflare.com/sign-up) account and install [Node](https://nodejs.org)
2. Download [Umbratic from GitHub](https://github.com/Potirniche-Carmine/Umbratic) and open a terminal in its `relay` folder
3. Run `npm ci`
4. Run `npx wrangler login` and approve it in your browser
5. Run the deploy, with your key in place of `YOUR-KEY`:

```
npx wrangler deploy --var OWNER:YOUR-KEY
```

6. It prints an address ending in `workers.dev`. That is your relay's address

## 2. Your own server

Any small Linux server with a domain name pointed at it.

1. Install [Node](https://nodejs.org) and [Caddy](https://caddyserver.com) on the server
2. Download [Umbratic from GitHub](https://github.com/Potirniche-Carmine/Umbratic) and open a terminal in its `relay` folder
3. Run `npm ci`
4. Start the relay, with your key in place of `YOUR-KEY`, and leave it running:

```
npm start -- --owner YOUR-KEY
```

5. In another terminal, give it HTTPS, with your own domain in place of `relay.example.com`:

```
caddy reverse-proxy --from relay.example.com --to 127.0.0.1:8787
```

6. Your relay's address is `https://relay.example.com`

To keep both running after you log out, run them as services, for example with systemd.

## 3. A computer at home, through a tunnel

No server to rent: the relay runs on a computer that stays on, and a tunnel gives it a public address.

1. Install [Node](https://nodejs.org) on that computer
2. Download [Umbratic from GitHub](https://github.com/Potirniche-Carmine/Umbratic) and open a terminal in its `relay` folder
3. Run `npm ci`
4. Start the relay, with your key in place of `YOUR-KEY`, and leave it running:

```
npm start -- --owner YOUR-KEY
```

5. Open a tunnel to port 8787. With Tailscale installed, this prints an address ending in `ts.net`:

```
tailscale funnel 8787
```

6. The `https://` address the tunnel prints is your relay's address

Cloudflare Tunnel and ngrok work the same way.

## Check that a relay is yours

Your relay's row in **Settings › Remote** shows a **Code** of twelve digits. Open the relay's address followed by `/` and that code in a browser:

```
https://your-relay-address/0000-0000-0000
```

A page with the same code means the relay answers to this computer.

## What a stranger sees

Nothing. To anyone who has only the relay's address, every request is answered as not found, unless it is signed by your computer or belongs to a pairing the relay itself made.

## Limits

The relay counts the messages your devices send it each day, and slows your computer's updates before a day's use could pass Cloudflare's free plan.

| Each day | What happens |
| --- | --- |
| Up to 800,000 messages | Your computer sends updates up to four times a second |
| Up to 1,400,000 | Once a second |
| Up to 1,600,000 | Every five seconds |
| 1,600,000 | Your phone waits until midnight UTC |

A phone connected all day uses about a fifth of that. A phone left open and untouched for two minutes is sent less, and after ten minutes it waits for a touch.

## More than one computer

A relay can answer to several computers. Give it each computer's key, separated by commas:

```
npx wrangler deploy --var OWNER:FIRST-KEY,SECOND-KEY
```

Each computer sees only its own phones.

## Remove a relay

- On Cloudflare, delete the Worker: **Workers › your relay › Settings › Delete**
- On your own server, stop it and delete the `relay/state` folder

**Remove** in **Settings › Remote** only makes Umbratic forget the relay. It does not delete it.
