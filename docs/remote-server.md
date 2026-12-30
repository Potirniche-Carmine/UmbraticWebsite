# Your own server

Run your own relay on a server you control, with your own domain and HTTPS from Caddy. No Cloudflare account is needed.

The relay is one small open-source file in the `relay` folder of [Umbratic on GitHub](https://github.com/Potirniche-Carmine/Umbratic), run by Cloudflare's open-source runtime on your server. It passes on sealed messages it cannot read, and answers only to your computer.

## Before you start

- A small Linux server, such as a VPS
- A domain name, such as `relay.example.com`, pointed at the server, with ports 80 and 443 open
- [Node](https://nodejs.org) and [Caddy](https://caddyserver.com) on the server

## Copy this computer's key

1. In Umbratic, open **Settings › Phone & remote** and turn on **Remote control**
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

To keep the relay and Caddy running after you log out and across restarts, run them as services. The `relay/deploy` folder of your download has a file for each. First stop the relay and Caddy you started above, with Ctrl+C.

1. Make a user for the relay, and move your download where the service looks for it:

```sh
sudo useradd --system --no-create-home umbratic
sudo mv ~/Umbratic /opt/umbratic
```

2. Copy the relay's service into place:

```sh
sudo cp /opt/umbratic/relay/deploy/umbratic-relay.service /etc/systemd/system/
```

3. Open `/etc/systemd/system/umbratic-relay.service` and put your key in place of `YOUR_KEY`. For several computers, separate their keys with commas. If your download is not in `/opt/umbratic`, change `WorkingDirectory` to its `relay` folder
4. Start it, now and at every restart:

```sh
sudo systemctl daemon-reload && sudo systemctl enable --now umbratic-relay
```

5. Copy the Caddy setup into place:

```sh
sudo cp /opt/umbratic/relay/deploy/Caddyfile /etc/caddy/Caddyfile
```

6. Open `/etc/caddy/Caddyfile` and put your own domain in place of `relay.example.com`. Then restart Caddy:

```sh
sudo systemctl restart caddy
```

The service keeps the relay's pairings in `/var/lib/umbratic-relay`. Back that folder up, or pair your phones again if it is lost.

## Add it to Umbratic

1. In the **Relay address** dialog, paste the relay's `https://` address into **Address**
2. Click **Use**

Umbratic keeps the address once the relay answers this computer. If it is not accepted, check that the relay was started with this computer's key.

## Pair a device

1. In **Settings › Phone & remote**, click **Pair a device**
2. On another computer, click **+** beside **Environments** in the sidebar (**Add environment**), enter the **16-word pairing phrase** (or click **Copy phrase**) and your **Relay address**, and click **Add**
3. On iPhone, open Umbratic and tap **Scan** to scan the QR code — or tap **Enter phrase** to enter the 16 words and your **Relay address**

The pairing phrase stays good for 24 hours, until a device uses it. Once your device is listed, click **Done**. To add a second computer, remove the relay, or see its limits, see [Your relay](/docs/remote-control#your-relay).
