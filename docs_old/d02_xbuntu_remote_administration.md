# Remote administration and AI-assisted setup

## Purpose and status

Prepare the Surface Pro running Xubuntu for administration from another computer. This makes it possible to enter commands from the MacBook and, where supported and authorized, use an AI assistant to help carry out tasks. SSH access from the MacBook was verified on November 20, 2026.

## Choose how to work

- **Manual:** Read the instructions, connect to the Surface, and enter each command yourself. The component documents record the actions and results.
- **AI-assisted:** Ask an AI assistant to inspect the situation and propose or perform the steps using its available tools. Review the target machine and proposed changes, and grant access or approval when needed. An AI chat alone does not provide control of the Surface; the assistant must have a suitable connection and permissions. Capabilities differ among products.

Both paths use the same project documents. Record what actually happened and any departures from the instructions. Do not place passwords, private keys, access tokens, or alarm codes in the documentation.

## Before connecting

1. Confirm the Surface is running Xubuntu, that you can log in locally, and that both computers can reach each other on a trusted network.
2. Check whether an SSH server is already installed and running on the Surface. If not, install and enable it using the current Xubuntu/Ubuntu instructions. Record the steps and version here once performed.
3. Find the Surface's network address on the Surface. From the MacBook, connect using `ssh USERNAME@SURFACE_ADDRESS`, substituting the Surface account name and address. On the first connection, verify the displayed host-key fingerprint against the Surface before accepting it.
4. Confirm the remote prompt identifies the Surface before making changes. Keep a local login available while testing.
5. Prefer SSH keys protected by a passphrase. Once key login works, review whether password login should remain enabled. Restrict access to trusted networks or use a secure VPN; do not expose SSH directly to the internet without a separate security review.

An AI assistant that can use a terminal may be able to use this connection if its environment can reach the Surface and the user has authorized the access. Confirm the particular tool's capabilities and permissions before relying on it. Never paste a private key or password into a chat.

## Working sequence

1. Establish and verify remote access.
2. Inspect the existing Docker installation and any containers, images, volumes, or data before removal. Preserve anything needed.
3. Remove Docker only after the inspection, then confirm the result. Document the package and data removal choices in [Docker](d02_install_docker.md).
4. Follow the Docker installation document and record commands and results. Continue with Home Assistant and later components.

## Access maintenance

Record the Surface hostname, non-sensitive connection method, SSH configuration changes, and verification dates here. To revoke access, remove the relevant authorized key or disable the SSH service as appropriate, while retaining another way to log in. Test access again after changes.

## Connection established — November 20, 2026

- Surface hostname: `oem-Surface-Pro`; local address observed: `192.168.1.52` (may change).
- OpenSSH server was installed; `ssh.socket` was enabled and listening. Its ED25519 host fingerprint was checked locally against the network before connection.
- The MacBook public key was installed for `oem`. The key was unlocked using the MacBook SSH agent, allowing a new SSH connection to run remote commands. Do not record private keys or passphrases.
- The user added `oem` to the Docker group for inspection. Membership remains and grants administrator-equivalent access.
