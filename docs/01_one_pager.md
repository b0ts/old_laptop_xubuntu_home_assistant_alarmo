# 1. Project one-pager

**Status:** Draft for owner review · **Last reviewed:** Not yet reviewed

## Goal and users

Repurpose an older computer running Linux as a home automation and alarm system, using existing components where suitable. The proof of concept uses a Surface Pro 5 running Xubuntu, administered from a MacBook. Instructions are intended to be usable manually or with an AI assistant.

## Intended capabilities

- Run Home Assistant and an alarm configuration; connect a Zigbee controller and devices such as bulbs, sockets and door sensors. Specific models, notification delivery details and priorities still need owner confirmation.
- Maintain a repeatable record of setup, verification, backup and recovery. Exact availability and reliability targets are not yet decided.

## Alarm use case: front and back doors

The owner has purchased a second door sensor for the front door. The proof of concept uses the front door first; the back door is a later extension. The same intended alarm behavior applies when the second door is added.

1. A user arms the system using a Home Assistant dashboard control (for example, on a touchscreen). A one-minute exit countdown gives the user time to leave before the system becomes armed.
2. Once armed, opening the front door (or either monitored door after expansion) immediately initiates a door-open phone notification and starts a one-minute entry countdown.
3. During that countdown, an authorized person enters a numeric password on the dashboard keypad to disarm the system.
4. If the system is not disarmed before the countdown expires, an audible alarm sounds and an alarm phone notification is sent.

The early door-open phone notification is intended to provide notice even if an intruder damages the alarm computer during the entry countdown. Actual delivery depends on the notification service and its power and network dependencies; the design and tests must establish what can be achieved. Do not record the numeric password in the repository.

**Details to decide:** notification recipients and provider, delivery and timing targets, audible alarm device, countdown feedback, incorrect-password behavior, handling of an open door at arming, simultaneous door events, and power, internet, device or service failures. The front sensor is purchased; pairing and installation of either sensor are not yet confirmed in this workflow.

## Phased approach

The first phase is a proof of concept: verify the selected computer’s controls and remote access; install and test the software platform; control one Zigbee light; and use one front-door sensor with dashboard arming, entry and exit. Each build step has a small practical test before the next. The earlier two-door behavior remains the intended expanded system.

Later ideas include a back-door sensor integrated with the alarm, a porch light triggered by a Zigbee motion sensor, and Christmas lights controlled for two daily time windows, potentially using existing Wyze Wi-Fi plugs. Device models, integration support and exact schedules must be checked; none are confirmed installed or compatible.

## Candidate system

| Component | Candidate / status |
|---|---|
| Computer and OS | Surface Pro 5; Xubuntu installed. Running kernel was reported as `7.3.4-2-surface`. |
| Administration | SSH from MacBook established; see [remote access](components/02_remote_access.md). |
| Runtime | Docker Engine and Compose installed; service active and `hello-world` test passed. See [Docker](components/03_docker.md). |
| Home Assistant, Zigbee, Alarmo | Proposed; installation and configuration not confirmed. See [component records](03_build_and_configuration.md). |

## Examples and evidence

| Source / link | What it demonstrates | Differences and verification needed |
|---|---|---|
| To be added by owner | Not yet assessed | Verify compatibility, publication date, and applicability. |

The archived [prior one-pager](../docs_old/d02-01-one-pager.md) is background only: it describes a Raspberry Pi-based system and use cases that have not been adopted for this project.

## Decisions and boundaries

- Confirm remaining first-release functions, device models, costs, notification delivery details, and whether external access is needed.
- Confirm expected behavior during power, internet, sensor, or service failures and any security or privacy expectations.
- Do not assume that cloud voice, phone presence, or any specific automation from the archived one-pager is in scope.

## Handoff

Owner reviews and updates the intended capabilities and decisions. The [acceptance checklist](02_acceptance_checklist.md) translates agreed needs into tests; open questions remain visibly open.
