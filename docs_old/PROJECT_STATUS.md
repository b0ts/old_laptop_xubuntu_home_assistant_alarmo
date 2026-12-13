# Project status and activity log

This is a brief chronological record. Details belong in the linked component documents. Entries reconstructed from conversation are labeled accordingly; dates of the actual work still need confirmation.

## November 20, 2026 — Documentation organized

- Reviewed the project README and existing Xubuntu notes.
- Reconstructed the following earlier progress from the prior conversation:
  - Xubuntu was installed on the Surface Pro 5; touchscreen support and Firefox one-finger scrolling were subsequently reported working, including after restart. See [Xubuntu](d01_install_xbuntu_on_old_pc.md).
  - Docker reported version 29.1.3 and an `active` result was later reported; the exact service check requires confirmation. See [Docker](d02_install_docker.md).
- Home Assistant, Zigbee and Alarmo setup remain to be confirmed; their documents are placeholders for future work.

## Next: remote administration and Docker reset

- Establish and verify remote access using the [remote administration guide](d01-02_remote_administration.md).
- Inspect existing Docker usage and remove Docker before following the documented installation path. Removal has not yet been performed; see [Docker](d02_install_docker.md).

## November 20, 2026 — Remote access and Docker removal

- Verified SSH access from the MacBook to the Surface using a verified host key and an SSH agent.
- Docker inspection found no containers, named volumes, or images. The user removed `docker.io`; its configuration and data directory remain, as does `containerd`. A stale systemd socket state needs attention before reinstalling. See [Docker](d02_install_docker.md).
