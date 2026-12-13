# 2. Acceptance checklist

**Status:** Draft; criteria and thresholds need owner agreement. The first phase uses one front-door sensor; AC-11 is a later-phase test. **Input:** [one-pager](01_one_pager.md). Do not treat these candidate tests as completed or as approved requirements.

| ID | Candidate need | How to check | Expected result / threshold | Status |
|---|---|---|---|---|
| AC-01 | Computer platform | Restart and check OS, chosen controls and required services | Owner to define; record observed behavior | Not run |
| AC-02 | Home Assistant access | Open interface using agreed device and network | Owner to define access and response expectations | Not run |
| AC-03 | Zigbee controller and devices | Pair and exercise each chosen device | Each agreed device reports the expected state; exact criteria TBD | Not run |
| AC-04 | Exit delay | Arm using the Home Assistant dashboard, leave through a door and observe the countdown | A one-minute countdown precedes the armed state | Not run |
| AC-10 | Front-door entry | While armed, open the front door and observe notification and entry timer | A door-open phone notification is initiated and a one-minute entry countdown starts | Not run |
| AC-11 (later phase) | Back-door entry | While armed, open the back door and observe notification and entry timer | A door-open phone notification is initiated and a one-minute entry countdown starts | Not run |
| AC-12 | Disarm during entry | After entry while armed, enter the authorized numeric password on the dashboard before the countdown expires | System disarms and the countdown does not lead to an alarm | Not run |
| AC-13 | Entry without disarming | After entry while armed, allow the one-minute countdown to expire without disarming | Audible alarm sounds and an alarm phone notification is sent | Not run |
| AC-14 | Early notification resilience | In a safe, agreed test, check notification timing and relevant power/network/service failure behavior | Confirm whether notification is delivered before the system becomes unavailable; delivery dependencies and target timing to be agreed | Not run |
| AC-05 | Power and restart | Safely test restart and agreed power-loss scenario | Recovery expectations TBD; record what actually happens | Not run |
| AC-06 | Network and service interruption | Simulate agreed failures and restore service | Local/remote behavior and recovery expectations TBD | Not run |
| AC-07 | Sensor unavailable | Safely test an unavailable sensor | Desired warning and arming behavior TBD | Not run |
| AC-08 | Backup and restore | Make backup and restore in an agreed test environment | Required contents and recovery target TBD | Not run |
| AC-09 | Access and privacy | Review accounts, remote access and secret handling | Owner to define permitted access and controls | Not run |

Confirm notification delivery targets, incorrect-password behavior, countdown feedback, and other open questions in the one-pager. Tests must check both initiation and actual receipt where applicable. Add a stable ID for each agreed need. Record test date, environment, evidence, and pass/fail/blocked in [test results](04_test_results.md). Owner decides acceptance; untested and blocked are not passes.
