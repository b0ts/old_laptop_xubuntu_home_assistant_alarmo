# 6. Operations and maintenance

**Inputs:** accepted [one-pager](01_one_pager.md), [build records](03_build_and_configuration.md), [test results](04_test_results.md), and [adjustments](05_adjustments_and_retests.md). **Status:** Draft; system acceptance and procedures not yet established.

## Operating record

- Owner, device inventory, access method and support contacts: to record without secrets.
- Normal startup, shutdown, service health and alert checks: to establish and test.
- Home Assistant backup: follow the [backup how-to](components/12_home_assistant_backup.md) to use an attached drive or a verified network destination. The archive must run with protected read access and stop when the expected mount is absent. A restore test is intentionally deferred to avoid disrupting the live machine.
- Update and rollback procedure for OS, Docker, Home Assistant, Zigbee and Alarmo: to establish after deployment.
- Expected behavior and actions for power, network, sensor and service failures: to decide, test and record.
- Known limitations, accepted risks and outstanding issues: to record with owner decisions.

## Maintenance log

| Date | Change or check | Result / evidence | Follow-up |
|---|---|---|---|
| — | No maintenance recorded yet | — | — |
