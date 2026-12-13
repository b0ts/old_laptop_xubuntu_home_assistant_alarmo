# 4. Test results

**Inputs:** [acceptance checklist](02_acceptance_checklist.md) and [build records](03_build_and_configuration.md). **Output:** results for [adjustments and retests](05_adjustments_and_retests.md).

| Date | Test ID | Environment / version | Actual result and evidence | Result | Issue / retest |
|---|---|---|---|---|---|
| Not yet run | — | — | No acceptance tests recorded in this new workflow | Not run | — |

Use Pass, Fail, Blocked, or Not run. Link evidence without storing secrets or sensitive personal information. A failure or untested scenario remains visible until retested or explicitly accepted by the owner.

## November 21, 2026 — Front-door entry and disarming

With Alarmo armed Away, the owner separated the front-door sensor and magnet. Alarmo showed Pending; selecting Disarm and entering the private numeric code changed the state to Disarmed during the entry delay. This supports the disarming portion of AC-12. The full countdown duration and AC-10 notification have not been verified; audible and text-alert tests remain outstanding.

## November 21, 2026 — Entry delay expires

The owner let the entry delay expire after a front-door activation. Alarmo displayed Triggered and was subsequently disarmed. The exact duration was not independently measured. AC-13 remains incomplete because the audible alarm and alarm text have not yet been configured or tested.

## November 21, 2026 — Front-door phone notification

The owner reported receiving the configured front-door notification after an armed sensor test on the home network. Exact delivery time, disarming outcome for this test, and away-from-home delivery were not reported.

## November 21, 2026 — End-to-end alarm notifications

The owner reported receiving both the door-open and alarm-triggered iPhone notifications in an end-to-end test. Exact timing, notification contents and final alarm state were not reported. Audible alarm and away-from-home delivery remain untested. The owner set Home Assistant alerts to Persistent in iPhone notification settings.

## November 21, 2026 — Complete front-door alarm test

The owner reported that both phone notifications arrived and Daniel’s announcement played once on the Surface during the end-to-end triggered-alarm test. Exact timing and disarming after this particular run were not reported. Away-from-home notification delivery, repeated audio, restart recovery and failure behavior remain untested.
