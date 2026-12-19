# Home Assistant backup how-to

This guide describes two safe destinations for a Home Assistant Container backup:

1. an attached hard drive mounted on the Xubuntu machine; or
2. a network destination such as the i7 MacBook's `XubuntuBackup` volume.

The backup source is `/home/oem/homeassistant`. Some files may be owned by root, so the archive command must run with `sudo` or from a root-owned systemd service. The examples leave the live Home Assistant service running and do not change its configuration.

## Choose and prepare a destination

### Attached hard drive

1. Connect the drive and identify its filesystem and mount point:

   ```bash
   lsblk -f
   findmnt --target /media/oem/* /mnt/* 2>/dev/null
   ```

2. Create a dedicated directory on the mounted drive, for example `/mnt/ha-backup/HomeAssistant`, and confirm it has enough free space:

   ```bash
   sudo mkdir -p /mnt/ha-backup/HomeAssistant
   df -h /mnt/ha-backup
   ```

3. Keep the drive connected and mounted whenever the scheduled job is expected to run. A job must stop if the expected mount is absent; never allow it to write into an ordinary directory on the system disk by mistake.

### Network drive or network backup volume

Mount the network share before running the job and verify the exact mount point, or use an SSH destination that has already been verified. For example, the i7 layout uses `/Volumes/XubuntuBackup/HomeAssistant` and the Surface connects as `plex` with a dedicated empty-passphrase backup key. The i7's three-volume design is documented in the [music server storage guide](https://github.com/b0ts/old_macbook_music_server/blob/main/docs/components/01_storage.md).

Verify a mounted destination:

```bash
findmnt /mnt/ha-network
test -d /mnt/ha-network/HomeAssistant && test -w /mnt/ha-network/HomeAssistant
```

For an SSH destination, verify the account, host key, destination directory and write access before scheduling the job. Keep the private key at mode 600 and do not store its passphrase in this repository.

## Create a protected archive

Set the destination to the attached-drive path or mounted network path. The temporary `.partial` name prevents an interrupted archive from looking complete; the final rename happens only after the local archive is finished.

```bash
DEST=/mnt/ha-backup/HomeAssistant
STAMP="$(date '+%Y-%m-%d_%H%M%S')"
PARTIAL="/var/tmp/homeassistant-${STAMP}.tar.gz.partial"
FINAL="/var/tmp/homeassistant-${STAMP}.tar.gz"

sudo tar \
  --exclude='homeassistant/config/home-assistant.log*' \
  --exclude='homeassistant/config/.ha_mcp/logs' \
  --exclude='homeassistant/alarmo-update-backups' \
  -C /home/oem -czf "$PARTIAL" homeassistant
sudo mv "$PARTIAL" "$FINAL"
sudo install -m 600 "$FINAL" "$DEST/homeassistant-${STAMP}.tar.gz"
sudo rm -f "$FINAL"
```

For a network destination reached over SSH, create the archive locally and transfer it to a remote `.partial` path with `scp`, then rename it remotely only after `scp` succeeds. Use strict host-key checking and a dedicated backup key. Do not use an unverified host or a broad administrator key for unattended transfers.

## Schedule and verify

Run the command from a root-owned systemd service and timer when unattended operation is required. The service should:

1. verify the expected attached or network mount;
2. create the archive with protected read access;
3. transfer or install it under a `.partial` name;
4. rename it to `.tar.gz` only after success; and
5. log a clear success or failure result.

After the first manual run, check the service result and destination:

```bash
systemctl status homeassistant-backup.service --no-pager -l
find /mnt/ha-backup/HomeAssistant -maxdepth 1 -type f -ls
```

For the i7 destination, use the [music server backup records](https://github.com/b0ts/old_macbook_music_server/blob/main/docs/reference/nas_nightly_backup_installation.md) together with the Surface-specific implementation recorded in this project. Keep the machine powered, connected to the network and able to reach the destination at the scheduled time.

## Recovery notes

The archive includes Home Assistant configuration and protected `.storage` data. Rolling logs and update working data are excluded. A restore has not been tested on the live machine; if recovery is needed, copy the archive to a separate test location, stop the replacement Home Assistant instance, extract the archive, review ownership and permissions, and validate the recovered instance before replacing the live configuration. Keep backup files private because they can contain credentials, tokens and household data.
