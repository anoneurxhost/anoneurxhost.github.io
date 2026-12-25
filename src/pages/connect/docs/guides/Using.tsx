import { C, Callout, Cmd, DocLink, H2, P, Steps, Table, UL } from "../DocsKit";

export const DashboardGuide = () => (
  <>
    <P>
      The dashboard at <C>blacklink.anoneurx.com</C> shows one server at a time: the one you signed in to. Its name
      and <C>username@address:port</C> are in the top bar. The sidebar groups every tool.
    </P>
    <Callout kind="note">
      Every change you make here happens on the real server, immediately. If a change fails, the dashboard says
      so; it never shows sample data in place of your server's.
    </Callout>

    <H2 id="overview">Overview</H2>
    <Table
      rows={[
        ["Page", "What you can do"],
        ["Dashboard", "Live CPU, memory, disk, network, load and service health, updated every couple of seconds, plus recent activity. Reboot or shut down the server from here."],
        ["Discover", "Scan an address range (for example 10.0.0.0/24) from the server to find other machines and their open ports. To manage one, install Black Link on it and select Connect."],
      ]}
    />

    <H2 id="server">Server</H2>
    <Table
      rows={[
        ["Page", "What you can do"],
        ["Network", "Public IP, throughput, interfaces with their addresses and traffic, and the routing table."],
        ["Storage", "Mounted and configured volumes with usage. Mount or unmount volumes listed in /etc/fstab."],
        ["Users", "System accounts with their role, shell and sudo rights. Add or remove users."],
        ["Firewall", "Allow or deny rules by port, protocol and source. Rules apply immediately. Black Link refuses rules that would lock everyone out of SSH (port 22) or the agent."],
        ["Terminal", "Run commands on the server and see their output. Each command runs on its own, so interactive programs (vim, top, a password prompt) don't work here; use SSH for those."],
      ]}
    />

    <H2 id="security">Security</H2>
    <Table
      rows={[
        ["Page", "What you can do"],
        ["Security Overview", "A score and a checklist of the server's security posture, with links to fix each item."],
        ["SSH Hardening", "Read and change OpenSSH settings such as password login and root login."],
        ["Brute Force Protection", "Failed logins over the last 24 hours by source address, and what's currently blocked."],
        ["IP Control", "Block addresses or whole ranges (CIDRs) at the firewall."],
        ["Ports", "Every listening port, the program behind it, and whether it's exposed to the internet."],
        ["Vulnerability Scan", "Check installed packages and configuration for known problems, on demand."],
        ["File Integrity", "Record a baseline of critical system files, then detect any change to them."],
        ["Audit Events", "Everything security-relevant the agent did or saw, including sign-ins."],
      ]}
    />

    <H2 id="access">Access & data</H2>
    <Table
      rows={[
        ["Page", "What you can do"],
        ["Secrets Vault", "Store passwords and keys encrypted on the server (ChaCha20-Poly1305)."],
        ["TLS Certificates", "The server's certificate: validity, expiry and fingerprint."],
        ["Backups", "Create, restore and delete snapshots of the agent's configuration and state. They stay on the server, readable only by the agent."],
        ["Updates", "Pending package updates, and the agent's own integrity fingerprint."],
        ["Recovery Codes", "Single-use backup codes for two-factor sign-in."],
        ["Two-Factor Auth", "Turn on authenticator-app codes for signing in. See the two-factor guide."],
      ]}
    />

    <H2 id="automation">Automation</H2>
    <Table
      rows={[
        ["Page", "What you can do"],
        ["SSH Keys", "Import, generate and revoke SSH keys. A generated private key is shown once; save it then."],
        ["Webhooks", "Send server events (server down, high CPU, disk filling, failed logins, finished backups) to your own URL, and test delivery."],
        ["Settings", "Preferences such as automatic security updates and SSH password authentication."],
      ]}
    />

    <H2 id="switching">Switching servers and signing out</H2>
    <UL>
      <li><strong>Switch</strong> (sidebar) takes you to the sign-in page to connect to another server.</li>
      <li><strong>Disconnect</strong> or <strong>Sign out</strong> (your name, top right) ends the session.</li>
      <li>Reloading the page also signs you out: the session is never stored on your device.</li>
    </UL>
  </>
);

