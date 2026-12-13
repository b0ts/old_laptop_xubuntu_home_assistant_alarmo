# 9. Set up the Zigbee network

## Goal and why we chose this setup

Zigbee is a low-power wireless technology used by many smart-home lights, plugs, switches, and sensors. A **coordinator**—often a USB dongle—connects a Zigbee network to Home Assistant. Many powered Zigbee devices can also relay messages for other devices, forming a mesh; battery-powered sensors generally do not relay messages.

We plan to use Zigbee to connect a smart plug controlling a fan and, in the next component, a front-door sensor to Home Assistant for our proof of concept. The coordinator and local Zigbee network can operate without relying on a cloud service for each device, though particular integrations and other services may have their own requirements. See [Home Assistant's Zigbee overview](https://www.home-assistant.io/connectivity/zigbee/).

Our initial candidate is Home Assistant's built-in **Zigbee Home Automation (ZHA)** integration. We will confirm the coordinator model, firmware, and compatibility before choosing the exact configuration. Home Assistant Container may require the coordinator's serial device to be explicitly passed into the container. This guide uses a smart plug and fan as the first device test.

## Zigbee mesh: a smart plug can also extend coverage

A Zigbee smart plug that supports **router** operation has two roles: it switches power to an appliance, such as our fan, and relays Zigbee messages for other devices. This relay role is often called a **mesh repeater** or range extender. Most mains-powered Zigbee devices route messages, but confirm the actual plug's capabilities. Keep the plug supplied with mains power; switching its controlled outlet off normally leaves its Zigbee radio and routing active. Unplugging it removes that relay from the network. See [Home Assistant's explanation of Zigbee routers and end devices](https://www.home-assistant.io/connectivity/zigbee/).

Battery-operated motion detectors and door sensors generally conserve energy by sleeping and do not repeat other devices' messages. They can benefit from a nearby powered router rather than needing a direct link to the coordinator. All devices must join the **same Zigbee network**; these plugs extend Zigbee coverage, not Wi-Fi coverage.

For example, a battery-powered motion detector in a shed about **50 feet from the house** might not reliably reach the house directly. A possible arrangement is:

**Coordinator in house ↔ router-capable plug near the shed-facing side of the house ↔ router-capable plug in the shed ↔ battery motion detector in the shed**

The two plugs can provide intermediate links while the detector communicates with a nearby parent router. This illustrates a possible mesh route, not a fixed route you can assume devices will select or a guarantee of 50-foot coverage. Walls, metal siding, interference, placement, and the devices themselves affect each link. Both plugs need continuous mains power, and each hop must have reliable radio reception. Add and test the powered routers first, then pair/test the sensor at its intended location. Verify repeated motion reports with the shed door closed and under normal operating conditions before relying on it. Consult the [ZHA mesh guidance](https://www.home-assistant.io/integrations/zha/).

### View and use the ZHA network map

Open **Settings → Connectivity → Zigbee → Show map**. This is the navigation path verified on our installation. The built-in visualization requires no additional dashboard card or community integration. It shows the Zigbee network's reported connections, not a floor plan or the physical positions of devices. See [ZHA's network visualization guidance](https://www.home-assistant.io/integrations/zha/#visualization-of-the-zigbee-network-topology-and-device-links).

Use the map's device details and legend to distinguish:

- **Coordinator:** the USB adapter connected to the Xubuntu laptop that manages the network.
- **Routers:** powered devices capable of relaying messages, such as the router-capable Hallway Fan smart plug. These form the mesh's intermediate links.
- **End devices:** devices that do not relay messages, commonly battery-operated motion detectors and door sensors. They communicate through a parent coordinator or router.

Inspect the reported links to see which devices have connections to the coordinator and which have connections through other routers. This can help you understand a possible multi-hop route, such as the house plug → shed plug → shed motion detector example above. The map is not a live trace of every message: neighbor links do not prove that every command follows that exact route, and routes can change.

Look at any displayed **link quality (LQI)** and **signal strength (RSSI)** values alongside actual device behavior. Lower LQI or more negative RSSI can suggest a weaker connection, but reporting varies by device and stack; there is no single pass/fail number that applies to every link. Repeated missed sensor reports, unavailable devices, or delayed commands provide additional evidence to investigate.

If a distant device has weak or unreliable connections, consider placing another router-capable smart plug **between the reliable part of the mesh and the problem area**, where it can still reach an existing router. For a shed, inspect the house-to-shed link as well as the sensor's nearby parent connection. A plug placed only at an unreachable endpoint cannot bridge a gap it cannot itself communicate across. Keep the added plug continuously powered, allow the map time to update, and repeat real device tests in the final locations to assess improvement.

**Map limitations:** battery devices sleep, some devices omit neighbor information, and topology data can be incomplete or stale. A missing line does not by itself mean a working sensor is disconnected. Check its actual state changes before resetting or re-pairing anything. Use the map to guide placement and troubleshooting, then verify coverage through repeated operation.

## 2.4 GHz, 5 GHz, and interference

The Zigbee mesh used in this project operates at **2.4 GHz**. It is a separate network from Wi-Fi, but shares radio spectrum with 2.4 GHz Wi-Fi and other systems. Overlapping activity can interfere with messages, causing unreliable pairing, delayed responses, or unavailable devices. A 5 GHz Wi-Fi connection uses a different band; changing the laptop's Wi-Fi to 5 GHz does not change Zigbee's frequency. See [ZHA's interference guidance](https://www.home-assistant.io/integrations/zha/).

Where supported and reception is good, moving higher-traffic devices to **5 GHz Wi-Fi** can reduce competing activity in the 2.4 GHz band. Generally, 2.4 GHz reaches farther and penetrates walls better, while 5 GHz can offer more capacity over shorter distances. Keep 2.4 GHz Wi-Fi available for devices that require it, including the Wi-Fi bulb used earlier in this project. The two Wi-Fi bands can coexist on the same home network.

**Example from the owner's home:** to improve coexistence, the owner changed compatible Sonos speakers from their 2.4 GHz Sonos mesh network to 5 GHz Wi-Fi, and moved some newer, dual-band Wyze cameras from 2.4 GHz to 5 GHz. The owner reported that these changes helped the systems work well together. This is an installation-specific example, not a requirement for every home: check [Sonos Wi-Fi compatibility](https://support.sonos.com/en-ca/article/supported-wifi-modes-and-security-standards-for-sonos-products) and [Wyze's supported 5 GHz devices](https://support.wyze.com/hc/en-us/articles/24705706207643-Which-Wyze-devices-work-with-5-GHz-networks). Newer does not automatically mean dual-band, and some speaker configurations have additional wireless requirements.

For troubleshooting, keep the Zigbee coordinator away from the Wi-Fi router and USB 3 equipment using its extension cable. Review Wi-Fi and Zigbee channel overlap, make one change at a time, and repeat device tests in their final locations. Changing an established Zigbee channel may require device recovery or re-pairing, so check the integration's instructions before doing it.

## Follow the guide with an AI assistant

You can follow the steps manually or use an assistant to guide you. Provide the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md), this document, and the Home Assistant setup details. For example:

> Help me identify my Zigbee coordinator, connect it to my Xubuntu laptop, configure a compatible Home Assistant integration, pair a Zigbee smart plug, and test turning a connected fan on and off. Work one step at a time and record the actual results.

An assistant with authorized SSH access can inspect the computer and prepare configuration changes, but you will need to connect the hardware and may need to enter an administrator password or use the Home Assistant interface. Do not flash firmware, reset an existing Zigbee network, or replace an existing configuration until you understand the consequences and have preserved anything you need. Never share network keys, passwords or private configuration in chat.

## Additional video guides

For additional information and demonstrations, search YouTube for [zigbee dongle plus mg24](https://www.youtube.com/results?search_query=zigbee+dongle+plus+mg24). Check the exact model and firmware in any video: a similar name or an MG24 radio chip does not establish that the instructions apply to your coordinator.

## What you need

Follow this guide on your **Xubuntu laptop**. There is one installation and test sequence; repeating it on a second computer is not required. The same workflow applies to supported Xubuntu hardware running the Home Assistant Container setup from component 04.

- A working [Home Assistant installation](04_home_assistant.md), with access to its dashboard.
- A compatible Zigbee coordinator, its model information, and a data-capable USB connection to the Xubuntu laptop. A USB extension cable can help place the radio away from USB 3 devices and other sources of interference.
- One compatible **Zigbee smart plug** rated by its manufacturer for the fan's motor load, voltage, and startup current. A general resistive-load rating alone does not establish motor suitability.
- A fan with a physical switch that can remain on and resumes running when power is restored. Verify this behavior before using the smart plug; fans with electronic controls may require another button press. The plug provides power on/off, not fan-speed control.
- The front-door sensor will be added in component 10 after the network works.
- Local or remote administrator access to the Xubuntu laptop if the Home Assistant container needs to be changed.

## Step 1: Identify and connect the coordinator

1. Find the exact manufacturer and model on the dongle or its packaging. Note any firmware or mode information supplied with it; do not assume the chipset alone identifies the product.
2. Connect its antenna if applicable, then connect it to a data-capable USB port on the computer. Use an extension cable if available to move it away from the computer and other radio interference.
3. Check that the computer detects it. From the Xubuntu laptop’s terminal, `lsusb` shows USB devices and `ls -l /dev/serial/by-id/` may show a stable serial-device link. An authorized assistant can perform the same checks over SSH. The exact device name depends on the hardware.

**Basic check:** The coordinator appears in the USB and, where applicable, serial-device listings. If it does not, check the cable, port, and model documentation before proceeding.

## Step 2: Make the coordinator available to Home Assistant

Home Assistant Container cannot automatically use every device attached to the Xubuntu laptop. We need to pass the coordinator's serial device into the container. Use the stable `/dev/serial/by-id/` link found in Step 1; its full name is unique to your device. See [Home Assistant Container device access](https://www.home-assistant.io/installation/generic-x86-64/).

### Manual path

1. On the Xubuntu laptop, find the coordinator's exact link with `ls -l /dev/serial/by-id/`. Confirm it is the intended dongle. Keep the link handy; do not copy our device's identifier.
2. Open `~/homeassistant/compose.yaml` in a text editor. Under the existing `homeassistant` service, add a `devices` section at the same indentation level as `volumes` and `environment`. Replace the example host path with **your exact link**:

   ```yaml
       devices:
         - /dev/serial/by-id/YOUR_COORDINATOR_LINK:/dev/ttyUSB0
   ```

   The path before the colon identifies the host device; `/dev/ttyUSB0` after the colon is its name inside this container. Ensure there is only one `devices` section, retain existing settings, and use spaces for YAML indentation. This grants access to the specific device rather than enabling full privileged mode.
3. Save the file. From the Xubuntu laptop, validate and apply it:

   ```bash
   cd ~/homeassistant
   docker compose config --quiet
   sudo docker compose up -d
   ```

   Enter the Xubuntu laptop’s administrator password directly in Terminal if prompted. Fix any validation errors before applying the configuration. Recreating the container briefly interrupts Home Assistant; the mounted configuration directory remains in place.

### AI-assisted path

Ask an assistant with authorized SSH access to identify the coordinator, inspect the existing Compose file, add a mapping for the exact device, and validate the configuration. If the assistant cannot enter administrator credentials, run its supplied command from your development computer's Terminal and enter the computer password there. Verify your username, address, and Compose directory; they may differ from ours.

## Step 3: Configure the Zigbee integration

1. Open **Settings → Devices & services** in Home Assistant on the Xubuntu laptop.
2. If the coordinator is discovered, select **Add** and confirm setup. Otherwise select **Add integration → Zigbee Home Automation (ZHA)** and follow the prompts for the actual adapter and mapped serial port.
3. For a new network, choose **Set up automatically** when offered. Follow the adapter-specific prompts; keep an existing network if it already serves devices.
4. Complete the name and optional area assignment. Open the coordinator's device page and find **Add devices via this device** (or ZHA's equivalent add-device control).

The previously used coordinator was a **SONOFF Dongle Plus MG24**, identified by the [manufacturer as Dongle-PMG24](https://dongle.sonoff.tech/guide/dongle-pmg24/introduction-dongle-pmg24/). Confirm your actual model and firmware rather than assuming another adapter has the same screens. See the [ZHA documentation](https://www.home-assistant.io/integrations/zha/).

**Basic check:** Home Assistant reports a working coordinator and Zigbee network. The smart-plug test below verifies device communication.

## Step 4: Pair the smart plug

1. Check the plug's exact model and manufacturer pairing instructions. Keep the fan disconnected while pairing and initially testing the plug.
2. Put the smart plug in a suitable outlet near the coordinator.
3. Open the coordinator's device page and select **Add devices via this device** to start searching.
4. Put the plug into pairing mode using its own instructions. Button-hold durations and reset sequences vary; do not reset a previously paired plug unless you intend to remove its existing pairing.
5. When the device is ready, name it **Hallway Fan**, assign an optional room, and finish setup.
6. Identify its controllable outlet entity. A smart plug commonly appears as a **switch**, so use its actual entity and control rather than looking only under **Overview → Lights**. If it exposes several entities, distinguish the outlet switch from diagnostic settings.
7. With no fan attached, test the outlet switch off and on using Home Assistant. Check the plug's relay/indicator where provided, then leave it **off**.

**Basic check:** The smart plug is paired and its outlet switch responds in Home Assistant. Do not claim a successful fan test until the next step passes.

## Step 5: Connect and test the fan

1. Verify the fan operates normally, and that it resumes operation when power is restored with its physical switch left on. Confirm the smart plug is suitable for this fan's motor load.
2. Set the smart plug **off**, connect the fan to it, and leave the fan's physical control at the desired on/speed setting. Keep the fan clear of obstructions.
3. In Home Assistant, turn **Hallway Fan on**. Confirm the fan actually starts.
4. Turn **Hallway Fan off**. Confirm the fan stops after its blades coast to rest.
5. Repeat both directions from the device control and your normal dashboard. If needed, add a standard Tile card for the plug to the **Home controls** dashboard's Home or existing Lights view; no custom card is required. The view name does not change the plug's switch entity type.
6. Restart Home Assistant, wait for ZHA and the plug to become available, and repeat on/off. Restart the Xubuntu laptop and repeat to verify the coordinator mapping and services recover.
7. Review the plug's power-restoration behavior in its supported settings or manufacturer instructions. Test any mains interruption deliberately with the fan clear and attended; do not assume the outlet returns off after a power failure.

**Acceptance check:** Home Assistant reliably starts and stops the fan through the smart plug, including after restart. Brightness, color, and speed-control tests do not apply to this on/off plug. Existing Wi-Fi light chime/speech automations do not automatically apply to the new switch; adding fan announcements is a separate optional automation.

## Additional functionality

Some smart plugs provide more than simple on/off switching, such as power measurement, energy totals, or adjustable indicator LEDs. Which features appear in Home Assistant depends on the plug, firmware, and integration. A feature can exist on the plug without being exposed through its Zigbee integration.

### Power consumption and history in Home controls

Our **Shelly Plug US Gen4** exposes power in **watts (W)**, current, voltage, and accumulated energy in **kilowatt-hours (kWh)** through ZHA. Watts show the appliance's current power use; kilowatt-hours measure energy used over time. A separate power tile makes the reading visible alongside the fan's on/off control.

With AI assistance, ask the assistant to identify the plug's actual switch and power entities, add standard Tile cards to **Home controls → Home**, and verify the saved configuration. For manual setup:

1. Open **Settings → Devices & services → Devices → Hallway Fan** and identify its **Power** sensor. Use the sensor reporting **W**, rather than the energy total reporting kWh.
2. Open **Home controls → Home**, enter dashboard edit mode, and add a standard **Tile** card for that sensor.
3. Name the card **Hallway Fan power**, use a lightning icon if desired, and place it near the **Hallway Fan** switch tile. Save and finish editing. The switch tile can use a fan icon and toggle action; the power tile should open its sensor details when tapped.
4. Turn the fan on, allow time for reporting, and check the wattage. Turn it off and check that the reading returns to approximately zero.
5. Tap **Hallway Fan power** to open the sensor's details and recorded power history. History needs recording enabled for that entity and time to collect readings; a new sensor may initially have little history.

In this installation, the power entity was `sensor.shelly_plug_us_power`; use the actual entity on your installation. The owner observed **7.3 W** while the fan was running and confirmed that tapping the tile opened its power history.

### Settings accessed directly through the plug's Wi-Fi dashboard

Some settings require the manufacturer's own local configuration interface. Our plug's green indicator was too bright for the home, but LED brightness was not exposed as a Home Assistant entity in the tested ZHA integration. We temporarily enabled the Shelly's Wi-Fi setup access point, connected an iPhone directly to it, and used the plug's embedded dashboard to reduce brightness to **1%**. This changes the indicator LED, not the power or speed supplied to the fan.

For this **Shelly Plug US Gen4**, follow its [printed user guide](https://kb.shelly.cloud/__attachments/391315459/Shelly%20Plug%20US%20Gen4%20printed%20user%20and%20safety%20guide.pdf?inst-v=76d5f18b-82c8-40e5-97a5-1946f68b6620) and [LED configuration reference](https://shelly-api-docs.shelly.cloud/gen2/Devices/Gen4/ShellyPlugUSG4/). These button timings and network details are model-specific:

1. Turn the fan off and disconnect it from the smart plug. Unplug the Shelly, then plug it back in.
2. **Within one minute of powering it**, hold the control button for **five seconds**, then release to activate its setup access point. Do not hold for ten seconds or use five rapid presses: those are different operations and are not needed for LED adjustment.
3. On the iPhone, open **Settings → Wi-Fi** and join **ShellyPlugUSG4-…**. A no-internet warning is expected. This temporary setup connection is separate from joining the plug to your router's Wi-Fi.
4. Open Safari at **http://192.168.33.1** to access the plug's local dashboard. Find its LED/indicator settings, lower brightness, and save. The owner found **1%** sufficient; choose a level appropriate to your home. Menu labels can differ by firmware.
5. Before leaving the plug's dashboard, check its **Zigbee** setting. In our test, Home Assistant control stopped during this setup process. Enabling the **Zigbee checkbox** in the Wi-Fi dashboard restored the existing Zigbee connection and stopped the plug broadcasting its setup Wi-Fi network. No re-pairing was needed.
6. Reconnect the iPhone to the normal home Wi-Fi if it does not return automatically. Reconnect the fan with its mechanical switch left on, then test **Hallway Fan** off/on and the power reading from Home Assistant. Confirm the dimmed indicator remains acceptable.

Do not assume that visible setup Wi-Fi always means Zigbee is disabled: Shelly supports Wi-Fi and Zigbee functionality, and behavior depends on its profile and settings. The checkbox change above records the recovery that worked in this installation. If control fails, check Zigbee's enabled/joined status in the local dashboard before resetting the plug. An old on/off state displayed in Home Assistant does not establish that the device is currently responding.

## Troubleshooting and maintenance

If the coordinator is not detected, first check its USB connection, extension cable, device path, and compatibility. If Home Assistant cannot access it, check the container mapping and permissions. For unreliable pairing, check distance and radio interference. Consult the [ZHA troubleshooting guidance](https://www.home-assistant.io/integrations/zha/) for model-specific steps. Record verified fixes rather than assuming a firmware update is needed.

Document the coordinator model, firmware, configuration, and a tested backup and recovery plan before relying on the alarm system. Keep network keys and other secrets outside this repository.

## Phone access and later alerts

The coordinator and smart-plug pairing steps above can be performed from the computer's browser; a phone app is not required for Zigbee itself. To control the system from your phone or use later alarm phone notifications, please make sure that you have the **Home Assistant Companion App** installed and connected as explained in [component 06](06_home_assistant_phone_app.md). Zigbee devices pair to the coordinator, not to the iPhone's Bluetooth or Wi-Fi settings. Alarm-triggered phone notifications are configured in [Alarmo](10_alarmo.md) after the component 06 notification test passes.

## Next

After the smart plug reliably starts and stops the fan, continue with the front-door sensor and [Alarmo](10_alarmo.md). After Alarmo, optional cloud and local AI are covered in components 11 and 12, before [building out the Home Assistant system](13_building_out_home_assistant.md).
