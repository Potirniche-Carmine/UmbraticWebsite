# Your own server

Run your own relay on a server you control, with your own domain and HTTPS from Caddy. No Cloudflare account is needed.

The relay is one small open-source file in the `relay` folder of [Umbratic on GitHub](https://github.com/Potirniche-Carmine/Umbratic), run by Cloudflare's open-source runtime on your server. It passes on sealed messages it cannot read, and answers only to your computer.

## Before you start

- A small Linux server, such as a VPS
- A domain name, such as `relay.example.com`, pointed at the server, with ports 80 and 443 open
- [Node](https://nodejs.org) and [Caddy](https://caddyserver.com) on the server

## Copy this computer's key

1. In Umbratic, open **Settings › Remote** and turn on **Remote control**
2. Click **Add** beside **Your own server**. The **Relay address** dialog opens
3. Click **Copy** beside **This computer's key**

The relay calls this key `OWNER`. Leave the dialog open.

## Run the relay

On the server:

1. Download Umbratic and open its `relay` folder:

```sh
git clone https://github.com/Potirniche-Carmine/Umbratic.git
cd Umbratic/relay
```

2. Install what it needs:

```sh
npm ci
```

3. Start it, with your key in place of `YOUR-KEY`, and leave it running:

```sh
npm start -- --owner YOUR-KEY
```

It listens on `127.0.0.1:8787` only, and keeps its pairings in `relay/state`.

## Give it HTTPS

In another terminal, with your own domain in place of `relay.example.com`:

```sh
caddy reverse-proxy --from relay.example.com --to 127.0.0.1:8787
```

Caddy gets a certificate for the domain by itself. Your relay's address is `https://relay.example.com`.

### A computer at home, through a tunnel

No server to rent: run the relay on a computer that stays on, and let a tunnel give it a public HTTPS address in place of Caddy and a domain.

1. Do the steps of [Run the relay](#run-the-relay) on that computer
2. Open a tunnel to port 8787. With Tailscale installed, this prints an address ending in `ts.net`:

```sh
tailscale funnel 8787
```

3. The `https://` address the tunnel prints is your relay's address

Cloudflare Tunnel and ngrok work the same way.

## Keep it running

To keep the relay and Caddy running after you log out and after a restart, run them as services. With systemd, save this as `/etc/systemd/system/umbratic-relay.service`, with your own user, folder and key:

```ini
[Unit]
Description=Umbratic relay
After=network-online.target

[Service]
User=you
WorkingDirectory=/home/you/Umbratic/relay
ExecStart=/usr/bin/npm start -- --owner YOUR-KEY
Restart=always

[Install]
WantedBy=multi-user.target
```

Then start it:

```sh
sudo systemctl enable --now umbratic-relay
```

For Caddy, put this in `/etc/caddy/Caddyfile` and restart Caddy's own service:

```
relay.example.com {
    reverse_proxy 127.0.0.1:8787
}
```

## Add it to Umbratic

1. In the **Relay address** dialog, paste the relay's `https://` address into **Address**
2. Click **Use**

Umbratic keeps the address once the relay answers this computer. If it is not accepted, check that the relay was started with this computer's key.

## Pair your phone

1. In **Settings › Remote**, click **Pair a phone**
2. Open Umbratic on your iPhone and tap **Scan**, then point it at the code

Cannot scan it? Under **Or open this link on your iPhone**, click **Copy** and send yourself the link by AirDrop, Messages or Notes, or with Universal Clipboard. Tap it on your iPhone, or copy it there and tap **Paste a link** in the app.

The code expires after five minutes. Once your phone is listed, click **Done**. To add a second computer, remove the relay, or see its limits, see [Your relay](/docs/remote-control#your-relay).
