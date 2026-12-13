# 3. Install Docker on Xubuntu

## Goal and why we chose this setup

Docker runs software in **containers**: separate packages that include an application and much of what it needs to run. Docker Engine starts and manages those containers on the Linux computer. Containers share the host's Linux kernel; they are not complete separate computers. An **image** is the starting package used to create a container.

We plan to use Docker to run suitable parts of the home automation system, such as Home Assistant Container, as separately managed services. This helps us install, update and organize components without installing every application's dependencies directly into Xubuntu. Each component still needs its own configuration, storage and backup plan.

This guide uses Docker's package repository and the corresponding Ubuntu release. Docker's documentation notes that Ubuntu derivatives may work but are not officially supported in the same way as Ubuntu itself. See [Docker's Ubuntu installation guide](https://docs.docker.com/engine/install/ubuntu/).

**Our result:** Docker installation and the basic container test are complete on both the Surface Pro 5 and the Late 2013 Intel MacBook Pro running Xubuntu. The owner ran the prepared installation commands from the development Mac, entering each target's administrator password directly in Terminal. Subsequent SSH checks confirmed Engine and Compose versions and active Docker services; installation logs confirmed successful `hello-world` tests. Neither installation establishes Home Assistant or Zigbee operation.

## Follow the guide with an AI assistant

You may run the commands yourself on the computer or in an SSH session, or ask a tool-capable assistant to run authorized steps remotely. Provide the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md), this guide and the [remote administration guide](02_remote_access.md). For example:

> Connect to my Xubuntu computer using the verified SSH connection. Check for existing Docker data and conflicting packages, help me install Docker using the official Ubuntu repository, run the basic test, and record the commands and results. Ask me to enter any administrator password directly in a trusted terminal.

The assistant must have a working connection and permission to use it. An SSH key permits only the account's existing access; installing packages and changing system directories normally require administrator privileges. Do not paste passwords or private keys into chat, and do not grant unrestricted passwordless administrator access just to avoid typing.

## Additional video guides

