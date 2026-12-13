# 10. Set up the Alarmo proof of concept

## Goal and why we chose this setup

Alarmo is a community-developed integration for Home Assistant that helps configure an alarm using compatible sensors, alarm modes, delays and actions. This guide pairs it with a front-door sensor and the Home Assistant dashboard for a small, testable alarm proof of concept.

First pair the door sensor and verify its open/closed status on the **Home controls** dashboard, independently of Alarmo. Then install and configure Alarmo to use that tested sensor.

The intended alarm sequence is: arm from the dashboard, allow one minute to leave, and, when the armed front door opens, send a door-open phone notification and start a one-minute entry countdown. Entering the numeric code on the dashboard should disarm the system; otherwise an audible alarm and an alarm phone notification should follow. Use the dashboard on the **Xubuntu laptop**, with touch if available or a mouse/trackpad otherwise. No second host installation is required. The proof of concept uses iPhone push notifications and **Piper text to speech from component 08**, played through the Xubuntu laptop’s existing MPD speaker endpoint. Announcement words are configured as text; no pre-recorded spoken audio file is required. The entry reminder uses a rising chime; while triggered, the alarm repeats three high beeps about every 10 seconds and the generated spoken warning about every 30 seconds until the triggered state ends.

## Follow the guide with an AI assistant

You can use this guide manually or ask an assistant to help. Provide the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md), this guide, and the relevant Home Assistant and Zigbee details. For example:

> Help me pair my front-door sensor and test its open/closed status in Home controls first. Then install Alarmo in Home Assistant Container, configure it to use the verified sensor, and add Piper spoken announcements using component 08. Test the dashboard alarm one step at a time. Explain each screen, ask me before disruptive tests, and record what actually happens.

An assistant can inspect or configure the computer only if it has suitable tools, access and authorization. You may need to connect the sensor, operate Home Assistant, or enter an administrator password directly in a trusted terminal. Do not share alarm codes, passwords, network keys or other secrets in chat or screenshots.

## Additional video guides

