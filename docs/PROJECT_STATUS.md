# Project status and activity

## Current state

- Surface Pro 5 has Xubuntu installed; touchscreen scrolling was reported working after restart. See [Surface](components/01_xubuntu_windows_pc.md).
- SSH access from the MacBook was established and used by the assistant. See [remote access](components/02_remote_access.md).
- Docker Engine and Compose are installed, the service is active, and the `hello-world` test passed. See [Docker](components/03_docker.md).
- Home Assistant Container has started; onboarding is complete and the dashboard opened in Chrome on the MacBook. A Zigbee coordinator and one light are working; Alarmo installation is not confirmed. A second door sensor has been purchased for the front door; pairing and installation remain unconfirmed.
- Backup guidance now covers protected archives to either an attached hard drive or a verified network destination, including the i7's `XubuntuBackup` volume. See [Home Assistant backup](components/12_home_assistant_backup.md).

## Next actions

1. Review [one-pager](01_one_pager.md), choose desired capabilities, and add relevant examples.
2. Agree [acceptance criteria](02_acceptance_checklist.md), including failure and recovery behavior.
3. Choose the Home Assistant installation method and continue with its basic setup.

## Activity

| Date | Activity | Evidence / follow-up |
|---|---|---|
| 2026-11-20 | Reconstructed platform and remote access progress; created lightweight workflow. | Component records; owner to review. |

## Requirements update — two-door alarm

The owner described touchscreen arming with a 10-second exit countdown, immediate door-open text and 30-second entry countdown for either door, numeric touchscreen disarming, and an audible alarm plus alarm text if the countdown expires. See the [one-pager](01_one_pager.md) and [acceptance checklist](02_acceptance_checklist.md). Notification delivery dependencies and other details remain to be decided and tested.

## Proof-of-concept scope

Build and test one component at a time: Xubuntu/touchscreen, SSH, Docker, Home Assistant and one Zigbee light, then Alarmo and the front-door sensor. A second door, motion-activated porch light, and scheduled Christmas lights are later ideas. See [build milestones](03_build_and_configuration.md) and [exploration log](EXPLORATION_LOG.md).

## November 21, 2026 — Docker proof-of-concept test

Docker Engine 29.10.0 and Compose v5.8.0 were installed on the Surface. The service was active, and the supplied installation output confirmed the `hello-world` container ran successfully. See [Docker](components/03_docker.md).

## November 21, 2026 — Idle display test

The owner reported that, with the Surface connected to power, the screen went dark and returned on mouse movement without a password. Automatic system-suspend behavior remains to be verified. A restricted dashboard account is a possible future configuration; it has not been created or tested.

## November 21, 2026 — Home Assistant started

The owner started Home Assistant Container using an assistant-prepared Compose configuration. The web service responded on port 8123 from the Surface and MacBook. Onboarding and dashboard verification remain. See [Home Assistant](components/04_home_assistant.md).

## November 21, 2026 — Home Assistant dashboard

The owner completed onboarding and confirmed that the Home Assistant dashboard opened in Chrome on the MacBook. See [Home Assistant](components/04_home_assistant.md).

## November 21, 2026 — Surface dashboard access

The owner signed in to Home Assistant in Firefox on the Surface, set `http://localhost:8123` as the home page, and confirmed Firefox returned to the Overview page after closing and reopening. A restricted dashboard account remains future work.

## November 21, 2026 — First Zigbee light

The SONOFF Dongle Plus MG24 was configured in Home Assistant. The owner paired a Sengled E11-G13 bulb named Test Bulb in the Office and confirmed on/off and brightness control. See [Zigbee devices](components/09_zigbee_network.md).

## November 21, 2026 — Front-door sensor

The Shelly BLU Door/Window ZB was paired as Front Door. The owner confirmed open and closed states by moving its magnet near and away from the sensor. Final placement and Alarmo setup remain to be tested. See [Alarmo](components/10_alarmo.md).

## November 21, 2026 — Alarmo entry test

The front-door sensor caused Alarmo to enter Pending while armed Away; the owner disarmed successfully with a private code. Full countdown duration, alarm sound, notifications, and failure behavior remain to be tested. See [Alarmo](components/10_alarmo.md).

## November 21, 2026 — Alarmo triggered-state test

The owner allowed the entry delay to expire, observed Triggered, and then disarmed. Audible alarm and text notifications remain to be configured and tested. See [Alarmo](components/10_alarmo.md).

## November 21, 2026 — Alarm notifications

The owner reported receiving both door-open and triggered iPhone notifications in an end-to-end test. Away-from-home delivery and audible alarm behavior remain to be tested. See [Alarmo](components/10_alarmo.md).

## November 21, 2026 — Front-door proof of concept

The owner reported receiving both phone notifications and hearing the one-time Daniel announcement during an end-to-end alarm test. Confirm the final alarm state and test reliability, recovery, and delivery away from home before relying on it. See [Alarmo](components/10_alarmo.md).

## November 23, 2026 — Dedicated Intel MacBook installation planned

The owner selected a Late 2013 13-inch Retina MacBook Pro (`MacBookPro11,1`, Core i5, 8 GB) for the dedicated Home Assistant/Zigbee/Alarmo server, separate from local AI experimentation. The owner chose clean replacement of macOS with Xubuntu followed by Docker, rather than dual boot. A supplied Storage-screen photo confirms 250.79 GB total and 15.32 GB available. macOS is still installed; no disk changes or MacBook Linux installation tests have been reported. Data preservation remains to be resolved before erasure. See the [MacBook installation record](components/01a_xubuntu_intel_macbook.md) for hardware, plans and pending checks. Earlier Surface observations remain separate proof-of-concept results.

### MacBook data-preservation confirmation

The owner confirmed that everything they want to keep has been moved to the NAS and that the remaining contents of the old MacBook can be discarded. The clean replacement of macOS remains the chosen path; no disk changes have been performed or reported. Next: identify the installer USB or an erasable USB drive.

### MacBook live USB desktop reached

The existing installer USB appeared as EFI Boot in the Mac startup manager. Its GRUB countdown automatically started Xubuntu, and `IMG_7719.HEIC` shows the live desktop with an **Install Xubuntu 24.04.5 LTS** icon. Internal-disk installation and hardware checks remain pending.

## November 25, 2026 — MacBook wired live-USB internet confirmed

The owner rebooted the Xubuntu USB with the Apple Thunderbolt to Gigabit Ethernet Adapter connected, restored 2x scaling, and successfully ran a speed test in Firefox. Wired internet in the live session is confirmed. The owner chose to proceed with clean replacement of macOS using wired networking and configure Broadcom Wi-Fi after installation. This supersedes the proposed second-USB offline driver transfer; no driver bundle was prepared. Internal-disk installation has not yet begun. See the [MacBook guide](components/01a_xubuntu_intel_macbook.md).