For additional information and step-by-step demonstrations, search YouTube for [Docker on Linux](https://www.youtube.com/results?search_query=docker+on+linux). Videos may use a different Linux distribution or Docker version, so check that their instructions apply to your setup.

## What you need

- A computer running Xubuntu with internet access and a local account allowed to use `sudo`, such as our Surface or Intel MacBook.
- A keyboard and terminal on the PC, or a working SSH connection from your development computer. See [remote administration](02_remote_access.md).
- Enough disk space for packages and containers. Check for existing containers and data before changing an existing Docker installation.

## If the assistant needs your administrator password

If your assistant cannot display a terminal prompt for you, it may prepare an installation script on the computer and ask you to run one SSH command in a Terminal window on your development computer. For our installation, the command was:

```bash
ssh -t oem@192.168.1.52 'sudo bash ~/install-docker-poc.sh'
```

Enter the **computer account password directly in Terminal** when prompted. The command connects to the computer and runs the prepared script there. The `-t` option provides an interactive terminal for the password prompt. Your command will differ: substitute **your computer username and current network address**, and use the actual script path supplied by your assistant. Do not assume a script with this name exists on your system. Review what the script does before running it and never paste the password into chat.

Afterward, the assistant can reconnect and verify the version and service state. See [remote administration](02_remote_access.md) for the connection and password handoff.

## Step 1: Check the system and existing Docker data

On the **computer**, or in an SSH session connected to it, check the Ubuntu base and architecture:

```bash
. /etc/os-release
printf '%s (%s)\n' "$PRETTY_NAME" "${UBUNTU_CODENAME:-$VERSION_CODENAME}"
dpkg --print-architecture
```

Check whether Docker or conflicting runtime packages are installed. If Docker is running, inspect any containers, images and volumes before removing anything. Follow Docker's current guidance for [conflicting packages](https://docs.docker.com/engine/install/ubuntu/#uninstall-old-versions). Preserve any data you need; removing packages and deleting stored data are separate actions.

**Our check:** The Surface reported Ubuntu 24.04.5 LTS (`noble`) and `amd64`. Before following the installation steps, verify that Docker and conflicting packages are not installed and that any data you need has been preserved.

## Step 2: Add Docker's package repository

Run the following on the **computer**. The commands need administrator access and use the Ubuntu base codename and machine architecture to configure the repository. Review the [official instructions](https://docs.docker.com/engine/install/ubuntu/) if your release differs.

```bash
sudo apt update
sudo apt install ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

```bash
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF_REPO
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF_REPO
sudo apt update
```

**Check:** The package-list update completes without a Docker repository or signing error. Stop and resolve errors before continuing.

## Step 3: Install Docker Engine and Compose

```bash
sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Docker Engine manages containers; Compose helps describe and run applications made of one or more services. Review the package list before confirming.

**Check:** Run `docker --version`, `docker compose version`, and `systemctl is-active docker`. Record the versions and whether the service is active. If it is not running, consult the official instructions before proceeding.

## Step 4: Run a basic test

```bash
sudo docker run --rm hello-world
```

Docker downloads a small test image, runs it, prints a success message and removes the test container. The downloaded image remains unless separately removed. This checks the Engine and container execution, not Home Assistant or Zigbee.

**Check:** The output includes a Docker success message and the command exits successfully. Record the result, date and any troubleshooting.

## Step 5: Decide how future Docker commands will be authorized

The examples use `sudo`. Docker group membership can allow Docker commands without `sudo`, but it grants administrator-equivalent control of the host. Add an account only if the owner understands and needs that access; see [Docker's post-installation guidance](https://docs.docker.com/engine/install/linux-postinstall/). A new login may be needed after group changes. Do not enable remote Docker access or unrestricted administrator privileges simply to let an assistant run commands.

## Our installation record

- November 21, 2026: The owner ran an assistant-prepared installation script on the Surface from the MacBook over SSH, entering the administrator password in Terminal. The owner reported that the command appeared to work.
- A subsequent remote check found Docker Engine `29.10.0`, Docker Compose `v5.8.0`, and an active Docker service on `oem-Surface-Pro`.
- The supplied terminal output confirms that Docker downloaded and ran the `hello-world` image successfully. The test container was run with `--rm`; the downloaded image remains available.

## Intel MacBook installation

The Late 2013 Intel MacBook Pro (`oem-MacBookPro11-1`) was inspected over the verified SSH connection. It reports Ubuntu 24.04.5 LTS (`noble`), `amd64`, and approximately 205 GB free on the root filesystem. No installed Docker or listed conflicting runtime packages were detected, and the standard Docker/containerd data directories were absent. The `oem` account is not in the Docker group, and `sudo` requires its password.

The same official Ubuntu repository method above applies; this is Docker Engine on Xubuntu, not Docker Desktop for macOS. A script was prepared at `/home/oem/install-docker-macbook.sh`, syntax-checked and copied to the target. It checks the target hostname, release, architecture, existing packages and data before adding the repository, installing Engine/Buildx/Compose, checking the service and running `hello-world`. It stops on failure and records installation output in `/home/oem/docker-install-result.log`. It does not add the account to the Docker group or configure passwordless administrator access.

**Performed procedure:** The owner ran the prepared script from a Terminal on the development Mac:

```bash
ssh -t oem@192.168.1.38 'sudo bash /home/oem/install-docker-macbook.sh'
```

Enter the Xubuntu MacBook account password directly in Terminal. Review the prepared script before running it if needed. These host and script values apply to this tested machine; other readers should use their own verified target and reviewed script. A successful run ends with `DOCKER_INSTALL_AND_HELLO_WORLD_PASSED`. Do not blindly rerun after a failure: partial repository/package changes require inspection. For a new installation, reconnect to verify the result before marking it complete.

### Verified MacBook results and differences

The owner reported the success marker. A subsequent SSH check of `oem-MacBookPro11-1` confirmed:

| Check | Intel MacBook result | Earlier Surface record |
| --- | --- | --- |
| Ubuntu base / architecture | 24.04.5 LTS (`noble`) / `amd64` | 24.04.5 LTS (`noble`) / `amd64` |
| Docker Engine | `29.10.1`, build `c48360f` | `29.10.0` |
| Docker Compose | `v5.8.0` | `v5.8.0` |
| Docker service | Active; enabled for startup | Active |
| Basic container test | `hello-world` passed | `hello-world` passed |

The MacBook installation log confirms Buildx `0.39.1` and containerd `2.4.2` were installed; the remote service check confirmed containerd was active. The log contains `Hello from Docker!`, the final success marker and an empty container list after the `--rm` test. The downloaded image remains. These test results came from the administrator-run installation log; the assistant did not grant itself Docker access to rerun the test.

No MacBook-specific repository, runtime or architecture workaround was needed. The Engine patch version differs from the earlier Surface record because these installations used the repository's available packages at different times; the Surface was not upgraded or rechecked during this MacBook setup. The MacBook account remains outside the Docker group, so subsequent Docker administration uses `sudo`. Its behavior after reboot or prolonged idle was not tested here; enabled startup is a configuration check, not a passed reboot test.

**Status:** Docker installation and the basic acceptance test are complete on both tested computers. Home Assistant configuration, USB coordinator access, container recovery and continuous operation belong to later component and server-reliability checks.

## Next

Once Docker's basic test passes, continue to [Home Assistant](04_home_assistant.md). Record the actual installation, test results and any useful troubleshooting here.
