import { C, Callout, Cmd, DocLink, H2, H3, P, Pre, Steps, Table, UL } from "../DocsKit";

export const INSTALL_CMD = "curl -fsSL https://blacklink.anoneurx.com/bash | sudo bash";

export const Introduction = () => (
  <>
    <P>
      Black Link lets you manage a Linux server from your browser: its terminal, firewall, users, SSH keys,
      storage, network and a full security center. You install a small agent on the server, set a username and
      password there, and sign in with the server's address.
    </P>

    <H2 id="direct">Your browser talks to your server directly</H2>
    <P>
      There is no Anoneurx server in the middle. When you sign in, your browser opens an encrypted HTTPS
      connection straight to your own server, and every action afterwards travels over that connection. Your
      password and your session never pass through Anoneurx.
    </P>
    <Pre label="How the pieces connect">{`
your browser ──HTTPS (TLS 1.3)──► blacklink-console :8443 ──► blacklink agent (local only)
                                  └──────────── both run on your server ────────────┘
`}</Pre>
    <Table
      rows={[
        ["Piece", "Where it runs", "What it does"],
        ["blacklink (agent)", "Your server", "Does the actual work: reads metrics, runs commands, manages users and the firewall. Listens only on the server itself (127.0.0.1)."],
        ["blacklink-console", "Your server", "The HTTPS front door the dashboard connects to, on port 8443. Checks your sign-in, then passes requests to the agent. Runs as its own unprivileged user."],
        ["Sign-in page", "anoneurx.com", "Where you enter the server address, username and password. It sends them only to your server."],
        ["Dashboard", "blacklink.anoneurx.com", "The web interface. It holds your session in memory and talks only to your server."],
      ]}
    />

    <H2 id="requirements">What you need</H2>
    <UL>
      <li>A Linux server with <strong>systemd</strong> (Ubuntu, Debian, Fedora, Rocky, AlmaLinux and similar) on a 64-bit Intel/AMD (x86_64) processor.</li>
      <li><C>sudo</C> or root access on that server.</li>
      <li>A <strong>public IP address</strong>, so your browser can reach it and it can get a trusted certificate.</li>
      <li>Ports <strong>8443</strong> and <strong>80</strong> open to the internet (details in <DocLink to="/blacklink/docs/installation#ports">Installation</DocLink>).</li>
    </UL>

    <H2 id="next">Where to go next</H2>
    <Steps
      items={[
        <><DocLink to="/blacklink/docs/installation">Install the agent</DocLink> with one command.</>,
        <><DocLink to="/blacklink/docs/first-connection">Create your account and sign in</DocLink> for the first time.</>,
        <><DocLink to="/blacklink/docs/dashboard">Learn the dashboard</DocLink>, then <DocLink to="/blacklink/docs/two-factor">turn on two-factor authentication</DocLink>.</>,
      ]}
    />
  </>
);

export const Installation = () => (
  <>
    <P>
      One command installs the agent and the console, verifies that they really come from Anoneurx, and starts
      them. It takes about a minute.
    </P>

    <H2 id="before">Before you start</H2>
    <UL>
      <li>A Linux server with systemd, x86_64, and <C>sudo</C> access.</li>
      <li><C>curl</C> and <C>openssl</C> installed (they are on almost every server already).</li>
      <li>A public IP address. On cloud servers (AWS, Google Cloud, Azure, DigitalOcean, Hetzner…) this is the address shown in your provider's control panel.</li>
    </UL>

    <H2 id="ports">Open the firewall ports</H2>
    <P>
      The installer opens these ports in <C>ufw</C> or <C>firewalld</C> if either is active. Your <strong>cloud
      provider's firewall</strong> (often called a security group or network firewall) is separate: open them there
      yourself.
    </P>
    <Table
      rows={[
        ["Port", "Direction", "Why"],
        ["8443/tcp", "Inbound", "Your browser connects to the console here."],
        ["80/tcp", "Inbound", "Let's Encrypt checks the server here while issuing its certificate (a few seconds every few days). Nothing else is served on it."],
        ["8080/tcp", "None", "The agent's own port. It only listens on 127.0.0.1; never open it."],
      ]}
    />

    <H2 id="install">Install</H2>
    <P>Run this on the server:</P>
    <Cmd label="Install Black Link">{INSTALL_CMD}</Cmd>
    <Callout kind="tip" title="Prefer to read the script first?">
      Download it, read it, then run it. It's a short, plain shell script.
    </Callout>
    <Cmd>{`
curl -fsSLO https://blacklink.anoneurx.com/bash
less bash
sudo sh bash
`}</Cmd>

    <H2 id="what-it-does">What the installer does</H2>
    <Steps
      items={[
        <>Finds the latest release and downloads it from <C>blacklink.anoneurx.com</C> over HTTPS.</>,
        <>Checks the release's <strong>Ed25519 signature</strong> against the Anoneurx release key, then its SHA-256 checksum. If either check fails, it stops and installs nothing.</>,
        <>Installs the agent to <C>/usr/local/bin/blacklink</C>, creates the <C>blacklink</C> system user, and starts the <C>blacklink</C> service.</>,
        <>Installs <C>blacklink-console</C>, detects the server's public IP, pairs the console with the agent using a fresh key, opens ports 8443 and 80 in the local firewall, and starts the <C>blacklink-console</C> service.</>,
        <>The console then asks Let's Encrypt for a certificate for your IP. Until it arrives (usually within a minute) it uses a temporary self-signed one.</>,
      ]}
    />
    <Callout kind="note">
      The console (direct browser access) ships with agent v0.2.0 and later. Check what you have with{" "}
      <C>blacklink --version</C>.
    </Callout>

    <H2 id="options">Installer options</H2>
    <P>Set these in front of <C>bash</C> (after <C>sudo</C>) to change how it installs:</P>
    <Table
      rows={[
        ["Variable", "Use it when"],
        [<C>BLACKLINK_PUBLIC_IP=203.0.113.5</C>, "The detected public IP is wrong (for example, the server has several addresses)."],
        [<C>ANON_VERSION=v0.2.0</C>, "You want a specific release instead of the latest."],
        [<C>BLACKLINK_ACME_CONTACT=you@example.com</C>, "You want Let's Encrypt to e-mail you if a certificate is about to expire."],
        [<C>ANON_NO_CONSOLE=1</C>, "You only want the agent, without browser access."],
      ]}
    />
    <Cmd label="Example">{`curl -fsSL https://blacklink.anoneurx.com/bash | sudo BLACKLINK_PUBLIC_IP=203.0.113.5 bash`}</Cmd>

    <H2 id="check">Check that it's running</H2>
    <Cmd>{`
systemctl status blacklink blacklink-console --no-pager
# Watch the certificate being issued:
sudo journalctl -u blacklink-console -f
`}</Cmd>
    <P>
      When the log says <C>Let's Encrypt certificate for … installed</C>, you're ready. Next:{" "}
      <DocLink to="/blacklink/docs/first-connection">create your account and sign in</DocLink>.
    </P>

    <H3>Private networks</H3>
    <P>
      If the server only has a private address (10.x, 172.16–31.x, 192.168.x), Let's Encrypt can't issue a
      certificate for it. The console then keeps a self-signed certificate, your browser shows a warning, and the
      dashboard only works from the same network. See{" "}
      <DocLink to="/blacklink/docs/troubleshooting#certificate">Troubleshooting</DocLink>.
    </P>
  </>
);

