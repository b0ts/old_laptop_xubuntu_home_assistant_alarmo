# Docker installation and configuration

## Purpose
Run containerized services on the Surface Pro. Home Assistant deployment details belong in [the Home Assistant document](d03_install_home_assistant.md).

## Status and observations

- Docker was initially not found. Later the Surface reported `Docker version 29.1.3, build 29.1.3-0ubuntu3~24.04.2`.
- The earlier conversation subsequently reports a result of `active`; the specific service check should be confirmed before treating it as a current status.
- Installation date, exact installation command, service configuration, Compose availability, and permissions still need to be recorded.

## Verification and maintenance

Record the commands and results used to verify Docker and any changes to its configuration here. Do not record passwords or credentials.

## Reset before documented installation

The project owner wants to remove the existing Docker installation first, then reinstall it using the documented manual or AI-assisted path. **Package removal completed November 20, 2026.**

Before removal, inspect the installed Docker packages and any containers, images, volumes, and application data. Decide what must be retained. Removing packages and deleting Docker data are separate actions; do not delete data unless explicitly intended. Record the exact commands, package names, outcomes, and any retained data here. After removal, verify the result before proceeding to installation.

See [Remote administration and AI-assisted setup](d01-02_remote_administration.md) for the connection workflow.

### Removal result — November 20, 2026

- Before removal, Docker listed no containers, named volumes, or images.
- The user removed `docker.io` with `sudo apt remove docker.io`. A subsequent package check showed the package removed with configuration files remaining; the `docker` executable was not found. `containerd` remained installed and `/var/lib/docker` remained present.
- `docker.service` was inactive. Systemd still reported `docker.socket` as active but its unit file was missing and it reported the socket was not functional; check and clear the stale state with administrator access before reinstalling.
- The `oem` account was added to the `docker` group to permit inspection. Membership grants administrator-equivalent access and remains in place; review whether it is needed when reinstalling.
