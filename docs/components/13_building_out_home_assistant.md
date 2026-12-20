# 13. Building out the Home Assistant system

## Goal and why we chose this approach

Build around **use cases**: describe what you want to accomplish, then add the devices and configuration needed to achieve it. For each use case, decide how someone will operate it, what should happen, and how you will test it. Buying devices is only one part of the work; placement, reliable communication, dashboard controls, permissions, and recovery after a restart also matter.

**A useful use case starts with a problem to solve.** This helps you decide where home automation adds value and avoid adding devices, integrations, or maintenance that you do not need. For example, if you are happy with your existing Wyze camera system, you can continue using it independently; there is no need to bring the cameras into Home Assistant without a specific benefit. On the other hand, if your Wyze outdoor plugs are difficult to control for seasonal lighting, a useful use case is: “Make seasonal lighting easy to turn on and off from one place and run on a reliable schedule.” That gives you a reason to investigate a supported Home Assistant integration for those plugs, or another suitable solution, and a clear way to judge whether the change helps. Define the desired improvement first, then check compatibility and choose the simplest approach that meets it.

**All build-out sections are examples. Feel free to skip, adapt, or replace them.** You do not need the same rooms, shed, devices, or automations. The examples show a repeatable process that you can apply to other needs. Home Assistant user groups contain many more ideas, including the [Home Assistant Community forums](https://community.home-assistant.io/) and their [community guides](https://community.home-assistant.io/c/community-guides/51). Check whether an example matches your device model, installation type, and software version before applying it.

Continue using the existing Home Assistant server on the **Xubuntu laptop**. There is no requirement to repeat the build-out on a second computer. Cloud and local AI from components 11 and 12 remain optional; these examples can be completed using ordinary Home Assistant controls.

Choose from the six examples below. Example 3 installs the shed lights as continuously powered Zigbee routers, with manual on/off controls on the Home dashboard. Complete it before Example 4 when those bulbs provide coverage for the shed alarm sensor. Examples 5 and 6 can be completed independently:

| Use case | Intended result | Device classification |
| --- | --- | --- |
| Detect someone approaching the front door | Announce motion anytime; below 30 lux, light the porch for five minutes | Ordinary Zigbee motion sensing and WiZ Wi-Fi lighting |
| Run the Hallway Fan at night and stop it during the day | Apply an editable daily timetable to the existing smart plug | Ordinary Zigbee appliance control |
| Control two Zigbee bulbs in a shed about 50 feet from the house | Turn each light on and off from the Home dashboard; camera retains power | Ordinary lighting; both bulbs also act as mesh routers |
| Add additional Alarmo sensors | Extend protection; the worked example adds back-door and shed-door contacts | Alarm sensors and related entities; exclude from AI access |
| Multiple Weather Reports | Compare Home and six favorite destinations on the Weather tab before going out | Ordinary weather information; no alarm controls |
| Temperature and Humidity Sensors | Measure bedroom/living-room conditions and selected RV plumbing locations | Ordinary environmental monitoring; review exclusions if repurposed for Alarmo |

## Separate ordinary devices from alarm devices

Classify each addition before installing it. Ordinary lights and plugs can be available for everyday AI control if you completed component 11. With the project's current blacklist approach, supported new devices normally become available through the existing AI connection after Home Assistant discovers them; no separate per-device chatbot installation is needed. Ask for a fresh search if the AI does not know their names. Tool permissions, integration support, and other exposure filters still apply. Under an allowlist or read-only policy, follow that policy instead.

**Alarm-related devices must be added to the AI blacklist explicitly.** Adding a sensor to Alarmo does not do this automatically. Protect all its associated entities and any new scripts, automations, or helpers that affect the alarm. Follow [component 11: Blacklist Alarmo and its associated entities](11_home_assistant_cloud_ai.md#blacklist-alarmo-and-its-associated-entities). That section explains enforcement, safe refusal tests, and the limits of the existing protection. Broad AI administration access remains a limitation; an ordinary device with an indirect effect on alarm equipment also needs review.

For example, a shed light is ordinary lighting, while a shed door contact used by Alarmo is an alarm device. A plug supplying a router or camera can have a wider effect than its name suggests. Keep infrastructure supplied with power and review whether AI should control that plug at all.

## Follow the guide with an AI assistant

Unlike the earlier component guides, this document is a collection of optional examples, not a sequence of required installations. Choose an example that interests you, skip those you do not need, and **rewrite the use case to match your household before asking an assistant to implement it**. You can adapt the example in your own notes or in the chat; you do not need to edit this guide.

Work on **one use case at a time**:

1. Describe the outcome you want and why. Identify the actual rooms, devices, names, and existing configuration.
2. Specify how it should operate: manual commands or automation, times or conditions, who can control it, and what should happen after a restart or loss of power. Classify ordinary and alarm-related devices.
3. Ask the assistant to help refine the use case and summarize the proposed behavior before making changes. Resolve missing choices rather than silently accepting example names, schedules, or delays.
4. Once the use case matches your wishes, use the relevant example's steps as a starting point. Ask the assistant to adapt those steps, reuse working components, and implement only that use case.
5. Test the physical result against your revised use case, including any relevant recovery and AI-exclusion checks. Finish that example before selecting another.

Provide this document and the [configuration guide](../../prompts/05_configuration_guide.md). Use the short AI starting prompt in your chosen example, or begin with:

> I want to adapt Example [number] for my existing Home Assistant system on the Xubuntu laptop. My desired use case is: [describe your outcome, devices, operation, and constraints]. First help me refine this use case and summarize the behavior and acceptance checks. Do not implement other examples. Once we agree on the intended behavior, adapt the relevant steps and help me complete and test this use case one step at a time. Perform authorized work where possible, and give me single-line SSH commands on my configuration computer whenever I must enter a password privately. Preserve the existing system and alarm exclusions, and verify real device behavior before marking a test passed.

Using an AI assistant to help plan or configure an example does not require choosing AI as the household's everyday control method. Dashboard controls, the Companion App, and local automations can remain the chosen way to operate it.

An assistant may be able to inspect devices, add ordinary dashboard cards, and prepare configuration. You still install bulbs, plug in repeaters, operate doors, confirm physical behavior, and enter private passwords or alarm codes. An AI connection restricted by component 11 should refuse access to protected alarm entities. Use the Home Assistant interface for that work; do not remove the blacklist simply so a chatbot can configure the alarm.

Manual users follow the same steps below through the Home Assistant interface. Reuse the earlier component guides for established installation procedures rather than reinstalling working services.

## Additional video guides

For demonstrations, search YouTube for [Home Assistant remote porch lighting](https://www.youtube.com/results?search_query=home+assistant+remote+porch+light), [Home Assistant Schedule helper](https://www.youtube.com/results?search_query=home+assistant+schedule+helper), [Home Assistant Zigbee shed coverage](https://www.youtube.com/results?search_query=home+assistant+zigbee+shed+coverage) and [Alarmo multiple door sensors](https://www.youtube.com/results?search_query=home+assistant+alarmo+multiple+door+sensors). Treat videos as examples; verify model-specific pairing, supported features, and current settings against the manufacturer's instructions and the earlier components.

## What you need

- The Home Assistant installation and Home controls dashboard from components 04–05.
- For the porch example, the existing **Porch Light** WiZ Wi-Fi bulb from component 04, a compatible Zigbee motion sensor suitable for the porch environment, and working Piper text-to-speech/audio playback from [component 08](08_home_assistant_text_to_speech.md). Phone access from component 06 is optional for manual control.
- For the fan example, the existing **Hallway Fan** smart plug and mechanical-switch fan from component 09.
- The working Zigbee coordinator and ZHA network from [component 09](09_zigbee_network.md) for the fan, shed, and sensor examples.
- For the alarm example, the tested Alarmo setup, phone notifications, and spoken announcements from [component 10](10_alarmo.md).
- If AI is connected, access to its exclusion settings from [component 11](11_home_assistant_cloud_ai.md). Component 12 is optional.
- For the shed-lighting example, two router-capable Zigbee bulbs matching the fixtures, such as Philips Hue Essential bulbs. Confirm routing support for the exact bulb model before buying.
- For the alarm example, compatible back-door and shed-door sensors with batteries and mounting supplies.
- For the temperature example, a compatible bedroom temperature sensor, its battery, and mounting supplies; humidity is optional. Select separately rated sensors or probes for any outdoor/RV measurement points.
- Suitable mains power and environmental conditions for the devices. Use plugs and bulbs within their manufacturer's ratings; a shed may have moisture or temperature conditions different from an indoor room.

## Reminder: extend the Zigbee mesh and inspect its map

Zigbee routers relay messages to extend the mesh. Smart plugs are one option, but other devices can also perform this role. Some Zigbee bulbs act as both lights and mesh routers; others are **End Devices** and do not relay messages. This example uses **two router-capable Zigbee lights**, named **Shed Light 1** and **Shed Light 2**. Check the manufacturer's documentation for the exact bulb model rather than assuming that all Zigbee bulbs repeat signals. Battery door sensors generally do not relay messages.

Review [component 09: Zigbee mesh](09_zigbee_network.md#zigbee-mesh-a-smart-plug-can-also-extend-coverage) and [View and use the ZHA network map](09_zigbee_network.md#view-and-use-the-zha-network-map). Open **Settings → Connectivity → Zigbee → Show map**, or use **Home controls → Maintenance → Zigbee Mesh** if you have added that shortcut. After pairing, hover over each bulb in the visualization and confirm that its popup identifies it as a **Router**, rather than an **End Device**.

Both bulbs must join the **same Zigbee network** and remain supplied with electricity. Turning a light off through Home Assistant switches off its light output while its Zigbee radio remains powered. Turning off its wall switch, unplugging its fixture, or otherwise cutting its electrical supply also stops its router functionality. For normal operation, leave the wall switches on and control these lights through Home Assistant. Other router devices likewise need continuous power; use their supported smart controls without cutting power to their routing electronics. Turn off power when necessary for safe installation or maintenance, recognizing that routing will be interrupted.

A possible layout is:

**House coordinator or existing house router ↔ Shed Light 1 ↔ Shed Light 2 and nearby end devices**

The bulbs may instead connect directly to a house router or the coordinator. This is a placement example, not a guaranteed route or a promise of 50-foot coverage. Inspect the map after moving them, allow time for reported links to update, and test actual commands and sensor reports. The map can be incomplete or stale and does not prove the route used by every message. See [ZHA's visualization guidance](https://www.home-assistant.io/integrations/zha/#visualization-of-the-zigbee-network-topology-and-device-links). If coverage is unreliable, reposition a router or add another continuously powered router where it can reach the existing mesh. Avoid making an alarm sensor depend solely on bulbs whose power someone may switch off.

## Example 1: Turn on the porch light when someone approaches the front door

### Use case and reason

**When the Zigbee motion sensor detects someone approaching the front door, announce “Movement detected at front door” at any brightness. If the sensor reads below 30 lux, turn on the WiZ Wi-Fi Porch Light for five minutes.** Motion while the light is already on restarts its five-minute period, even if the bulb itself has raised the light-level reading. Turn the light off when that period expires without another detected event.

For example, a household may leave during daylight and return to an unlit doorway after dark. A motion sensor can illuminate the entrance without requiring anyone to find a phone or leave the light on all day. The spoken announcement also alerts people inside that someone has approached the door. Motion does not identify the person; visitors, household members, and other movement within the sensor's field may activate it.

**Home Assistant lets devices from different systems work together.** Here a **Zigbee motion sensor** provides the trigger and a **WiZ Wi-Fi bulb** provides the light. Home Assistant connects their integrations through an automation; they do not need to share a brand or radio protocol. The sensor uses the existing Zigbee coordinator, while the bulb remains on the home Wi-Fi network. The bulb does not become a Zigbee repeater.

The announcement operates during both day and night; only starting the light from Off depends on darkness. Use **below 30 lux** as the initial threshold and adjust it after testing at the final sensor position. A reading of exactly 30 lux does not meet this threshold. The announcement plays through the audio player configured in component 08, not through the bulb or sensor. Choose its location and volume so the intended household members can hear it.

### Adapt this use case and follow it with an AI assistant

Choose the sensor, detection area, light, audio player, volume, and darkness threshold. Decide whether every new detected event should repeat the announcement. This basic example repeats it and extends the lighting period each time; reducing repeated announcements requires an additional cooldown rule.

> Help me adapt the porch-motion example using [Zigbee sensor model], [WiZ light], and [audio player]. Announce “Movement detected at front door” for motion at any brightness, but start lighting only below [30 lux or my chosen threshold]. If the light is already on, new motion should restart its five-minute period. Use [announcement repetition preference]. First confirm the intended behavior and tests. Then help me pair and position the sensor and create this automation only, reusing my existing light and Piper setup. Preserve alarm exclusions and explain restart and manual-control behavior.

Manual users make the same choices, then follow the steps below. This is ordinary porch lighting; if the sensor will also be used by Alarmo, classify it as alarm-related and apply component 11's exclusions before allowing AI access.

### Step 1: Prepare the light and spoken announcement

1. Confirm the existing **Porch Light** WiZ bulb works in the porch fixture through Home Assistant. Leave its physical wall switch **on** so its Wi-Fi radio remains powered. Use its actual light entity ID from your installation.
2. Check Wi-Fi reception and fixture suitability using [component 04](04_home_assistant.md).
3. Verify Piper and the audio player from [component 08](08_home_assistant_text_to_speech.md). In **Tools → Actions** (called **Developer Tools** in older versions), select **Text-to-speech: Speak**, choose the Piper entity, select the audio player, and enter **Movement detected at front door** as the message.
4. Run the action and confirm the announcement is audible at an appropriate volume. Record the actual Piper and player entity IDs. This example needs no prerecorded announcement file or additional chime.

### Step 2: Pair and position the Zigbee motion sensor

1. Check the exact sensor model's pairing instructions, battery requirements, detection range, and environmental rating. An indoor sensor is not automatically suitable for an exposed porch.
2. Pair it to the existing ZHA network using component 09's procedure. Name it **Porch Motion** and identify both its motion/occupancy entity and its illuminance entity in **lux (lx)**. The SONOFF SNZB-03PR2 is an example with both readings; another sensor may expose different features. Do not substitute its battery or diagnostic entities.
3. Add a sensor Tile to the dashboard if useful. Walk toward the door and confirm the entity reports detected motion, then allow it to return to clear. Note its reset time and any retrigger cooldown.
4. Temporarily position the sensor and repeat approach tests from normal walking directions. Adjust its aim to reduce unwanted detections from the street, moving plants, or animals. Check Zigbee coverage at this location.
5. Once the temporary tests pass, mount it using the manufacturer's method and repeat the physical approach tests.

### Step 3: Create the motion-light-and-announcement automation

1. Open **Settings → Automations & scenes → Automations → Create automation → Create new automation**. Name it **Porch motion light and announcement**.
2. Add a **Motion detected** trigger targeting the actual **Porch Motion** entity. Use the appropriate detected-occupancy trigger if that is how your sensor exposes motion. On an older editor without these choices, use the motion entity changing to **On/Detected**.
3. Leave the automation's top-level conditions empty, so brightness cannot suppress the announcement. Add a **Run in parallel** building block with two sequences.
4. In the first sequence, add **Text-to-speech: Speak**, selecting Piper and the existing audio player. Set the message to **Movement detected at front door** and enable **Continue on error**. This sequence announces every detected event independently of lighting.
5. In the second sequence, add an **If/then** block. Under **If**, add an **Or** condition containing: **Numeric state**, targeting the sensor's actual illuminance entity, **below 30**; and **State**, targeting Porch Light, **On**. This permits starting an off light only when dark and permits extending a light already on without its own illumination blocking the extension.
6. Under **Then**, add **Light: Turn on** for Porch Light, a **Delay** of **00:05:00**, and **Light: Turn off** for that same entity. Leave Else empty: in bright conditions with the light off, only the announcement runs. An unknown/unavailable illuminance value cannot start an off light.
7. Set the automation mode to **Restart**, save, and confirm it is enabled. Each new detected event restarts both sequences, repeating the announcement and renewing an eligible light's countdown. Parallel execution keeps speech generation from delaying the start of the five-minute lighting timer.

This setup also starts a new five-minute countdown when motion occurs while the light was turned on manually, regardless of brightness. Choose a separate override rule if manual On should keep the light on indefinitely. Do not add a top-level Sun or brightness condition unless you also intend to restrict the announcement.

The sensor may remain detected for a while and does not necessarily generate a fresh event for every movement. This automation measures time from reported detections, not a guaranteed 5 minutes after the last physical movement. Test the sensor's actual reporting behavior. If you need the light to stay on throughout continuous occupancy and then for another 5 minutes, choose a no-motion-based design instead when adapting the use case.

This basic delay does not survive a Home Assistant restart or automation reload. If interrupted, the pending switch-off is lost and the light may remain on; switch it off manually or let a new motion event start another cycle. If uninterrupted recovery is required, extend the design with a stored expiry time and startup reconciliation before relying on it. Manual phone/dashboard/AI changes also do not cancel the automation's pending switch-off; disable the automation for a deliberate longer override.

### Step 4: Test the complete use case

1. **Bright-condition test:** with the sensor reading at least 30 lux and the light output off, let the motion sensor clear, then approach. Confirm **“Movement detected at front door”** plays but the light remains off.
2. **Dark-condition test:** at dusk or when the sensor reads below 30 lux, start with the light off and approach. Confirm the announcement and physical illumination. Leave the detection area and verify the light turns off after five minutes without another detected event.
3. **Retrigger test:** during a lighting cycle, let the sensor clear and approach again before five minutes expires. Verify that the light stays on until five minutes after the new detection, even if the light has raised the lux reading above the threshold. For an initial quick test you may temporarily use one minute; restore five minutes afterward.
4. **Final placement:** confirm actual approaches are detected reliably from the final mounting location. Check the illuminance reading there and adjust the threshold if the light starts too early or too late. Lux is measured at the sensor, not uniformly across the porch.
5. Check that manual dashboard/phone control still works and understand that new motion while the light is on starts or extends the pending switch-off, even in daylight.
6. Perform a controlled restart during a cycle if you need to verify recovery expectations. This basic automation loses a pending countdown; it does not promise automatic switch-off across a restart. Restore the desired light state afterward.

The automation runs locally in Home Assistant; the visitor needs neither a phone nor a chatbot. Optional Companion App or AI control remains available through components 06 and 11, subject to the automation's manual-override behavior and the existing AI restrictions.

**Acceptance check:** motion produces the announcement at any brightness and starts the WiZ light only below the selected lux threshold; new reported detections restart the chosen period; the light switches off after approximately 5 minutes without another detected event. Detection coverage, operating hours, repeated announcements, and restart behavior match the adapted use case.

## Example 2: Turn the Hallway Fan on at night and off during the day

### Use case and reason

**Run the Hallway Fan on a daily schedule: on at night and off during the day.**

For example, a hallway fan moves heat from the living room into a bedroom, and the amount of heat needed changes over the day. This is the reason for choosing a **smart plug controlling the Hallway Fan as the Zigbee proof of concept in component 09**: Home Assistant can switch an ordinary appliance's power automatically as well as from a dashboard or phone.

Choose hours that match the household's actual comfort needs. If the bedroom needs *less* transferred heat at night, running the fan then may conflict with that goal; reverse or shorten the on-period if appropriate. The configuration below follows this example's requested **on-at-night, off-during-the-day** behavior. It is a time-based schedule, not temperature regulation.

### Adapt this use case and follow it with an AI assistant

Choose the appliance, desired on/off periods, days of the week, and how manual changes should interact with the schedule. Check that the selected hours achieve the actual comfort goal; your household may need the reverse of this example. The basic steps below reapply the schedule at its next boundary, startup, or plug recovery.

> Help me adapt the fan example for [device]. I want it on during [hours/days] and off otherwise, with [desired manual-override behavior]. First confirm the timetable, overnight boundaries, and recovery behavior. Then help me create and test this use case only, using the existing plug where suitable.

Manual users settle these choices before creating the helper and automation below. If you choose a timed override or temperature-based control, adapt the automation and acceptance checks accordingly.

### Step 1: Verify the plug and choose times

1. Confirm the fan's mechanical switch is set to the desired speed and that it resumes running when plug power returns, as tested in component 09.
2. Use **Home controls → Home → Hallway Fan** to verify that on starts the physical fan and off stops it. The plug switches power, not fan speed.
3. Confirm Home Assistant's time zone matches the home under its general settings. Use local household times throughout.
4. Select the operating hours before creating the schedule. For example, **10:00 PM to 7:00 AM every day** is an illustration, not a required household setting.

### Step 2: Create a visual Schedule helper

Use a **Schedule helper** to edit the operating hours in a weekly calendar. It is `on` during its selected blocks and `off` outside them. See the [official Schedule helper instructions](https://www.home-assistant.io/integrations/schedule/).

1. Open **Settings → Devices & services → Helpers → Create helper → Schedule**.
2. Name it **Hallway Fan Night Schedule** and open its weekly editor.
3. For each applicable day, select the hours when the fan should run. For an overnight period, use blocks on both sides of midnight: for example, **midnight–7:00 AM** and **10:00 PM–midnight** on each day. Check every day, including the Sunday/Monday boundary.
4. Save. Open the helper and verify that its current on/off state matches the current time. Record its actual entity ID, for example `schedule.hallway_fan_night_schedule`.

The helper stores the timetable; it does not switch the plug until an automation connects them. It is more convenient for recurring daily/weekly operation than starting a one-time countdown timer each evening.

### Step 3: Connect the schedule to the fan

With AI assistance, ask for one automation that applies the helper's current state to the existing **Hallway Fan** switch at schedule boundaries, Home Assistant startup, and switch recovery. Have the assistant identify the actual schedule and switch entities, explain override behavior, and leave alarm exclusions intact. Manual users:

1. Open **Settings → Automations & scenes → Automations → Create automation → Create new automation**. Name it **Hallway Fan scheduled control**.
2. Add triggers for **Schedule block started** and **Schedule block ended**, selecting **Hallway Fan Night Schedule**. If the installed editor does not offer these choices, use state-change triggers for the helper becoming **On** and **Off** instead.
3. Add a **Home Assistant starts** trigger so a missed time boundary during downtime does not leave the fan in the wrong state after restart.
4. Add state-change triggers for the fan's actual switch entity recovering **from Unavailable** and **from Unknown**. These recovery triggers should reapply the current schedule when the plug becomes reachable again; do not trigger on every ordinary on/off command.
5. Under actions, add an **If/then/else** building block. Its condition is that **Hallway Fan Night Schedule** is **On**. In **Then**, add **Switch: Turn on**, targeting the fan's actual switch entity. In **Else**, add **Switch: Turn off**, targeting that same entity.
6. Set the automation mode to **Restart**, save, and confirm it is enabled. Select **Run actions** once to apply the schedule's current state immediately; saving an automation alone does not replay a time boundary that has already passed.

The automation runs locally in Home Assistant; a phone, chatbot, or cloud AI is not required for each scheduled change. Turning the fan on or off manually remains possible, but this simple setup reapplies the schedule at the next boundary, Home Assistant restart, or plug recovery. It does not provide a timed manual override. Disable the automation for a deliberate longer override, then re-enable it and run its actions to resume the current schedule.

### Step 4: Test the schedule and recovery

1. Use temporary schedule blocks a few minutes ahead so you can observe a start and end without waiting overnight. At the start, confirm the fan runs; at the end, confirm it stops. Watch the actual appliance as well as the dashboard.
2. Restore the intended nighttime hours afterward, including all days and both sides of midnight. Run the automation actions to apply the restored timetable.
3. Restart Home Assistant during a scheduled on-period and confirm the fan ends up on. Repeat during an off-period and confirm it ends up off. Observe the real outcome rather than assuming a saved schedule guarantees recovery.
4. In a controlled check, restore power/connectivity to the plug and confirm the current schedule is reapplied. A plug's own power-restoration behavior can briefly differ before Home Assistant reconnects; choose and test a supported setting if necessary.
5. If AI is enabled, verify ordinary Hallway Fan control still works. An AI command is a manual override subject to the same next-boundary/restart/recovery behavior.

**Acceptance check:** the fan follows the selected daily hours, works across midnight, and returns to the timetable after restart or plug recovery. Confirm that the chosen hours produce the desired bedroom comfort; adjust the timetable or reverse the on-period if needed.

## Example 3: Control two Zigbee lights in a shed

### Use case and reason

**Use Home Assistant to turn two Zigbee bulbs on and off independently inside a shed about 50 feet from the house, using the two lights as Zigbee mesh routers as well as lighting. Turn each light on and off manually using its Home dashboard control.**

For example, a shed may have one wall switch supplying both inside lights and an outside Wyze floodlight camera. The camera needs continuous power, so leaving that switch on also leaves conventional inside lights on around the clock. Replacing the two inside bulbs with Zigbee bulbs allows their light output to be switched off while their electrical supply stays on. The outside camera retains power. The powered bulbs also extend the mesh for the Shed Door alarm sensor added in Example 4. Install and verify the routers before pairing that battery sensor at its final location.

This example uses the existing wiring and fixtures. It does not add camera integration or change mains wiring. Do not put the shared camera circuit on a remotely switched plug, or use a router plug to cut power to both the camera and lights. Turn power off safely when fitting bulbs, then restore it and leave the shared switch on for normal smart control. Confirm the bulbs are compatible with the fixtures and any existing dimmer.

### Adapt this use case and follow it with an AI assistant

Choose the location, number of lights, bulb models, fixture constraints, and any equipment that must retain power. Use individual controls on the Home dashboard for everyday on/off operation. The two router-capable bulbs and 50-foot shed distance are examples; adapt them to your property and verify coverage rather than assuming it.

> Help me adapt the shed-lighting example for [location/distance] using [bulb models and number]. I want independent manual light control from the Home dashboard while [camera or other equipment] retains power. First review compatibility, router support, continuous power, and coverage tests. Then help me pair, name, position, and add dashboard controls, testing one bulb at a time. Preserve the Shed Door alarm contact and its exclusions.

Manual users record these choices and follow the pairing, map, and physical tests below. Add another router only if actual testing shows it is needed.

### Step 1: Identify devices and plan placement

1. Choose two Zigbee bulbs whose exact model documentation confirms router support and compatibility with the fixtures and any existing dimmer. For example, use Philips Hue Essential bulbs.
2. Choose clear names: **Shed Light 1** and **Shed Light 2**, with area **Shed**.
3. Inspect the existing mesh and plan continuously powered fixture locations in the shed. Avoid placing radios behind metal objects where practical. The bulbs must be within usable range of the existing network; two isolated bulbs cannot bridge a gap neither can reach.
4. Plan to leave the shared wall switch on during normal operation, using Home Assistant to control light output.

With AI assistance, ask the assistant to review the existing mesh and help pair each bulb. Manual users can inspect the device pages and ZHA map from component 09. Neither approach should reset the coordinator or create another Zigbee network.

### Step 2: Pair the bulbs and verify their router role

1. Fit the first bulb safely in a suitable fixture near the coordinator, restore power, and follow the exact model's pairing instructions.
2. Open **Settings → Devices & services → Zigbee Home Automation → Add device**, or the coordinator's **Add devices via this device** control. Name the discovered bulb **Shed Light 1** and finish. Repeat separately for **Shed Light 2**.
3. Turn each bulb off and on from its Home Assistant light entity. Verify which physical bulb responds. Test brightness and color temperature where supported.
4. Open the Zigbee visualization and hover over each bulb. Confirm that both report **Router**, not **End Device**. If a bulb reports End Device, it cannot provide the routing role required by this example; check its model documentation and select a router-capable model.
5. Keep both fixtures supplied with electricity, including when their light output is off through Home Assistant.

### Step 3: Move the bulbs to the shed and test connectivity

1. Turn power off safely while moving and fitting the bulbs in their final shed fixtures. Restore the shared supply and leave the wall switch on. Paired bulbs normally retain their network membership; do not reset or pair them again just because they moved.
2. Test **Shed Light 1** and **Shed Light 2** separately from Home Assistant. Confirm both respond at the shed location with the door shut.
3. Inspect the visualization again. Allow time for the mesh and reported links to update, and confirm both bulbs still appear as routers. Do not assume a particular route between them.
4. Turn either bulb off through Home Assistant and check that the outside floodlight camera remains powered and operating.
5. If control fails in the shed, improve router placement and retest. Add another continuously powered router only if the actual coverage requires it. Use the [component 09 interference guidance](09_zigbee_network.md#24-ghz-5-ghz-and-interference) before making network-wide changes.

### Step 4: Add dashboard controls

With AI assistance, ask for two standard light Tile cards using the actual entity IDs. Manual users:

1. Open **Home controls → Home**, enter dashboard edit mode, and add a Tile card or quick-button control for each bulb. Use the display names **Shed Light 1** and **Shed Light 2**.
2. Include the power-toggle control, save, and test each card against the physical bulb. Follow [component 05](05_Custom_Dashboards.md) for dashboard editing.
3. Also keep individual light Tile cards on **Home controls → Lights**. A combined light group can be added later; retain individual controls for testing.
4. Test brightness, color temperature, or colors only where supported. Neither new bulb automatically inherits the earlier light's chime-and-speech automation; adapt component 08 separately if desired.

### Step 5: Test ordinary AI control, if enabled

These are ordinary lights. With component 11's current blacklist approach, they normally become available through the existing AI connection without adding an AI rule for each bulb. Start a fresh search/chat if needed; do not assume the chatbot's memory is current.

1. Activate the Home Assistant connection using the selected chatbot's procedure from component 11.
2. Request the current states of **Shed Light 1** and **Shed Light 2**.
3. Ask it to turn each off and on separately. Confirm physical operation and a fresh Home Assistant state result.
4. Check that the outside camera remains powered. Restore the desired light states.
5. If control is refused, review tool permissions and exposure settings; do not disable the alarm blacklist to troubleshoot ordinary lighting.

### Step 6: Verify coverage and recovery

1. Repeat on/off commands with the shed door shut and devices in their final locations. Check each bulb separately and both together.
2. Inspect the ZHA map for both router-capable bulbs and nearby shed devices. Compare reported links with actual reliability rather than relying on one signal number.
3. Restart the Xubuntu laptop, return to its desktop as required by the existing setup, and repeat dashboard and optional AI control tests.
4. Check the bulbs' documented power-restoration behavior during a controlled power-cycle test. Some bulbs turn on after power returns; choose a supported restoration setting if appropriate and verify the camera recovers too.

**Acceptance check:** both inside lights respond independently and reliably from Home Assistant at the shed location, the camera retains its required supply, each Home dashboard control operates its intended light, and control recovers after restart. If AI is used, verify its actual commands as a separate test. Record outcomes in [test results](../04_test_results.md).

## Example 4: Add additional Alarmo sensors.

### Use case and reason

**Extend the existing alarm with additional sensors**, while keeping normal dashboard control, private-code disarming, phone notifications, and spoken warnings from component 10. For this example, we choose additional door sensors for the **Back Door** and **Shed Door**.

Adapt the example to your own protection needs. Additional **door, window, sound, motion, or radar-based presence sensors** can help make an alarm system more robust. Check that each device integrates with Home Assistant and exposes a suitable entity supported by Alarmo; some devices need an additional integration or helper to provide an alarm-compatible binary state. Choose the appropriate sensor type, arm modes, and delays, and test for unwanted triggers before relying on it. The detailed steps below use door contacts; detection, mounting, and testing procedures differ for other sensor types.

**Please remember to blacklist every new alarm-related sensor from AI access**, including all its associated entities and any new alarm-related helpers, scripts, or automations. Adding a device to Alarmo does not blacklist it automatically. Follow [component 11's exclusion procedure](11_home_assistant_cloud_ai.md#blacklist-alarmo-and-its-associated-entities).

Verify Zigbee coverage at each door before relying on its sensor. Use the existing mesh and the earlier mesh-placement reminder; add or reposition a continuously powered router if needed. Complete Example 3 first when using its shed bulbs as routers for these sensors. Keep both bulbs electrically powered while pairing the Shed Door sensor in its final location; their light output can be off. If an already-paired sensor retains an unreliable connection to the house coordinator, open the nearest bulb’s device page and choose **Device info → three-dot menu beside Reconfigure → Add devices via this device**, then put the sensor into pairing mode without first deleting its existing device. This encourages joining through that bulb, but the sensor chooses its parent and the map may lag behind. A working nearby device alone does not prove a battery sensor will have a reliable parent connection.

These sensors belong to the alarm system. Apply the AI exclusions explicitly, including every sensor entity, before restoring ordinary AI write access. New alarm rules, helpers, or scripts also require review. Do not rely on the words “alarm” or “door” in a display name to create protection.

### Adapt this use case and follow it with an AI assistant

Choose the doors, windows, or areas to monitor, suitable sensor types and models, enabled alarm modes, entry/exit delays, and notification recipients. Back Door and Shed Door are the worked example, not a limit on the types of sensors you can add. Review the alarm exclusions for every added device and its associated entities.

> Help me plan an alarm extension for [doors, windows, or areas and sensor models]. I want [modes, delays, and notifications]. First help me define the behavior, mounting tests, entity-inventory and blacklist steps, and controlled alarm tests. Guide me through protected configuration in the Home Assistant interface; do not bypass the AI blacklist or try real alarm-control commands to test it. Work through one door at a time before the combined tests.

An assistant can explain the steps and help review the plan. Protected alarm configuration must remain in the ordinary Home Assistant interface, with private codes entered by you. Manual users follow the same adapted plan and tests below.

### Step 1: Prepare and contain AI access during pairing

1. Keep Alarmo **Disarmed**. Have the private code available and inform the household before later alarm tests.
2. Identify sensor models, batteries, pairing instructions, permitted mounting gaps, and suitable environmental conditions for the shed.
3. If AI is connected, temporarily enable **HA-MCP → Tools → Read Only Mode** and restart HA-MCP when prompted. Confirm a normally permitted ordinary-device write is refused. This prevents MCP writes while newly paired sensors have not yet been inventoried and blacklisted; it does not hide their readings.
4. If temporary disclosure of sensor information is also unacceptable, disconnect the relevant AI routes during setup using component 11's procedure. Remember that clients can use public or private routes.
5. Perform pairing and alarm configuration through the ordinary Home Assistant interface. Leave the existing protected alarm entities excluded.

### Step 2: Follow component 10 once for each additional door

Reuse the sensor installation and testing directions in [component 10: Alarmo](10_alarmo.md), completing one door before starting the next:

1. **Back Door:** follow [Step 1: Pair the door sensor](10_alarmo.md#step-1-pair-the-door-sensor--before-installing-alarmo), including its dashboard card, tabletop test, temporary positioning, permanent mounting, and repeated open/closed tests. Substitute **Back Door** and its actual entity ID wherever that guide uses Front Door. Then follow [Add the front-door sensor](10_alarmo.md#add-the-front-door-sensor), substituting Back Door, to add it to the existing Alarmo configuration and select its intended modes and delays.
2. **Shed Door:** repeat the same directions for **Shed Door**, using its actual entity ID. Verify coverage and open/closed reports at the final shed location, with the door shut and normal obstructions in place.

Alarmo is already installed: **do not repeat its installation, recreate private codes, or duplicate existing alarm controls, notification actions, or audio automations**. Reuse those working components. Choose each door's entry/exit delays deliberately; they need not be identical if the household's needs differ.

### Step 3: Blacklist each new alarm sensor

Before restoring ordinary AI write access, follow [component 11: Blacklist Alarmo and its associated entities](11_home_assistant_cloud_ai.md#blacklist-alarmo-and-its-associated-entities) for **Back Door**, then **Shed Door**. Inventory and exclude every entity belonging to each sensor, including diagnostics, plus any new alarm-related helpers, scripts, or automations. Preserve the existing exclusions and enforcement settings. Adding the contact to Alarmo does not blacklist it automatically.

Repeat component 11's search/direct-read and non-disruptive refusal checks for the new protected entities. Do not use real arm, disarm, trigger, removal, or sensor-disable commands as AI refusal tests.

### Step 4: Review shared messages and test both additions

1. Keep the existing generic spoken alarm warning. Use Alarmo's `{{open_sensors}}` wildcard with **Names and states** in both entry-delay and triggered notifications, following component 10. Replace any hard-coded Front Door wording so each notification identifies the actual triggering door. Confirm the output during each door's controlled test. Match spoken countdown wording to the configured delay.
2. Follow [component 10, Step 5: Test the complete alarm sequence](10_alarmo.md#step-5-test-the-complete-alarm-sequence) once for **Back Door** and once for **Shed Door**, keeping the other monitored doors closed during each test. Use the ordinary Home Assistant interface and enter private codes yourself. Verify the correct sensor, countdown, phone notifications, repeating alarm audio, and disarming behavior.
3. Retest Front Door so the existing protection is verified too. Repeat the relevant recovery checks after restarting the Xubuntu laptop.
4. Once exclusions and physical tests pass, restore only the everyday AI access deliberately paused in Step 1, following component 11. Verify that ordinary light control works while the new alarm entities remain excluded. Explicit refusal tests do not establish complete isolation from broad administration or indirect paths.

**Acceptance check:** every monitored door works independently in the dashboard and Alarmo; messages and delays match the actual configuration; disarming stops alarm audio; the AI refuses the protected entities while ordinary authorized control still works. Record actual results separately, including tests not yet performed.

## Example 5: Multiple Weather Reports

### Use case and reason

**Before going out, compare the current weather and hourly forecasts for Home and several favorite destinations on one Weather screen.** For example, a household may choose between a beach walk, a coastal outing, and a visit to a park based on the weather. Looking up each place separately takes several steps. Home Assistant can bring the reports together on one dashboard tab so it is easier to decide where to go.

The locations listed below are personal examples selected because they are important to the project author. **Choose locations that are important to you**—places you visit, favorite destinations, or locations where family and friends live. You do not need to use the same places, number of reports, or order.

This optional example adds weather information without requiring additional physical devices. Keep the existing Home weather card on the Home page and reuse its weather entity on the Weather tab alongside forecasts for your chosen locations.

### Adapt this use case and follow it with an AI assistant

Choose your destinations and confirm their map positions before creating forecasts. Places with similar names can be far apart. For example, the listed Waddell Beach is at the coast, rather than the inland Big Basin headquarters. Decide whether to show hourly or daily forecasts and whether the same provider should be used for all locations.

> Help me adapt Multiple Weather Reports for [my destinations]. Inspect the working Home weather provider and reuse its existing entity for the Home panel. Add separate forecasts for the other locations, checking their map positions and approximate elevations. Use current conditions and hourly forecasts in the same style as Home, arranged in the requested order on the Weather tab. Preserve other dashboard views and alarm exclusions. Verify that each entity returns data and that every card displays a forecast; do not label model forecasts as readings from a nearby weather station.

Manual users make the same choices and follow the steps below.

### Step 1: Select the provider and locations

Use the built-in **Meteorologisk institutt (Met.no)** integration, matching the existing Home forecast. It is free and requires no API key. Add a separate service for each destination; each configured location provides a weather entity with current conditions and hourly and daily forecasts. See [Home Assistant's Met.no setup and configuration guide](https://www.home-assistant.io/integrations/met/).

Met.no supplies forecasts for the selected coordinates. This does **not** select a particular nearby physical weather station or install a sensor at the destination. Coastal fog, wind, and temperature can vary over short distances; nearby places may also receive similar model forecasts. If measured station observations are required, choose a provider that explicitly supplies those observations as a separate enhancement.

The table illustrates the author’s chosen locations; it is not a required installation list. Find the coordinates and elevations for your own chosen places. If you choose one of these same destinations, use its approximate example position as a starting point. Elevations are starting estimates in **meters**, not feet; inspect the selected point and adjust them when appropriate. Keep the existing Home location and elevation rather than replacing them with one of the destination coordinates.

| Order and panel label | Latitude | Longitude | Approximate elevation (m) | Location to confirm on the map |
| --- | --- | --- | --- | --- |
| 1. Home | Reuse existing | Reuse existing | Reuse existing | Same location and entity as the Home page |
| 2. Rosicrucian Park | 37.33388 | -121.92262 | 30 | Park beside University Avenue, with its published address at 1660 Park Avenue |
| 3. Santa Cruz Lighthouse | 36.95145 | -122.02670 | 10 | Lighthouse Point / Santa Cruz Surfing Museum |
| 4. Pleasure Point | 36.95972 | -121.97000 | 10 | Pleasure Point coastal neighborhood near Capitola |
| 5. Seacliff State Beach | 36.97134 | -121.91218 | 3 | Beach in Aptos, Santa Cruz County |
| 6. Waddell Beach | 37.09523 | -122.27830 | 12 | Waddell Creek Beach / coastal Rancho del Oso area |
| 7. Pescadero Beach | 37.26217 | -122.41331 | 13 | Pescadero State Beach on the San Mateo coast |

Reference locations: [Santa Cruz Lighthouse](https://www.us-lighthouses.niagara4x4.com/santa-cruz-lighthouse), [Pleasure Point](https://en.wikipedia.org/wiki/Pleasure_Point%2C_California), [Seacliff State Beach](https://www.topozone.com/california/santa-cruz-ca/beach/seacliff-state-beach/), [Waddell Creek Beach](https://www.anyplaceamerica.com/directory/ca/santa-cruz-county-06087/beaches/waddell-creek-beach-1723316/), [Pescadero Beach](https://www.topozone.com/california/san-mateo-ca/beach/pescadero-beach/), and [Rosicrucian Park map](https://mapcarta.com/26609218). Confirm the park identity using its [official location page](https://www.rosicrucianpark.org/location).

### Step 2: Add the destination forecasts

1. Open **Settings → Devices & services → Integrations**. Find **Meteorologisk institutt (Met.no)**. Select **Add service** or add another instance through **Add integration**, depending on the displayed controls.
2. Set your chosen location on the Location map using its verified coordinates. Enter the approximate elevation in meters and submit the form. Do not change Home Assistant's overall Home location to obtain another forecast.
3. Give the new forecast device a recognizable name, such as **Santa Cruz Lighthouse**. A remote destination does not need to be assigned to a room in your house.
4. Open its weather entity and record its actual entity ID. IDs may initially contain coordinates; changing the device's display name need not change that ID. Avoid unnecessary entity-ID renames.
5. Confirm the entity returns current weather and supports an hourly forecast.
6. **Repeat steps 1–5 for each additional location you choose.** Reuse working entries if they already exist rather than creating duplicates.

These are ordinary weather entities, so they do not need alarm blacklisting. With component 11's existing blacklist policy, the weather entities can normally be discovered by AI through the existing MCP connection. No new chatbot installation is needed; other tool and exposure restrictions still apply.

### Step 3: Add the Weather panels

1. Open **Home controls → Weather → Edit dashboard**. Replace an unused Weather placeholder card, if present, while preserving any other weather content you want to keep.
2. Add a **Weather forecast** card for **Home**, selecting the exact weather entity already used on the Home page. Set its card name to **Home**, enable current conditions and the forecast, and select **Hourly**.
3. Add a **Weather forecast** card for one chosen destination, selecting its own weather entity and using a short, recognizable location name as the label. Copy the Home card's display settings. **Repeat this step for each location**, arranging the panels in your preferred order.
4. Use a **Sections** view with a maximum of **two columns**. Put each forecast in its own grid section with a full-width card. This keeps the hourly forecasts readable; smaller screens stack the sections and may require scrolling within the same tab.
5. Save and leave edit mode. Confirm the Home page still shows its original weather panel and the Weather tab contains a report for each location you selected.

For a card's **Show code editor**, the following is an example. Substitute the actual entity ID for your installation:

```yaml
type: weather-forecast
entity: weather.local_weather_2
name: Home
show_current: true
show_forecast: true
forecast_type: hourly
grid_options:
  columns: 12
```

#### Optional: Make the location the main heading

The standard Weather forecast card displays the condition as its large heading and the location beneath it. For a location-first display with the same native icons, temperatures, and hourly forecast, use the small [location-first weather card module](../assets/location-first-weather-card.js). It inherits the built-in card and changes only the heading styles; it requires no HACS installation.

With AI assistance, ask the assistant to register this module as a dashboard resource and change each Weather-tab card type to `custom:location-first-weather-card`, preserving their other settings. Manual users can copy the module into Home Assistant's `/config/www/location-first-weather-card.js`, then register `/local/location-first-weather-card.js?v=1` as a **JavaScript module** under **Settings → Dashboards → Resources** (enable Advanced mode in the profile if necessary). In each weather card's code editor, change only `type: weather-forecast` to `type: custom:location-first-weather-card`.

Refresh each browser or Companion App to load the resource. Verify the location appears above the smaller condition text and forecasts still populate. Long names may be shortened with an ellipsis at narrow widths. This customization depends on the native card's styles, so retest after frontend updates. To revert, change the card types back to `weather-forecast`; their entities and forecast settings remain the same. Bump the resource URL's version when updating a manually hosted copy so clients fetch the new file.

### Step 4: Test the reports

1. Confirm the labels and preferred order for all your chosen locations. Verify each card uses its intended entity; copying a card without changing its entity would show Home weather under the wrong destination name.
2. Compare **Home** on the Weather tab with the Home-page panel. Conditions and hourly forecast should match because both use the same entity.
3. Confirm every destination shows a temperature, a condition, and populated hourly forecast slots, with no Unknown/Unavailable or card errors. Check units and displayed forecast times.
4. Open each destination's integration options and confirm its map point and elevation. Check that similarly named places have not been confused.
5. Refresh the dashboard and inspect it on both the laptop and phone. Check that long location names remain readable and all your location cards can be reached on the Weather tab.
6. After a Home Assistant restart, verify the integrations load and the cards repopulate. Do not repeatedly force-refresh the provider: Met.no normally updates on an approximately hourly schedule. Internet access is required for new data; a displayed value is not proof of a fresh observation.

**Acceptance check:** one Weather tab presents Home and your chosen destinations with readable current conditions and hourly forecasts. Home agrees with its existing panel, each destination uses its own verified location, and all reports return after refresh and restart. No alarm configuration changes are needed.

## Example 6: Temperature and Humidity Sensors

### Use cases and reasons

**Measure temperatures where the conditions matter, rather than relying only on a general weather report.** For many outdoor activities, Example 5's forecasts are sufficient. They do not measure the temperature inside a room or at a particular RV tank or pipe, however. This example has two distinct use cases:

- **RV plumbing:** monitor temperatures at selected tanks and vulnerable plumbing locations to help identify freezing conditions. For example, a home on a California ridge can experience freezing temperatures and even snow despite the region's generally sunny reputation. An RV parked outside can therefore need local measurements that differ from the area's forecast.
- **Indoor comfort:** compare the bedroom and living-room temperatures before getting out of bed. For example, a heater in the living room may leave the bedroom noticeably cooler. Room measurements show the actual difference and help the household decide whether to adjust its normal heating arrangements.

Humidity is useful additional information if the selected sensor provides it; a temperature-only sensor can satisfy a temperature use case. A reading from a room or RV compartment is an air measurement. It is not automatically the temperature of water inside a tank or the coldest section of a pipe. Choose a suitably rated contact or external-probe sensor when that measurement is needed, and follow the manufacturer's attachment instructions. Monitoring alone does not prevent freezing or replace appropriate RV winterization and freeze protection.

**Work through one bedroom sensor below, then repeat the same process for each additional sensor.** Pairing controls, exposed readings, environmental ratings, and mounting requirements vary by model. Use this shared workflow with the correct model-specific instructions rather than assuming every sensor is interchangeable. The guide describes the repeat process; it does not mean that additional sensors have already been installed or tested.

### Adapt this use case and follow it with an AI assistant

Choose the bedroom sensor's exact model, radio protocol, room position, and dashboard location. For the RV, list each measurement point and determine whether you need air, surface, or probe temperature. Check measurement range, cold-weather battery suitability, moisture protection, and radio coverage before selecting equipment. A weather-resistant enclosure must not invalidate the sensor's operating instructions or isolate it from the conditions being measured.

> Help me install one [brand/model] temperature sensor in the bedroom using my existing Home Assistant and Zigbee network. First confirm its compatibility, pairing instructions, and available readings. Help me pair it, name it Bedroom Temperature, assign the Bedroom area, verify a real temperature report, and add temperature and humidity if supported to the Home dashboard with history access. Test it at its final position. Preserve existing devices and alarm exclusions. After this sensor works, explain how to repeat the process for the living room and selected RV measurement points without claiming those installations were performed. Do not add heating control or freeze-alert automations without agreeing on their behavior first.

Manual users make the same choices and follow the steps below. This example uses a compatible Zigbee sensor on the existing ZHA network; another protocol requires its own supported integration before following the naming, dashboard, and placement steps.

### Step 1: Prepare the bedroom sensor

1. Identify the exact model and consult its manufacturer instructions. The worked bedroom example uses a **Shelly BLU H&T ZB**, which measures temperature and humidity and supports Zigbee. Use the **ZB** model, rather than assuming the Bluetooth-only version pairs with ZHA. See [Shelly’s model and pairing instructions](https://kb.shelly.cloud/knowledge-base/shelly-blu-h-t-zb). Confirm compatibility with the installed ZHA version, battery type, operating range, and whether your chosen model provides temperature only or temperature plus humidity. Refer to [component 09](09_zigbee_network.md) and [Home Assistant's ZHA guide](https://www.home-assistant.io/integrations/zha/). Do not assume that a Bluetooth or Wi-Fi sensor can pair with the Zigbee coordinator.
2. Choose a representative bedroom location away from direct sunlight, heating outlets, electronics, open windows, and cold exterior surfaces. Follow the manufacturer's mounting and ventilation requirements.
3. Verify the existing Zigbee network is working and nearby router devices remain powered. Prefer pairing at the intended location when coverage allows. To try joining through a nearby router such as the Hallway Fan plug, open its device page and choose **Device info → three-dot menu beside Reconfigure → Add devices via this device** before activating sensor pairing. The plug relays readings; it does not measure bedroom temperature itself. Battery sensors generally do not extend the mesh themselves.
4. Install the correct battery and remove any battery-isolation tab, following the sensor instructions. Keep other unpaired sensors inactive so the discovered device is unambiguous.

### Step 2: Pair and identify one sensor

1. Open **Settings → Connectivity → Zigbee** and choose **Add device**, or use **Settings → Devices & services → Zigbee Home Automation → Add device** where shown. Reuse the existing coordinator; do not create another Zigbee network.
2. Put only the bedroom sensor into pairing mode using its documented button sequence. For the **Shelly BLU H&T ZB**, press the control button **five times quickly** to start Zigbee pairing; four presses select Bluetooth pairing instead. Start Home Assistant discovery before pressing the button. Wait for discovery and setup to complete. Keep it awake as instructed if setup needs more time.
3. Name the device **Bedroom Temperature** and assign it to the **Bedroom** area. If that area does not exist, create it through the area selector. Record its actual temperature, humidity if supported, and battery entity IDs; device naming does not necessarily rename existing entity IDs.
4. Open the temperature entity and confirm a numeric reading with the expected **°F** or **°C** units. If supported, check humidity in **%** and battery status. Do not substitute battery, signal strength, or a weather entity for the measured temperature.
5. Allow the sensor to acclimate for the manufacturer's recommended period. Battery sensors may report periodically or only after a sufficient change; an unchanged display is not by itself evidence of a failed connection. Do not repeatedly reset a working sensor to force updates.

#### If pairing completes but readings stay Unknown

Check the sensor’s device page, not just its dashboard card. For the Shelly BLU H&T ZB, one brief button press requests a fresh measurement. If temperature, humidity, and battery remain Unknown, open **Reconfigure → Start reconfiguration**, briefly press the sensor button to wake it, and inspect **Show details**. Confirm successful binding and reporting for the temperature, humidity, and power clusters; “complete” alone is not proof that every operation succeeded.

If communication still fails through a router, move the sensor a few feet from the main coordinator and reopen **Add devices via this device** on the coordinator. Press the sensor button five times quickly to rejoin without deleting the existing device. Reconfigure again, waking it with a brief button press during the process. Verify numeric readings before returning it to the bedroom. This comparison helps diagnose connectivity; it does not prove that every router or sensor of the same model is incompatible. Keep existing entity IDs and dashboard controls where possible.

#### Check the reporting settings

In the reconfiguration details, inspect each cluster’s **min/max/change** values. Intervals are in seconds. For the worked sensor, a successful ZHA configuration showed temperature **30 / 900 / 50** and humidity **30 / 900 / 100**: a 30-second minimum, a 15-minute maximum, and reportable changes of **0.5°C (0.9°F)** and **1 percentage point of relative humidity**, respectively. These are the settings observed for this configuration, not guaranteed factory defaults for every firmware version. The manufacturer’s Bluetooth advertising interval is separate from Zigbee reporting.

Keep these reporting settings initially and verify ongoing updates. A steady reading does not imply a report every 30 seconds; threshold-based reports and the maximum interval work together. Changing reporting intervals requires supported Zigbee configuration and an awake device, and shorter intervals may reduce battery life. Do not promise an editable interval control unless the installed integration actually exposes one.

### Step 3: Add the bedroom readings to the Home dashboard

1. Open **Home controls → Home → Edit dashboard**. Add two small **Tile** cards to the beginning of the existing top control section: one for the actual bedroom temperature entity and one for humidity if provided. Use one row and six grid columns for each card to match the existing small controls. An **Entities** card grouping the readings is an alternative layout.
2. Use clear tile names such as **Bedroom Temperature** and **Bedroom Humidity**. Set tapping a tile to **More info** so its history remains accessible. Optionally include battery level or put it on Maintenance. Preserve existing lights, alarm controls, time, and weather panels. Follow [component 05](05_Custom_Dashboards.md) for dashboard editing.
3. Save and leave edit mode. Confirm the displayed values match the device's entity readings. Tap a reading to open its details and history; a newly paired entity needs time to accumulate a useful history.
4. Open the Home dashboard in the phone Companion App and confirm the bedroom reading is accessible before getting out of bed. If remote access is desired, verify the existing route from component 06 separately.

These are ordinary environmental measurements. Under component 11's blacklist policy, supported readings normally become available to the existing AI connection without another chatbot installation. AI use is optional. If a sensor is later used by Alarmo, apply the alarm-related entity exclusions before allowing everyday AI access to it.

### Step 4: Position and test the bedroom sensor

1. Place it temporarily at the chosen bedroom location. Confirm fresh reports reach Home Assistant over its normal reporting interval, including with doors in their usual positions.
2. If a reference thermometer is available, place it alongside the new sensor, allow both to settle, and compare within their stated accuracy. Do not calibrate from a room reading taken elsewhere or from the outdoor forecast. Never heat, freeze, or wet the sensor beyond its ratings to test it.
3. Confirm the Home dashboard and phone show the intended sensor, units, and humidity if supported. Check history after reports have accumulated. If desired, ask the connected AI for the bedroom temperature and compare its answer with Home Assistant; no device-control command is required.
4. Mount or place it permanently using the manufacturer's method, then repeat reception and reading checks. An old plausible numeric value can outlast a failed sensor: review reporting freshness and availability, especially for the later RV use case.
5. After a normal Home Assistant restart, confirm the same entities and dashboard cards return and the sensor resumes reporting within its expected interval without re-pairing.

**Acceptance check:** the bedroom sensor reports plausible measured temperature, humidity if supported, and usable history from its final location; the Home dashboard and phone display the correct entities, and reporting resumes after restart. Record actual test results separately.

### Step 5: Repeat for the living room and RV

Repeat **Steps 1–4 for each additional sensor**, completing one before activating the next. Use descriptive device names, suitable areas, and dashboard labels, for example **Living Room Temperature**, **RV Fresh Water Tank Temperature**, and **RV Plumbing Compartment Temperature**. These names are examples, not confirmation that those sensors exist. A sensor near a tank should be labeled as a nearby air measurement unless its installation actually measures the tank surface or contents.

For each RV point, confirm the sensor or probe is suitable for the actual temperature, rain, condensation, and installation conditions. Follow its attachment instructions without drilling or modifying tanks or plumbing. Place the transmitter where it can communicate reliably; metal RV bodies and closed compartments can reduce range. Check reports at the final parking position with compartments and doors closed. Do not assume the house or shed's mesh automatically reaches every RV compartment.

Add one clearly labeled dashboard card or group of readings per location. Compare the indoor rooms side by side; keep RV points distinguishable from room temperatures and weather forecasts. A temperature-only probe should not acquire a humidity row copied from a different sensor. Review battery condition and reporting freshness for every installed device.

### Optional: Set a freeze-warning temperature alarm

A local freeze warning is useful where cold can cause damage. In gardening, for example, frost-sensitive grape growth may need protection; the relevant temperature and vulnerability depend on the plant and growth stage. For plumbing, an RV parked outside can have exposed pipes or compartments that get colder than the house. Use a sensor at the vulnerable location rather than assuming the regional forecast represents it. The warning provides time to act; it does not heat pipes or protect plants by itself.

**Worked behavior:** monitor one selected RV plumbing temperature sensor. At a valid reading **less than or equal to 34°F**, latch a warning, play **three high beeps**, then use Piper to say **“The temperature is approaching freezing in the RV plumbing.”** Repeat the complete beep-and-speech warning every minute until someone uses **Reset RV Freeze Warning**. A warmer reading alone does not silence a latched warning. This environmental warning uses Home Assistant automations; it does not require adding the sensor to Alarmo.

Decide the reset/rearm behavior before implementation. A useful starting policy is to acknowledge the current cold spell: Reset silences it, and automatic detection rearms only after a valid reading **above 36°F**, followed by a later fall to **34°F or below**. The two-degree gap prevents an acknowledged warning immediately restarting while still cold. A manual **Rearm RV Freeze Warning** control can be added if a reminder is wanted before conditions recover. Reset acknowledges the warning; it does not certify that the plumbing is safe.

#### Follow this optional section with an AI assistant

> Help me add three [brand/model] Zigbee temperature sensors one at a time, preserving my existing network, dashboard, and alarm exclusions. Pair and verify each sensor's readings before moving to the next. On [selected RV plumbing temperature entity], implement an inclusive threshold of 34°F or below. Play the existing three-high-beep chime, then Piper saying “The temperature is approaching freezing in the RV plumbing.” Repeat every minute until I reset it from the dashboard. Confirm the cold-spell acknowledgment and rearm policy before implementing it. Preserve the latch across Home Assistant restarts, handle invalid readings without converting them to zero, and test without altering real sensor states. Keep this warning separate from Alarmo and coordinate use of the shared speaker.

#### Step 1: Add three sensors, one at a time

1. Follow Example 6 Steps 1–4 once for each new sensor. The pictured example is an **eMylo ZTH13-3.0**, labeled **Zigbee 3.0**, using **two AAA batteries**. It has a different pairing control from the Shelly bedroom sensor: follow its own manual, holding its recessed reset/pairing button until the connection symbol flashes. Do not use the Shelly five-press sequence for this model. Start ZHA discovery before activating pairing.
2. Keep the other two new sensors inactive while identifying the first. Give each a unique location name, record its actual temperature/humidity entity IDs, and label the physical sensor so similar units do not get confused. Examples are **RV Plumbing**, **Outdoor**, and **Shed Temperature**; choose names matching the actual installation. To change the displayed units on this eMylo model, press the recessed button twice quickly; holding it starts pairing instead. Home Assistant's entity units are configured separately, so check both displays.
3. Confirm numeric temperature and humidity readings, correct units, reporting intervals, and battery status where exposed. Then temporarily position and test each unit at its final location, including with RV doors and compartments closed. Verify its operating range and weather rating against the actual conditions. These units measure nearby air unless their documented sensing arrangement says otherwise; do not treat a carrying cord as a temperature probe.
4. Add clearly named temperature and humidity Tiles to the Home dashboard, with More info/history access. Repeat for all three sensors, but select just **one actual temperature entity** for the worked warning. Expanding the alarm to more locations requires distinct wording and an explicit choice about independent resets.

#### Step 2: Reuse and check the sound components

Reuse Piper and the MPD speaker from [component 08](08_home_assistant_text_to_speech.md), plus the **alarm-three-beeps** playlist created in [component 10](10_alarmo.md#create-the-three-high-beep-alarm-sound). If the playlist does not yet exist, follow component 10's three-beep file creation steps without reinstalling Alarmo. Keep the freeze announcement in its own script; the intrusion-alarm script has different wording and repetition rules.

Preview a single cycle at an appropriate volume: play the three-beep playlist once, wait for it to finish, then call **Text-to-speech: Speak** with Piper, the existing MPD player, and the exact message above. Confirm audible order. Use a bounded wait or the verified clip duration before speech so it does not interrupt the beeps. Do not substitute the rising porch chime. Coordinate the shared player so a repeating freeze message does not replace an intrusion-alarm announcement; defer freeze audio during entry reminders or a sounding intrusion alarm, then resume while its freeze latch remains active.

#### Step 3: Create the threshold, latch, and reset controls

For the exact helper fields, script and automation YAML, and dashboard reset control, follow the [RV freeze-warning configuration](../examples/rv_freeze_warning.md). Create helpers first, then scripts, then automations. Substitute your verified entity IDs throughout. The following steps explain the behavior to check.

1. Verify the selected entity reports **°F**. If it reports **°C**, either change its displayed unit through the supported entity setting and verify its actual state unit, or use the equivalent **1.111…°C** threshold consistently. Never compare a Celsius value directly with 34.
2. Create a UI **Template → Binary sensor** helper named **RV Freeze Condition** that is true only when the selected temperature is numeric and **≤34°F**. Use an availability expression that is false for Unknown, Unavailable, or nonnumeric values. A native Numeric state **below 34** is strictly less than 34 and would miss equality; do not silently replace the inclusive comparison. Templates are appropriate here for the exact inclusive condition. An invalid reading must not become `0°F` through a default conversion.
3. Create Toggle helpers **RV Freeze Warning Active** and **RV Freeze Warning Acknowledged**, initially off, and a **Timer** helper **RV Freeze Repeat** with duration **00:01:00**. Let the toggles restore their values after restart. Active is the latched warning; Acknowledged suppresses a new warning during the same cold spell under the agreed rearm policy.
4. Create a detector automation responding to changes in the freeze condition and source reading, Home Assistant startup, and periodic reconciliation. If the source has a valid cold reading, Acknowledged is off, and Active is off, turn Active on. Recheck the actual inclusive source comparison before latching so a briefly stale helper state cannot trigger during a rapid warm-up. Treat first valid cold readings after startup/reconnection as meaningful; a crossing-only rule can miss a sensor that is already cold when the system starts. Do not clear Active merely because the sensor warms or becomes unavailable.
5. Create **Reset RV Freeze Warning** as a script. Set the acknowledgment according to the agreed policy, turn Active off, cancel the repeat timer, and stop only the freeze-warning script. If it is still cold, in the rearm band, or unknown, leave the cold spell acknowledged. Clear acknowledgment automatically only after a valid reading above **36°F**. An utterance already playing may finish; do not globally stop the shared MPD player and accidentally silence Alarmo.
6. Add an Active status Tile and a clearly labeled **Reset RV Freeze Warning** button next to the RV readings. Show acknowledgment status so a silenced warning cannot be mistaken for normal temperature. Keep temperature measurements visible after reset.

#### Step 4: Repeat until reset and recover after restart

When Active turns on, start one warning cycle immediately. At the start of the cycle, start/restart the **one-minute timer**, then play three beeps and the spoken message in sequence. When the timer finishes, run another cycle only if Active is still on. Use a single-run guard to prevent overlapping speech. A cycle should finish within a minute; if synthesis or playback takes longer, skip overlapping starts and record that audible timing can slip.

On Home Assistant startup, after helpers restore, restart the warning cycle if Active is on. This resumes a latched warning even if temperature has since recovered; the user still needs to reset it. Reset cancels future cycles. Also reconcile after automation reload or speaker recovery so an active latch is not left with an idle timer. Check Active again immediately before playback to avoid starting another message after a reset. Sensor unavailability must neither produce a false freeze trigger nor clear an existing warning. Add a separately worded stale/unavailable-sensor notification if reliable remote monitoring requires it.

This uses a one-minute timer for start-to-start repetition rather than adding a one-minute delay after speech, which would lengthen each cycle by the playback time. Neither warnings nor timers run while the laptop is off. A battery sensor's reporting interval and radio connectivity also limit how quickly Home Assistant can detect cold; “repeat every minute” does not mean the sensor measures or reports every minute.

#### Step 5: Test and restore the real threshold

1. Verify the actual sensor's readings and units, then preview one beep-and-speech cycle. Confirm the exact wording and three beeps. Keep the intrusion alarm disarmed during audio testing.
2. Test logic with a temporary **Number** helper as the test input, without changing the real sensor state. Exercise **35°F** (no new warning), **34°F** (warning), and **33°F** (warning). Confirm equality works and continued low readings do not create overlapping loops.
3. Listen for at least two complete cycles about one minute apart. Reset while still cold; verify future cycles stop. Test warming to above 36°F and cooling again to verify the agreed rearm behavior. Verify warming alone leaves a latched warning active until reset.
4. Test restart recovery with a latched test warning, plus reset persistence and invalid/unavailable input behavior. Check speaker recovery and the chosen intrusion-audio priority. Record observed results rather than assuming a successful save proves audible behavior.
5. Restore the **actual RV sensor** and **34°F inclusive threshold**, remove or disable test controls, reset any test latch, and verify the saved source and units. Confirm dashboard readings and reporting at the final location. Do not leave a room-temperature test threshold or test helper connected to the live detector.

**Acceptance check:** a valid reading at or below 34°F latches the RV warning; each cycle plays three beeps followed by the exact spoken message; cycles repeat about once per minute until reset; reset, rearming, and restart behavior match the agreed policy. Gardening can reuse this pattern with a suitable sensor location, plant-specific threshold, and clearly different announcement.

## Installation and test checklist

Use the rows that apply; skip examples you did not install.

| Check | Expected result | Your result/date |
| --- | --- | --- |
| Use case and classification | Intended behavior and ordinary/alarm role identified | |
| Porch motion lighting and speech | Motion announces at any brightness; below 30 lux it starts five-minute lighting, with retriggering | |
| Hallway Fan schedule | Correct daily on/off times, midnight handling, and restart/recovery behavior | |
| Multiple Weather Reports | All chosen locations show current conditions and hourly forecasts; Home matches its original panel | |
| Temperature and Humidity Sensors | Bedroom readings, units, history, final placement, phone display, and restart reporting checked; repeat per additional sensor | |
| Optional RV freeze warning | Inclusive 34°F threshold, three beeps and speech, one-minute repetition, reset/rearm and restart behavior verified | |
| Mesh placement | Both shed bulbs report Router, remain electrically powered, and support reliable shed operation | |
| Shed Light 1 and Shed Light 2 | Independent on/off control with the outside camera still powered | |
| Ordinary AI control, if enabled | New lights discovered and physically controlled under the chosen policy | |
| Back Door and Shed Door mounting | Temporary and permanent open/closed tests pass | |
| Expanded AI blacklist | All new alarm entities excluded and direct requests refused | |
| Alarm modes and messages | Each door independently produces the intended countdown and notifications | |
| Repeating alarm and disarming | Beeps/speech repeat while triggered and stop when disarmed | |
| Restart recovery | Dashboard, mesh, alarm, audio, and exclusions retested | |

## Troubleshooting and maintenance

- **Porch control fails away from home:** test the Companion App VPN route and optional cloud AI route separately using components 06 and 11; check fixture power and Wi-Fi reception.
- **Fan misses its timetable:** check the helper blocks, midnight/day boundaries, time zone, automation enabled state, and startup/recovery triggers. Run its actions after editing hours and retest the physical fan.
- **Shed device unreliable:** verify continuous power, final placement, environmental suitability, mesh links, and actual operation. Add or move a router where it can reach both sides of the weak link; do not reset the entire Zigbee network as a first step.
- **Bulb unavailable after using the wall switch:** restore its mains supply. Smart off leaves the radio powered; cutting the shared circuit also affects the camera.
- **AI cannot discover an ordinary bulb:** check the Home Assistant entity, chosen access policy, and a fresh tool search. Keep alarm exclusions intact.
- **AI can access a new alarm entity:** keep AI writes restricted or disconnect the affected route, correct the inventory and enforced list, then repeat the component 11 tests before restoring everyday access.
- **Weather panel empty or incorrect:** check the selected entity, map coordinates, elevation in meters, hourly forecast support, provider connectivity, and time of the latest data. Similar nearby forecasts do not necessarily mean the wrong location was selected.
- **Temperature reading stale or implausible:** check the actual sensor entity, units, battery, placement, expected reporting interval, and communication at the final location. Allow acclimation and compare with a nearby reference before applying calibration. Check outdoor/probe ratings separately from indoor suitability.
- **Wrong door mentioned:** inspect hard-coded messages and the actual `{{open_sensors}}` output. Keep generic spoken alarm wording unless sensor-specific speech is deliberately configured and tested.

Review permissions whenever a device is renamed, replaced, repurposed for alarm use, or used to power infrastructure. Preserve the ordinary Home Assistant interface as the maintenance path. Add future examples using the same sequence: **use case → device classification → connectivity → installation → configuration → physical tests → access tests → restart checks**.

## Future Expansion

Home automation can become a never-ending project: there is always another device, integration, or clever automation to try. Let **use cases that solve real problems** guide future expansion. Before adding something, describe the problem, who experiences it, and how the change will make daily life easier. If the existing arrangement already works well, leaving it alone can be the best choice. Automating something simply because you can adds cost, maintenance, and possible frustration without necessarily improving the home.

It is easy to fall into what hobbyists jokingly call **Gear Acquisition Syndrome**: buying more equipment and spending more time configuring it than enjoying the benefits. When the project consumes household time, attention, or money, it can strain relationships. An elaborate setup can also make ordinary tasks difficult for other people if they need a particular phone, voice command, or explanation from its creator just to operate the home. For a humorous take on taking home automation too far, see [this video suggested as an example](https://youtu.be/xXc0Fvdgyfg).

Plan changes with the people who live in the home. Keep familiar, accessible controls and a practical manual alternative wherever possible, explain any switches that must remain powered, and make it easy to override an automation. Agree on the benefit, budget, and expected behavior before buying equipment. Add one useful improvement at a time, check that everyone can use it comfortably, and simplify or remove anything that creates more problems than it solves. A successful home automation system should serve the household and leave room for life beyond the project.
