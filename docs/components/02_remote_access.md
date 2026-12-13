# 2. Set up remote administration of the computer

## Goal and why we chose this setup

Remote administration lets you use a development computer, such as a MacBook, to connect to the computer running Xubuntu and manage it over the network. You can work in a larger terminal and maintain the project documentation on the development computer while the computer runs the home automation system.

We use **SSH (Secure Shell)** to create the connection. You can type commands yourself, or use an AI assistant with suitable tools and permission to run authorized commands on the computer. This can reduce the need to type or copy and paste commands for later installations.

**Our result:** We installed the SSH server on the Surface, verified its identity, and connected from the MacBook using an SSH key. The assistant also verified ordinary file-writing access. We repeated the setup on the Late 2013 Intel MacBook Pro running Xubuntu: SSH key login, target identity, and creation, reading and removal of a temporary file all passed. No MacBook-specific SSH configuration change was needed. Administrator tasks still require appropriate privileges; key login does not grant passwordless administrator access.

## Follow the guide with an AI assistant

You can follow the steps yourself, ask a chatbot to guide you, or use an assistant that can operate a terminal to help perform authorized steps. To use the project's Hardware Guru role:

1. Open the AI assistant on your development computer. Copy or attach the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md), then attach this guide or copy its contents into the chat.
2. Tell the assistant the make and model of the target PC, that it runs Xubuntu, and which computer you are using for development. Ask it to walk you through SSH setup and test the connection one step at a time.
3. For example: “Using the Hardware Guru prompt and this guide, help me connect my development computer to the Xubuntu PC and verify that you can run authorized commands and write files there. Ask me to enter any passwords directly in the appropriate terminal.”
4. If a step fails, share the error or a screenshot with sensitive information removed. The assistant can suggest troubleshooting; do not assume a command succeeded without checking its result.

A persona prompt gives the assistant context; it does **not** install software or grant access. To perform operations, the particular assistant must support the necessary terminal or remote-access tools, be able to reach the computer, and have the user's authorization and any required tool permissions. Features differ by AI product. Never paste passwords, passphrases, private keys, or recovery codes into a chat.

## Additional video guides