export const TwoFactor = () => (
  <>
    <P>
      With two-factor authentication, signing in needs your password <em>and</em> a 6-digit code from an
      authenticator app (Google Authenticator, 1Password, Aegis, Authy and others). Someone who learns your password
      still can't get in.
    </P>

    <H2 id="enable">Turn it on</H2>
    <Steps
      items={[
        <>Sign in and open <strong>Two-Factor Auth</strong> in the sidebar (under Access & Data).</>,
        <>Start setup. Scan the QR code with your authenticator app, or type the secret shown under it.</>,
        <>Enter the 6-digit code the app shows to confirm. Two-factor is now on.</>,
        <>Open <strong>Recovery Codes</strong> and generate a set. Store them somewhere safe and offline, such as a
          password manager or on paper. Each one works once.</>,
      ]}
    />

    <H2 id="sign-in">Signing in with a code</H2>
    <P>
      On the sign-in page, fill in the <strong>2FA code</strong> field with the current 6-digit code, or with a
      recovery code if you don't have your phone. Without a valid code the sign-in is refused, even with the right
      password.
    </P>
    <Callout kind="note">
      Two-factor counts as on once <em>either</em> an authenticator is set up <em>or</em> recovery codes exist. If you
      only generate recovery codes, you'll need one of them every time you sign in.
    </Callout>

    <H2 id="recovery">Recovery codes</H2>
    <UL>
      <li>Each code works once. The Recovery Codes page shows how many are left.</li>
      <li>Generating a new set cancels all old codes.</li>
      <li><strong>Verify a Recovery Code</strong> checks a code, and uses it up if it's valid: only test one you can spare.</li>
    </UL>

    <H2 id="lost">Lost your phone and your recovery codes?</H2>
    <P>
      Only someone with root access to the server can turn two-factor off. Log in over SSH and remove the
      two-factor files:
    </P>
    <Cmd>{`
sudo rm -f /etc/anoneurx/blacklink/totp.json /etc/anoneurx/blacklink/recovery.json
`}</Cmd>
    <P>Then sign in with your password alone and set two-factor up again.</P>
  </>
);

export const Account = () => (
  <>
    <P>
      Each server has one Black Link account (the "operator"), managed with the <C>blacklink</C> command on that
      server.
    </P>

    <H2 id="status">Check the account</H2>
    <Cmd>sudo blacklink operator status</Cmd>

    <H2 id="change-password">Change your password</H2>
    <Cmd>sudo blacklink operator change-password</Cmd>
    <P>
      You'll be asked for the username, the current password and the new one (twice). Type them at the prompts
      rather than as command options, so they don't end up in your shell history.
    </P>

    <H2 id="forgot">Forgot your password</H2>
    <P>
      With root access to the server you can replace the account. Removing the account file and running the setup
      again creates a new username and password:
    </P>
    <Cmd>{`
sudo rm /etc/anoneurx/blacklink/operator.json
sudo blacklink
`}</Cmd>
    <Callout kind="warn">
      This doesn't turn off two-factor. If you've also lost your authenticator, see{" "}
      <DocLink to="/blacklink/docs/two-factor#lost">Lost your phone</DocLink>.
    </Callout>

    <H2 id="sessions">Signing everyone out</H2>
    <P>
      If you think a session may be in the wrong hands, change your password, then re-run the console setup. It
      replaces the key that signs sessions, so every open session stops working at once:
    </P>
    <Cmd>sudo /usr/local/lib/blacklink/console-setup.sh</Cmd>
  </>
);
