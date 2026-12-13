# 3. Build and configuration

**Inputs:** [one-pager](01_one_pager.md), [acceptance checklist](02_acceptance_checklist.md). **Output:** component records and build observations for [testing](04_test_results.md).

## Component records

1. [Xubuntu on a Windows PC](components/01_xubuntu_windows_pc.md) or [Intel MacBook (work in progress)](components/01a_xubuntu_intel_macbook.md)
2. [Remote access](components/02_remote_access.md)
3. [Docker](components/03_docker.md)
4. [Home Assistant](components/04_home_assistant.md)
5. [Custom dashboards](components/05_Custom_Dashboards.md)
6. [Home Assistant phone app](components/06_home_assistant_phone_app.md)
7. [Home Assistant chime and MPD](components/07_home_assistant_chime.md)
8. [Home Assistant text to speech — Piper](components/08_home_assistant_text_to_speech.md)
9. [Zigbee controller and network](components/09_zigbee_network.md)
10. [Alarmo and front-door sensor](components/10_alarmo.md)
11. [Home Assistant cloud AI and MCP — optional](components/11_home_assistant_cloud_ai.md)
12. [Home Assistant local AI — optional](components/12_home_assistant_local_ai.md)
13. [Building out the Home Assistant system](components/13_building_out_home_assistant.md)

## How to record work

For each component record hardware/software versions, date, prerequisites, manual steps or AI-assisted actions actually performed, observations, verification, unresolved issues and relevant source links. Link changes to acceptance IDs when useful. Record proposed steps as plans until they happen. Keep secrets out of the repository.

The setup can be performed manually or by an authorized assistant with suitable access. Before changes, identify the target device and preserve existing data; where administrator authentication is needed, the owner enters it directly in the appropriate terminal.

## Proof-of-concept milestones

| Step | Minimum check | Status / evidence |
|---|---|---|
| Xubuntu and touchscreen | Touch responds and Firefox scrolling works after restart | Owner reported success; see [Surface](components/01_xubuntu_windows_pc.md). |
| Remote administration | Connect from MacBook and run a read-only command on the Surface | Verified via SSH; see [remote access](components/02_remote_access.md). |
| Docker | Install, check service and run an appropriate simple test | Installed; service active and `hello-world` test passed. See [Docker](components/03_docker.md). |
| Home Assistant and Zigbee | Open the dashboard, then connect one compatible light and turn it on and off | Dashboard opened; Sengled Test Bulb paired and on/off and brightness control passed. |
| Custom dashboard | Open Home controls, switch the real light off/on, and navigate future placeholder tabs | Planned; see [custom dashboards](components/05_Custom_Dashboards.md). |
| Alarmo and front door | Test touchscreen arming, entry and exit with one sensor | Not yet tested; follow acceptance checklist. |

Keep the reader-facing component instructions focused on the verified path, prerequisites, expected results and troubleshooting that helps others. Keep uncertain experiments and abandoned approaches in the separate [exploration log](EXPLORATION_LOG.md); promote useful, verified findings into the component records.