For demonstrations and additional information, search YouTube for [alarmo home assistant](https://www.youtube.com/results?search_query=alarmo+home+assistant). Videos may use Home Assistant OS, different versions, or different devices; check that their instructions apply to your installation.

## What you need

- A working [Home Assistant installation](04_home_assistant.md) and [Zigbee network](09_zigbee_network.md).
- A compatible front-door sensor, its battery and pairing instructions.
- Administrator access to the Home Assistant dashboard and **Settings → Marketplace** on Home Assistant 2026.11 or newer. Older installations should follow the current official HACS guidance.
- Working Piper text to speech and MPD playback from [component 08](08_home_assistant_text_to_speech.md), plus a phone-notification service. Reuse the Xubuntu laptop speaker and your phone. Install and test the **Home Assistant Companion App** as explained in [component 06](06_home_assistant_phone_app.md) before configuring phone notifications.

## AI access is a later, optional step

Complete and test the sensor and Alarmo using ordinary Home Assistant controls first. Cloud and local AI are optional components 11 and 12. Before connecting an AI, follow [Choose AI access and permissions](11_home_assistant_cloud_ai.md#choose-ai-access-and-permissions), including the alarm-access review. Alarmo does not require an AI connection.

Keep alarm codes out of AI chats when adding an AI connection later.

## Step 1: Pair the door sensor — before installing Alarmo

1. Identify the sensor's exact manufacturer and model. Follow its instructions to install or activate the battery.
2. In Home Assistant, open **Settings → Devices & services**, open the SONOFF coordinator's device page, and select **Add devices via this device**.
3. Put the sensor into pairing mode using its model-specific instructions. Once detected, give it a useful name and area.
4. Before mounting it permanently, bring the magnet and sensor together and apart. Confirm that Home Assistant reports the expected closed and open states.

**Example sensor:** A Shelly BLU Door/Window ZB, which supports Zigbee and Bluetooth. The label identifies a CR2032 battery. Shelly's [device instructions](https://kb.shelly.cloud/knowledge-base/shelly-blu-door-window-zb) say to press its button **five times quickly** for Zigbee pairing; the LED should flash twice every two seconds for one minute. Four presses select a different pairing mode. Remove the protective battery tab to power it before pairing. Check the instructions for your exact sensor before pairing.

### Add the sensor to Home controls and test it independently

With AI assistance, ask the assistant to identify the sensor's actual door-contact entity and add a standard Tile card to **Home controls → Alarms**. Manual users:

1. Open the paired device under **Settings → Devices & services → Devices**. Identify its door-contact entity, not its battery or diagnostic entities. For example, it may be `binary_sensor.front_door_door`; use your actual entity.
2. Open **Home controls → Alarms**, edit the dashboard, and add a **Tile** card for the door-contact entity. Give it a clear label such as **Front Door**, then save. Keep any placeholder until you are ready to replace it with real controls.
3. Bring the magnet and sensor together. Confirm the tile reports **Closed**. Move them apart and confirm **Open**. Repeat several times. Raw binary states are normally `off` for closed and `on` for open; the dashboard uses the door device class to show readable labels.
4. Tap the sensor tile to inspect its history and confirm the open/closed transitions were recorded.
5. **Temporarily mount with blue painter’s tape before permanent installation.** Position both the sensor and magnet at their intended locations and secure them for testing without using permanent adhesive or screws. Align them using the manufacturer's marks and permitted gap. Ensure the door opens freely without hitting either part; a deep frame may need a suitable spacer or different placement. Mounting can be easier on an outward-opening door than an inward-opening door, depending on the frame and clearances. For example, an inward-opening main door with a deep frame may need spacers to align the sensor and magnet. If an outward-opening storm door offers better clearance, you can mount the sensor there instead. In that arrangement, the sensor reports the storm door's position, rather than the main door's position.
6. With the parts temporarily taped in place, open and close the actual door repeatedly. Watch **Home controls → Alarms → Front Door** and confirm that it shows both **Open** and **Closed**, including with the door fully shut. Adjust placement and repeat before committing to permanent mounting.
7. Once the temporary positioning test passes, mount the sensor and magnet permanently using the manufacturer's mounting method or suitable industrial double-sided mounting tape. Retain the tested alignment and gap, and follow the tape's surface-preparation and bonding instructions.
8. Repeat the actual door open/close test from the Home Assistant desktop dashboard. Confirm **Front Door** shows **Open** when the door opens and **Closed** when it is fully shut, and that neither part obstructs door movement. Repeat after a laptop restart as well.

**Acceptance check:** the door sensor works in the Home Assistant desktop dashboard at its intended location, independently of Alarmo. Resolve reversed/missing transitions, alignment, battery, or Zigbee coverage problems before continuing.

## Step 2: Install Alarmo

Alarmo is a **custom integration** available through **Settings → Marketplace** on Home Assistant 2026.11 or newer. Marketplace is built in; no AI or MCP setup is required. See the [official HACS transition guide](https://hacs.netlify.app/docs/marketplace/) for the version distinction. ZHA itself does not require the community store.

1. Open **Settings → Marketplace** (or HACS on an older compatible version) and search for **Alarmo** by **nielsfaber**. Review the [official Alarmo instructions](https://github.com/nielsfaber/alarmo#installation) and current release requirements.
2. Install/download Alarmo and restart Home Assistant when requested.
3. Open **Settings → Devices & services → Add integration**, search for **Alarmo**, and complete its setup. Give it a useful name; an area is optional for an alarm covering the home.
4. Confirm that Alarmo opens before proceeding with sensor and code configuration below. For AI-assisted work, enter any required SSH administrator password privately in Terminal on your configuration computer. No AI integration from components 11 or 12 is required.

### Open the Alarmo configuration panel

After adding the integration, select **Alarmo** in the Home Assistant sidebar. Locate the **General**, **Sensors**, **Codes**, and **Actions** tabs. Screens and defaults can differ by version.

## Step 3: Configure the proof-of-concept alarm

### Add the front-door sensor

1. Open the **Sensors** tab. Under **Add Sensors**, find the door sensor that passed Step 1; for example, **Front Door Door**, detected type **Door**.
2. Select the checkbox beside it and click **Add to alarm**. Confirm the sensor appears under configured sensors and select the modes it should monitor. Use **Away** for the initial test; enable **Home** only if it suits your requirements.
3. Click the sensor row to open **Edit Sensor**. Confirm its device type and enabled modes. Expand **Advanced settings**.
4. For the initial proof of concept, enable **Use exit delay** and **Use entry delay**. Leave the sensor-specific entry-delay override unchecked so the mode setting applies. Leave **Arm after closing**, **Bypass automatically**, **Allow open initially**, and **Trigger when unavailable** off for this initial test; review these options for your final requirements. Select **Save**.

### Set the Away countdowns

1. Open **General** and expand **Armed away**. Confirm the door sensor is active for that mode.
2. Enable the delay options and set both **Exit delay** and **Entry delay** to **1 minute** for this proof of concept. Review **Trigger time** and choose how long the triggered state should persist; this setting is separate from the one-time spoken announcement.
3. Collapse and reopen **Armed away** to check that the values persist. Time both countdowns during the end-to-end tests. If you enable Home mode, configure and test its delays separately.

### Create a private disarming code

1. Open **Codes**. Select **New user** under User management.
2. Enter a recognizable name and a private numeric code in both code fields. Enable **Allow code for disarming** and **Allow code for arming**; leave **Is override code** off for this test. Select **Save**. Never record or share the code in chat, screenshots, or project files.
3. Confirm the new user appears and is enabled. Turn on **Require code for disarming** and select **Pincode** as the code format. Decide whether to require a code for arming and switching modes as well; review the consequences before saving.
4. Test the code requirement and assess any mode-switching implications before relying on the alarm. Confirm that disarming requests a code and that any permitted mode changes match your chosen settings.

### Add Alarmo controls beside the verified door sensor

1. Open **Home controls → Alarms** and enter dashboard edit mode.
2. Keep the tested **Front Door** tile and add a standard **Alarm panel** card for the actual Alarmo entity (for example `alarm_control_panel.alarmo`). Select the modes you intend to test and save.
3. Verify the card initially shows **Disarmed** and that the door tile still reports open/closed. Remove the obsolete Alarms placeholder once the real cards replace it. With code-free arming and code-required disarming, the standard card hides its keypad while disarmed. Tap **Arm away** with the door closed: the keypad should appear during **Arming**. Enter your private code and tap **Disarm** to verify access before the full test. Requiring a code for arming also shows the keypad while disarmed. See [Alarmo keypad behavior](https://github.com/nielsfaber/alarmo/blob/v1.10.20/custom_components/alarmo/alarm_control_panel.py#L326).
4. Configure phone notifications and Piper announcements below **before** running a complete alarm test. Keep disarming codes private and enter them directly in Home Assistant.

## Phone notifications for Alarmo

Please make sure that the **Home Assistant Companion App** is installed on your phone, connected to this Home Assistant instance, allowed to show notifications, and has passed a test notification as explained in [component 06: Home Assistant phone app](06_home_assistant_phone_app.md). That guide covers phone setup, permissions, notification testing, and the distinction between push delivery and remote dashboard access. This proof of concept uses app push notifications rather than SMS.

On each iPhone receiving alarm notifications, open **iPhone Settings → Notifications → Home Assistant**, enable **Banners**, and set **Banner Style → Persistent**. This keeps the banner from automatically disappearing after a few seconds while the phone is unlocked. Test both unlocked-banner and lock-screen display using the procedure in [component 06](06_home_assistant_phone_app.md#step-2-create-and-test-a-reusable-notification). Persistent banners do not change alarm timing or override Focus/Silent settings.

Use the phone-specific `notify.mobile_app_...` action verified in component 06 for the following alarm actions. Use the notification action registered to the Home Assistant instance on your Xubuntu laptop. Test delivery away from home separately before relying on it.

### Configure the entry-delay notification

1. In **Alarmo → Actions**, under **Notifications**, select **New notification**.
2. For **Event**, select **Entry delay started**. Leave **Mode** blank to avoid limiting it to a particular mode, unless your requirements call for one.
3. Select the phone-specific `notify.mobile_app_...` target previously tested. Set the title to **Door Open** and use **Entry delay started. {{open_sensors}}. Enter your access code and tap Disarm before the alarm sounds.** Insert Alarmo's **Open Sensors** wildcard and choose **Names and states** as its format. This identifies the actual triggering sensor instead of hard-coding Front Door, and remains suitable when more doors are added.
4. Give the notification a descriptive name such as **Door entry alert**, select **Try it**, and confirm delivery on the phone. Select **Save** and confirm it appears enabled in the notifications list.

### Configure the triggered-alarm phone notification

1. In **Alarmo → Actions → Notifications**, select **New notification**.
2. Set **Event** to **Alarm is triggered** and choose the tested phone-specific `notify.mobile_app_...` target. Leave **Mode** blank if the alert should apply to all modes.
3. Add a title and message. The suggested message may include `{{open_sensors}}` to identify the sensor; check its actual output during an event test. Do not include alarm codes or other secrets.
4. Select **Try it** and confirm the message arrives, then **Save** and confirm the notification is enabled.

## Step 4: Configure Piper spoken announcements

Complete [component 07: chime and MPD](07_home_assistant_chime.md) and [component 08: Piper text to speech](08_home_assistant_text_to_speech.md) on your selected **Xubuntu laptop** first. Reuse its Piper voice, MPD speaker, and rising `chime-on` playlist. The examples use `tts.piper`, `media_player.music_player_daemon`, and `en_GB-northern_english_male-medium`; substitute your actual entities and chosen voice.

With AI assistance, ask the assistant to create the three-beep sound and playlist, an alarm-announcement script, and an entry-delay reminder automation using the examples below. If a terminal password is needed, have the assistant prepare a single-line SSH command to run from the configuration computer and enter the password privately. Listen to each audio test before attaching it to an alarm event. Manual users can follow these steps directly.

### Create the three-high-beep alarm sound

On the Xubuntu laptop, open Terminal and run `nano /tmp/create-alarm-beeps.py`. Paste the following, save, and exit:

```python
from pathlib import Path
import math
import struct
import wave

rate = 22050
samples = []
for beep in range(3):
    count = int(rate * 0.18)
    for i in range(count):
        envelope = max(0, min(1, i / (rate * 0.01),
                              (count - 1 - i) / (rate * 0.01)))
        samples.append(int(7000 * envelope *
                           math.sin(2 * math.pi * 1400 * i / rate)))
    samples.extend([0] * int(rate * 0.14))

audio = Path.home() / 'homeassistant/audio'
audio.mkdir(parents=True, exist_ok=True)
with wave.open(str(audio / 'alarm-three-beeps.wav'), 'wb') as sound:
    sound.setnchannels(1)
    sound.setsampwidth(2)
    sound.setframerate(rate)
    sound.writeframes(struct.pack('<' + 'h' * len(samples), *samples))
playlists = Path.home() / '.local/state/homeassistant-audio/playlists'
playlists.mkdir(parents=True, exist_ok=True)
(playlists / 'alarm-three-beeps.m3u').write_text('alarm-three-beeps.wav\n')
```

Run it and update MPD's library:

```bash
python3 /tmp/create-alarm-beeps.py
mpc -h 127.0.0.1 update
```

Wait for the library update to finish. The new playlist is **alarm-three-beeps**. Keep the component 07 rising and falling chimes for their existing uses.

### Create the triggered-alarm announcement script

1. Open **Settings → Automations & scenes → Scripts → Create script → Create new script**.
2. Open **⋮ → Edit in YAML** and enter:

```yaml
alias: "Alarm chime and speak"
description: "Repeat three beeps about every 10 seconds and speech about every 30 seconds while triggered; preview once when disarmed."
mode: "single"
sequence:
  -
    if:
      -
        condition: "state"
        entity_id: "alarm_control_panel.alarmo"
        state: "triggered"
    then:
      -
        repeat:
          while:
            -
              condition: "state"
              entity_id: "alarm_control_panel.alarmo"
              state: "triggered"
          sequence:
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
              entity_id: "alarm_control_panel.alarmo"
              state: "triggered"
            -
              action: "tts.speak"
              target:
                entity_id: "tts.piper"
              data:
                media_player_entity_id: "media_player.music_player_daemon"
                message: "Alarm activated! Alarm activated! Check Home Assistant for details."
                options:
                  voice: "en_GB-northern_english_male-medium"
              continue_on_error: true
            -
              delay: "00:00:08"
            -
              condition: "state"
              entity_id: "alarm_control_panel.alarmo"
              state: "triggered"
            -
              action: "media_player.play_media"
              target:
                entity_id: "media_player.music_player_daemon"
              data:
                media_content_type: "playlist"
                media_content_id: "alarm-three-beeps"
              continue_on_error: true
            -
              delay: "00:00:10"
            -
              condition: "state"
              entity_id: "alarm_control_panel.alarmo"
              state: "triggered"
            -
              action: "media_player.play_media"
              target:
                entity_id: "media_player.music_player_daemon"
              data:
                media_content_type: "playlist"
                media_content_id: "alarm-three-beeps"
              continue_on_error: true
            -
              delay: "00:00:10"
    else:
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
        action: "tts.speak"
        target:
          entity_id: "tts.piper"
        data:
          media_player_entity_id: "media_player.music_player_daemon"
          message: "Alarm activated! Alarm activated! Check Home Assistant for details."
          options:
            voice: "en_GB-northern_english_male-medium"
        continue_on_error: true
```

3. Save and verify the script's actual entity ID; the example is `script.alarm_chime_and_speak`.
4. Run the script while Alarmo is disarmed. It previews once without repeating. Confirm three high beeps, a brief pause, and clear speech. Keep the spoken warning generic so it remains appropriate as more sensors are added. Use the triggered-alarm phone notification’s `{{open_sensors}}` placeholder for sensor details, and verify its output for each added door. The chime is allowed to fail without suppressing speech; verify both sounds during testing.

### Connect the script to the triggered-alarm event

1. In **Alarmo → Actions → New action**, select **Alarm is triggered**. Leave **Mode** blank to cover all modes unless you intend otherwise.
2. Under **Task**, choose **To YAML** and enter the following, substituting the actual script entity:

```yaml
- service: script.alarm_chime_and_speak
  data: {}
```

3. Select **Try it** and listen for the complete sequence. Name the action **Spoken alarm announcement**, select **Save**, and confirm it is enabled.

Alarmo's task editor accepts service calls, rather than a complete Home Assistant script sequence. Put the delay inside the script, not directly in Alarmo's task YAML. See [Alarmo's action implementation](https://github.com/nielsfaber/alarmo/blob/v1.10.20/custom_components/alarmo/automations.py).

### Stop the alarm sound when the triggered state ends

Create a separate automation under **Settings → Automations & scenes → Automations → Create automation → Create new automation**. Open **⋮ → Edit in YAML**, enter the following, substitute your actual entities, and save:

```yaml
alias: "Stop alarm audio when alarm ends"
description: "Cancel the repeating alarm script and stop the dedicated MPD speaker whenever Alarmo leaves triggered."
mode: "restart"
triggers:
  -
    trigger: "state"
    entity_id: "alarm_control_panel.alarmo"
    from: "triggered"
    not_to: "triggered"
conditions: []
actions:
  -
    action: "script.turn_off"
    target:
      entity_id: "script.alarm_chime_and_speak"
  -
    action: "media_player.media_stop"
    target:
      entity_id: "media_player.music_player_daemon"
```

This cancels the repeating script and stops MPD playback when the alarm is disarmed or otherwise leaves **Triggered**, including when its configured trigger time expires. The speaker is shared with other laptop announcements: this stop action also stops whatever MPD is playing at that moment. Test disarming during both the beeps and speech. This example does not automatically resume the sound after a Home Assistant restart; retest the alarm after restarting.

### Create the entry-delay reminder

Use a separate Home Assistant automation to play the rising chime once, then repeat the spoken reminder approximately every 10 seconds while the alarm remains **Pending**. Stop repeating when the system is disarmed or the alarm begins sounding. It should not announce during the exit/arming countdown.

1. Open **Settings → Automations & scenes → Automations → Create automation → Create new automation**.
2. Open **⋮ → Edit in YAML** and enter:

```yaml
alias: Alarm entry delay spoken reminder
description: Play one rising chime, then repeat the access-code reminder about every 10 seconds while Alarmo is pending. Stop repeating on disarm or triggering.
mode: restart
triggers:
  - trigger: state
    entity_id: alarm_control_panel.alarmo
    from:
      - armed_away
      - armed_home
      - armed_night
      - armed_vacation
      - armed_custom_bypass
    to: pending
conditions: []
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.music_player_daemon
    data:
      media_content_type: playlist
      media_content_id: chime-on
    continue_on_error: true
  - delay: "00:00:02"
  - repeat:
      while:
        - condition: state
          entity_id: alarm_control_panel.alarmo
          state: pending
      sequence:
        - action: tts.speak
          target:
            entity_id: tts.piper
          data:
            media_player_entity_id: media_player.music_player_daemon
            message: "Please enter your access code and tap Disarm."
            options:
              voice: en_GB-northern_english_male-medium
          continue_on_error: true
        - wait_for_trigger:
            - trigger: state
              entity_id: alarm_control_panel.alarmo
              from: pending
          timeout: "00:00:10"
          continue_on_timeout: true
```

3. Substitute the actual Alarmo entity, Piper entity, MPD entity, and voice; save and confirm the automation is enabled.
4. Test the actual entry-delay trigger in Step 5. **Run actions** while disarmed plays only the chime: the speech loop requires Alarmo to be **Pending**. Do not create a duplicate Alarmo entry-delay speech action for this same reminder.

Chime and speech playback do not extend the actual countdown. The entry chime plays once; the speech repeats after a 10-second wait following each TTS action while Alarmo remains **Pending**. Synthesis and playback can affect the audible interval. The message avoids repeating a full countdown value as time passes. Leaving **Pending** ends further repetitions; an utterance already playing may finish. While Alarmo remains **Triggered**, three high beeps play approximately every 10 seconds, and the spoken warning approximately every 30 seconds. Synthesis and playback can add time, so these are approximate intervals. The separate stop automation cancels the script and MPD playback when Alarmo leaves **Triggered**. Competing audio and interruptions require testing on the actual laptop. Exclamation marks do not provide a selectable urgent speaking style; short, direct wording and the distinct alarm beeps help distinguish the triggered warning.

**Audio check:** Confirm the rising chime plus entry reminder and the three high beeps plus triggered warning separately. A successful action response alone does not establish audible playback. No pre-recorded spoken message is required: Piper generates the speech from text.

## Step 5: Test the complete alarm sequence

1. Inform the household and notification recipients, confirm you know the private disarming code, and close the monitored door.
2. Arm **Away** from Home controls and verify the configured one-minute exit countdown. Wait for **Armed away**.
3. Open the door. Confirm its tile changes to **Open**, Alarmo enters its entry-delay/pending state, and the entry notification arrives. Confirm one rising chime followed by **“Please enter your access code and tap Disarm.”** Wait for at least one repetition, approximately 10 seconds later.
4. Enter the private code before the countdown expires and verify Alarmo returns to **Disarmed**. Wait at least 10 seconds and confirm no further entry reminders begin.
5. Repeat the controlled test, this time allowing the entry countdown to expire. Confirm entry reminders stop, **Triggered**, the triggered-alarm phone notification, and **three high beeps followed by “Alarm activated! Alarm activated! Check Home Assistant for details.”** Leave it triggered for at least 40 seconds to confirm repeated beeps and a second spoken warning. Then disarm directly in Home Assistant and confirm audio stops and no further repetitions occur. Repeat once and disarm during speech to check cancellation of playback as well as the waiting loop.
6. Restart the Xubuntu laptop, return to its desktop, and repeat sensor, arming/disarming, phone, and speech checks. Verify actual delay timing rather than assuming configured values establish elapsed time.
7. Test phone notifications over cellular separately using component 06's procedure. Record failures and test power, network, sensor, and playback-service interruptions before relying on the alarm.

**Acceptance check:** the independently tested door sensor drives Alarmo correctly; dashboard arming and code disarming work; configured countdowns, phone alerts, and generated Piper speech pass end-to-end and restart checks. Retain ordinary Home Assistant controls; AI control is not part of this alarm test. Record results separately in [test results](../04_test_results.md).

## Troubleshooting and maintenance

Record actual pairing or configuration issues and verified solutions here. Establish and test backup and restore procedures. Keep alarm codes, notification credentials, and network keys out of this repository.

## Next

After the alarm proof of concept works, optionally continue to [component 11: Cloud AI](11_home_assistant_cloud_ai.md), followed by [component 12: Local AI](12_home_assistant_local_ai.md). You can skip both and proceed to [building out the Home Assistant system](13_building_out_home_assistant.md), including the second door sensor.
