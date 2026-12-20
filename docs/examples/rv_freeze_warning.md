# RV freeze-warning configuration

Use this with [component 13, Example 6](../components/13_building_out_home_assistant.md#optional-set-a-freeze-warning-temperature-alarm). Create the helpers first, then the two scripts and two automations below. These examples assume the temperature entity is `sensor.rv_plumbing_temperature` and actually reports **°F**. Substitute your verified entity IDs, speaker, Piper entity, and alarm entity throughout.

## Create the helpers

Under **Settings → Devices & services → Helpers → Create helper**:

1. Create two **Toggle** helpers, **RV Freeze Warning Active** and **RV Freeze Warning Acknowledged**. Verify their IDs are `input_boolean.rv_freeze_warning_active` and `input_boolean.rv_freeze_warning_acknowledged`. Start both off; do not force an initial value on every restart.
2. Create a **Timer** named **RV Freeze Repeat**, duration **00:01:00**, with **Restore** enabled. Verify `timer.rv_freeze_repeat`.
3. Create **Template → Binary sensor**, named **RV Freeze Condition**, with this state template:

```jinja
{{ is_number(states('sensor.rv_plumbing_temperature')) and states('sensor.rv_plumbing_temperature') | float(100) <= 34 }}
```

Under additional options, set Availability to:

```jinja
{{ is_number(states('sensor.rv_plumbing_temperature')) }}
```

Verify the resulting ID is `binary_sensor.rv_freeze_condition`. Invalid readings make this helper unavailable rather than reporting a false freeze.

## Create the scripts

Under **Settings → Automations & scenes → Scripts**, create an empty script, open **Menu → Edit in YAML**, paste one configuration, and save. Repeat for the other script. Verify the resulting IDs are **script.rv_freeze_warning_audio** and **script.reset_rv_freeze_warning**.

### RV Freeze Warning Audio

The two-second pause matches the existing short three-beep clip. If using a different clip, verify its length and adjust the pause so speech follows all three beeps.

```yaml
alias: "RV Freeze Warning Audio"
description: "Three high beeps and a spoken RV freeze warning; intrusion announcements take priority."
mode: "single"
sequence:
  -
    condition: "not"
    conditions:
      -
        condition: "state"
        entity_id: "alarm_control_panel.alarmo"
        state:
          -
            "pending"
          -
            "triggered"
  -
    action: "media_player.play_media"
    target:
      entity_id: "media_player.music_player_daemon"
    data:
      media_content_type: "playlist"
      media_content_id: "alarm-three-beeps"
    continue_on_error: true
  -
    delay: "00:00:02"
  -
    condition: "state"
    entity_id: "input_boolean.rv_freeze_warning_active"
    state: "on"
  -
    condition: "not"
    conditions:
      -
        condition: "state"
        entity_id: "alarm_control_panel.alarmo"
        state:
          -
            "pending"
          -
            "triggered"
  -
    action: "tts.speak"
    target:
      entity_id: "tts.piper"
    data:
      media_player_entity_id: "media_player.music_player_daemon"
      message: "The temperature is approaching freezing in the RV plumbing."
      options:
        voice: "en_GB-northern_english_male-medium"
```

### Reset RV Freeze Warning

Reset acknowledges this cold spell. Automatic detection rearms after a valid reading above 36°F. Reset does not establish that pipes are safe. An utterance already playing may finish; this script avoids stopping the shared speaker globally.

```yaml
alias: "Reset RV Freeze Warning"
description: "Acknowledge this cold spell and cancel repeats. Rearm after a valid reading above 36 F."
mode: "single"
sequence:
  -
    action: "input_boolean.turn_on"
    target:
      entity_id: "input_boolean.rv_freeze_warning_acknowledged"
  -
    action: "input_boolean.turn_off"
    target:
      entity_id: "input_boolean.rv_freeze_warning_active"
  -
    action: "timer.cancel"
    target:
      entity_id: "timer.rv_freeze_repeat"
  -
    action: "script.turn_off"
    target:
      entity_id: "script.rv_freeze_warning_audio"
  -
    if:
      -
        condition: "numeric_state"
        entity_id: "sensor.rv_plumbing_temperature"
        above: 36
    then:
      -
        action: "input_boolean.turn_off"
        target:
          entity_id: "input_boolean.rv_freeze_warning_acknowledged"
```

## Create the automations

Under **Settings → Automations & scenes → Automations**, create an empty automation, open **Menu → Edit in YAML**, paste one configuration, save, and leave it enabled. Repeat for the other automation. Home Assistant assigns its own automation ID; do not copy an ID from another installation.

### RV Freeze Warning Detection

The template helper supplies the exact inclusive comparison. The detector also checks the live source with the same inclusive expression before latching: this prevents a briefly stale helper state from retriggering during a rapid warm-up. Native numeric-state bounds are strict, so they do not express this exact equality. The detector checks startup and subsequent valid readings; it does not rely solely on crossing from warm to cold.

```yaml
alias: "RV Freeze Warning Detection"
description: "Latch a warning at a valid reading at or below 34 F. Reset acknowledges the cold spell; above 36 F rearms it."
triggers:
  -
    trigger: "state"
    entity_id: "binary_sensor.rv_freeze_condition"
  -
    trigger: "state"
    entity_id: "sensor.rv_plumbing_temperature"
  -
    trigger: "homeassistant"
    event: "start"
  -
    trigger: "time_pattern"
    minutes: "/1"
conditions:
  []
actions:
  -
    if:
      -
        condition: "numeric_state"
        entity_id: "sensor.rv_plumbing_temperature"
        above: 36
    then:
      -
        action: "input_boolean.turn_off"
        target:
          entity_id: "input_boolean.rv_freeze_warning_acknowledged"
  -
    if:
      -
        condition: "state"
        entity_id: "binary_sensor.rv_freeze_condition"
        state: "on"
      -
        condition: "template"
        value_template: "{{ is_number(states('sensor.rv_plumbing_temperature')) and states('sensor.rv_plumbing_temperature') | float(100) <= 34 }}"
      -
        condition: "state"
        entity_id: "input_boolean.rv_freeze_warning_acknowledged"
        state: "off"
      -
        condition: "state"
        entity_id: "input_boolean.rv_freeze_warning_active"
        state: "off"
    then:
      -
        action: "input_boolean.turn_on"
        target:
          entity_id: "input_boolean.rv_freeze_warning_active"
mode: "single"
max_exceeded: "silent"
```

### RV Freeze Warning Repeat

This example uses Home Assistant 2026.5+ timer triggers. Start the timer before requesting audio so the repeat interval is approximately one minute from one cycle's start to the next. The ten-second reconciliation only recovers an active warning whose timer is idle; it does not play a message every ten seconds.

```yaml
alias: "RV Freeze Warning Repeat"
description: "Start the next one-minute timer before audio. Recover a latched warning after startup or an automation reload."
triggers:
  -
    trigger: "state"
    entity_id: "input_boolean.rv_freeze_warning_active"
    to: "on"
    id: "active"
  -
    trigger: "timer.finished"
    target:
      entity_id: "timer.rv_freeze_repeat"
    id: "repeat"
  -
    trigger: "homeassistant"
    event: "start"
    id: "recovery"
  -
    trigger: "time_pattern"
    seconds: "/10"
    id: "recovery"
conditions:
  -
    condition: "state"
    entity_id: "input_boolean.rv_freeze_warning_active"
    state: "on"
  -
    condition: "or"
    conditions:
      -
        condition: "trigger"
        id:
          -
            "active"
          -
            "repeat"
      -
        condition: "state"
        entity_id: "timer.rv_freeze_repeat"
        state: "idle"
actions:
  -
    action: "timer.start"
    target:
      entity_id: "timer.rv_freeze_repeat"
    data:
      duration: "00:01:00"
  -
    action: "script.turn_on"
    target:
      entity_id: "script.rv_freeze_warning_audio"
mode: "single"
max_exceeded: "silent"
```

## Add dashboard controls

On **Home controls → Home → Edit dashboard**, add temperature/humidity readings for each sensor with history access. Beside the RV readings, add this **Manual** card. Replace the sensor IDs with your own. Status rows have no on/off switches; use Reset to acknowledge an alert.

```yaml
type: entities
title: RV freeze warning
show_header_toggle: false
entities:
  - entity: sensor.rv_plumbing_temperature
    name: RV Plumbing Temperature
  - entity: input_boolean.rv_freeze_warning_active
    type: simple-entity
    name: Warning active
  - entity: input_boolean.rv_freeze_warning_acknowledged
    type: simple-entity
    name: Cold spell acknowledged
  - type: button
    name: Reset RV Freeze Warning
    icon: mdi:bell-cancel
    action_name: Reset
    tap_action:
      action: perform-action
      perform_action: script.reset_rv_freeze_warning
```

## Test without changing a real measurement

1. Create a temporary **Number** helper, **RV Freeze Test Temperature**, with a suitable range and °F unit. Set it to **35**.
2. Temporarily substitute `input_number.rv_freeze_test_temperature` for `sensor.rv_plumbing_temperature` in **both** template fields, the detector automation, and the reset script. Leave the dashboard real readings unchanged.
3. Check **35** gives no warning, then **34** latches the warning. Confirm three beeps and the exact speech. At **33**, the same warning continues without creating another loop. Listen for two cycles approximately one minute apart.
4. Set **37** while the alert is active: warming must not silence the latched warning. Press Reset and confirm the active status is off, timer idle, and future cycles stop.
5. Set **34**, then Reset while cold. Confirm Acknowledged stays on and the warning does not immediately restart. Set **33**: it should remain acknowledged. Set **37** to rearm, then **34** to start a new warning.
6. Check restart recovery separately at a convenient time. An active latch must resume; an acknowledged cold spell must remain silent. Confirm unavailable input cannot create a new warning. Verify shared-speaker priority when testing the intrusion alarm separately.
7. Restore the actual sensor ID in **both** template fields, the detector, and the reset script. Reset test alerts and verify **34°F inclusive** remains the threshold. Disable the test helper in its entity settings or remove it through Helpers once it is unused. Verify final placement and fresh reports before relying on the warning.

A successful save does not establish that sound, restart recovery, or radio coverage has passed testing. Record those results only after performing them. Keep the existing AI exclusions for intrusion-alarm components intact; if a newly created script exposes protected alarm information, review its access under component 11.