export const FirstConnection = () => (
  <>
    <P>
      After installing, create the account you'll sign in with. It belongs to this server only: each server has its
      own username and password.
    </P>

    <H2 id="account">1. Create your account on the server</H2>
    <Cmd>sudo blacklink</Cmd>
    <P>The setup asks for a username and a password:</P>
    <UL>
      <li>Username: letters, digits, <C>.</C>, <C>_</C> and <C>-</C>. It can't be <C>root</C>.</li>
      <li>Password: at least 8 characters. Use a long, unique one; it's stored only as an Argon2id hash on the server.</li>
    </UL>
    <P>It then prints your connection details and a QR code:</P>
    <Pre label="Example output">{`
Keep these credentials — you will use them to connect remotely:
    Public CIDR   203.0.113.5/32
    Username      alice
    Password      ••••••••

  Sign in to Black Link (your browser connects to this server directly):
    https://auth.anoneurx.com/blacklink?server=203.0.113.5
`}</Pre>
    <Callout kind="warn">
      The setup shows your password on screen once so you can note it. Run <C>clear</C> afterwards if others can
      see your terminal.
    </Callout>

    <H2 id="sign-in">2. Sign in</H2>
    <Steps
      items={[
        <>Open the link the setup printed, or scan the QR code with your phone. You can also go to the{" "}
          <DocLink to="https://auth.anoneurx.com/blacklink">Black Link sign-in page</DocLink> and type the address yourself.</>,
        <><strong>Server address:</strong> the Public CIDR (<C>203.0.113.5/32</C>) or just the IP. Under the field
          you'll see exactly where you're connecting, e.g. <C>https://203.0.113.5:8443</C>. Add <C>:port</C> only if you
          changed the console port.</>,
        <><strong>Username</strong> and <strong>password</strong> from step 1. Leave <strong>2FA code</strong> empty
          until you've <DocLink to="/blacklink/docs/two-factor">turned on two-factor authentication</DocLink>.</>,
        <>Select <strong>Connect Console</strong>. You land on the dashboard at <C>blacklink.anoneurx.com</C>,
          connected to your server.</>,
      ]}
    />
    <Callout kind="tip">
      Tick <strong>Remember the address and username</strong> to skip typing them next time. Your password is
      never saved.
    </Callout>

    <H2 id="session">How your session works</H2>
    <UL>
      <li>The session lives only in that browser tab's memory. Closing or reloading the tab signs you out.</li>
      <li>You're signed out after <strong>15 minutes</strong> without activity, and the server ends every session after <strong>1 hour</strong>.</li>
      <li>
        After 5 wrong passwords from one address within 15 minutes, that address is locked out for 15 minutes. After 20 wrong
        passwords for one username from anywhere, that username is locked for 15 minutes.
      </li>
      <li>To manage another server, use <strong>Switch</strong> in the sidebar and sign in to it.</li>
    </UL>
    <P>
      Can't connect? See <DocLink to="/blacklink/docs/troubleshooting">Troubleshooting</DocLink>. Otherwise, take
      the <DocLink to="/blacklink/docs/dashboard">dashboard tour</DocLink>.
    </P>
  </>
);