For additional information and step-by-step demonstrations, search YouTube for [remote administration of Linux via SSH](https://www.youtube.com/results?search_query=remote+administration+of+linux+via+ssh). Videos may use a different Linux distribution or development computer, so check that their instructions apply to your setup.

## What you need

- A computer with Xubuntu installed, connected to power and the network, and a working local keyboard or other way to log in.
- A development computer on the same trusted network, or another secure network connection that permits SSH. The examples below use a MacBook.
- A computer user account and its password for initial setup; administrator privileges are needed to install software.
- For AI-assisted operations, an assistant with tools that can use the connection and any permissions those tools require.

## Step 1: Install the SSH server on the computer

On the **computer**, open Terminal and run:

```bash
sudo apt update
sudo apt install openssh-server
```

Enter your computer login password directly in Terminal when prompted. The characters will not appear as you type.

**Check:** On systems that use socket activation, run:

```bash
systemctl status ssh.socket --no-pager
```

Our Surface reported `active (listening)`. The Late 2013 Intel MacBook Pro running Xubuntu also reported `ssh.socket` enabled and `active (listening)`, listening on TCP port 22; no MacBook-specific service change was needed. An inactive `ssh.service` can be normal when `ssh.socket` starts the server on demand. If the socket does not exist, check `systemctl status ssh --no-pager` and follow your distribution's service instructions.

## Step 2: Find and verify the computer

1. On the **computer**, run `hostname -I` and identify the address reachable from the development computer. It may change as network settings change.
2. On the computer, run:

   ```bash
   ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
   ```

3. On the first connection from the development computer, compare the ED25519 fingerprint shown there with the fingerprint displayed on the computer. Accept it only if they match.

**Our check:** The two fingerprints matched. Our Surface's local address was `192.168.1.52`; use the address for your own device.

**Intel MacBook setup:** The local terminal confirmed account `oem`, hostname `oem-MacBookPro11-1` and IPv4 address `192.168.1.38`. Its ED25519 host fingerprint was displayed locally for comparison on first connection. The fingerprint displayed on the development Mac matched the local MacBook photo. The owner accepted the matching host key, and `ssh-copy-id` reported one key added. The assistant subsequently verified key login and the temporary write test; a listening socket alone would not establish these results. These addresses are observations, not fixed settings—check the current address before connecting.

## Step 3: Set up an SSH key on the development computer

1. On the **development computer**, use an existing suitable SSH key or create one with a passphrase. Keep the private key on the development computer; only the public key is copied to the computer.
2. Install the public key for the computer account, substituting your own public-key path, username and address:

   ```bash
   ssh-copy-id -i ~/.ssh/id_rsa.pub USER@HOST_ADDRESS
   ```

   Verify the host fingerprint if prompted, then enter the computer account password directly in Terminal. Our MacBook already had an `id_rsa` key; your key may have a different name. If `ssh-copy-id` is unavailable, follow the documentation for your development computer to install the public key.
3. If the key has a passphrase, unlock it for the SSH agent when needed, using the matching private-key path:

   ```bash
   ssh-add ~/.ssh/id_rsa
   ```

   Enter the key passphrase directly in Terminal. An AI tool may use the unlocked agent only if its environment has access to that agent.

## Step 4: Test login and write access

1. From the **development computer**, connect using `ssh USER@HOST_ADDRESS`, replacing the placeholders. If needed, specify the key with `-i` and its private-key path.
2. At the computer’s prompt, run:

   ```bash
   hostname
   ```

   Confirm the output names the intended computer. Stay connected for the next check.
3. To test ordinary file-writing access without changing system configuration, run this **while connected to the computer**:

   ```bash
   test_file=$(mktemp "$HOME/ssh-write-test.XXXXXX") && printf 'SSH write test\n' > "$test_file" && cat "$test_file" && rm "$test_file"
   ```

   The expected output is `SSH write test`. The command creates and removes a temporary test file in the account's home directory. If it fails, read the error and check the account's permissions and available disk space. Run `exit` when finished to return to the development computer.

**Our check — November 21, 2026:** The assistant connected from the MacBook over SSH, confirmed the hostname was `oem-Surface-Pro` and that `ssh.socket` was active, and successfully created, read, and removed a temporary file in the Surface account’s home directory. The test completed without an error.

**Intel MacBook check:** From the development Mac, the owner installed the existing `id_rsa.pub` key with `ssh-copy-id`. The assistant connected using the matching private key with `BatchMode=yes` and `StrictHostKeyChecking=yes`, confirmed hostname `oem-MacBookPro11-1` and account `oem`, and verified `ssh.socket` was active. The temporary write test printed `SSH write test`; the assistant removed the file and verified it no longer existed. This establishes key-based login and ordinary account write access from the assistant's tool environment, without an interactive password prompt.

## Step 5: Let the AI assistant perform authorized work

1. Confirm that the assistant's tool environment can reach the computer and use the verified SSH key or agent. Grant network, terminal or other tool access when the product requests it. An assistant may have a different environment from your own Terminal, so a successful manual login alone does not prove the assistant can connect.
2. Ask the assistant to connect, verify the target hostname, and perform the temporary write test in Step 4. It should report the result and remove the test file. Ordinary SSH access allows writes only where the computer account has permission.
3. For later installations, identify the component and intended change. The assistant can run authorized commands within its available permissions and document the actual results. Installing system packages typically requires `sudo`; SSH key access does not automatically grant administrator privileges. If a password is required, enter it directly in a trusted terminal or follow the tool's supported secure authorization process. Do not send it in chat or weaken system settings merely to avoid typing it.

**Basic test:** The assistant reports the correct hostname and the successful temporary write test. Both succeeded on our Surface on November 21, 2026 and subsequently on the Intel MacBook. If either fails, resolve the connection or permissions before asking it to install software.

## When an administrator password is needed

An AI assistant may be able to prepare and run ordinary SSH commands, yet be unable to enter a password into your Terminal or display its own password prompt for you. In those cases, the assistant can provide a command for you to copy and paste into a **Terminal window on your development computer**. That command connects over SSH and runs the specified operation on the computer. Enter the computer account password directly into that Terminal when prompted; do not send it to the chatbot.

The command must use **your** computer username, current network address, and any task-specific script path. Review what it will run before entering it. Once the command completes, the assistant can reconnect to check the result and update the documentation. The need for this handoff depends on the AI product and its available tools.

## Troubleshooting and access maintenance

- If SSH cannot connect, verify the computer is on, its current address, both devices' network connection, and whether SSH is listening. Check firewall rules for the trusted network.
- If login fails, check the username, public key installed on the computer, key passphrase and whether the assistant's environment can use the SSH agent.
- Keep local access available. Restrict remote access to trusted networks or a suitably secured VPN, and remove an authorized key when access is no longer needed. Do not store private keys or passwords in the repository.
- The Surface's `oem` account was added to the Docker group during an earlier inspection; removal remains unverified. This observation does not establish the Intel MacBook account's group membership. Docker group membership provides administrator-equivalent power through Docker and should be granted only when needed.

## Differences verified on the Intel MacBook

The same OpenSSH installation, socket activation, host-fingerprint comparison and existing development-Mac RSA public-key workflow worked on both targets. The target hostname, address and host fingerprint differ; verify each computer separately. In this guide, **development Mac** means the macOS computer initiating the connection; **Intel MacBook target** means the old MacBook running Xubuntu.

The assistant's first connection attempt was blocked by its local tool permissions. After network access was approved, the connection and write test passed without changing the target's SSH settings. This was a tool-environment permission difference, not a MacBook SSH fault.

A local screen lock does not by itself establish whether SSH stays available during idle. Reconnection after target restart, uninterrupted SSH availability while idle, and lid-closed operation were not tested in this setup. Keep the target awake with its lid open during initial remote work; verify those behaviors separately when preparing it for continuous server use. No router port forwarding or passwordless `sudo` was configured as part of this MacBook setup.

## Next

Continue to [Docker installation](03_docker.md). Record the commands actually performed, their results and any useful troubleshooting in the component guide.
