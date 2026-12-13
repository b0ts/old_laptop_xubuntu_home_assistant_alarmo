# 4. Install Home Assistant on Xubuntu

## Goal and why we chose this setup

Home Assistant is software that brings compatible smart-home devices and services together in one interface. It can show device status, let you control devices, and run automations. In this project it will provide the foundation for a touchscreen dashboard, Zigbee devices and the Alarmo alarm integration.

We use **Home Assistant Container** with Docker Compose on the computer. This lets Xubuntu remain available as the touchscreen desktop. Home Assistant recommends Home Assistant OS for most users; the Container installation requires us to manage updates ourselves and does not include Home Assistant OS's apps system. Some integrations therefore require additional services or configuration. See [Home Assistant installation types](https://www.home-assistant.io/installation/).

**Our result:** The Surface's Docker service is active. The container image was downloaded and started. The web interface responded from the Surface and MacBook. The owner completed onboarding and confirmed the dashboard opened in Chrome on the MacBook. On November 25, 2026, the owner also confirmed successful physical WiZ bulb control from Home Assistant on the Surface: on/off, brightness and color.

## Which computer and workflow to use

These installation steps apply to both an **old Intel/AMD PC, including our Surface**, and an **old Intel MacBook running Xubuntu**. The Docker configuration is the same. Each target has its own configuration, owner account, dashboard and device integrations. Results from one target do not verify the other.

- **Target computer:** the Xubuntu computer that runs Home Assistant.
- **Development/configuration computer:** the M5 MacBook running macOS in our assisted workflow. Its Terminal connects to the target using SSH; it does not run the target's Home Assistant container.
- **Phone:** the iPhone running WiZ V2. Install WiZ V2 for the bulb setup described below. This guide assumes one target computer and one test bulb; choose either a PC/Surface or an Intel MacBook.

For a fully manual installation, perform Steps 1–4 in Terminal on the target, then complete browser onboarding and Step 5 yourself. For remote manual work, first connect with `ssh USER@HOST_ADDRESS`, then run the same target commands. For the assisted workflow below, the assistant prepares ordinary files and checks results; the owner runs any password-requiring command in the development computer's Terminal.

## Follow the guide with an AI assistant

You can follow the steps yourself or ask an assistant with SSH and terminal tools to help. Give it the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md), this guide and the [remote administration guide](02_remote_access.md). Ask it to check for existing installations, prepare the configuration, start the service, and verify the result one step at a time.

If administrator authentication is required and the assistant cannot present a password prompt, it can prepare the files and give you one SSH command to run in Terminal on your development computer. Enter the computer password there, never in the chat. A prompt alone does not grant an assistant access to your machine.

### Our assisted workflow and password handoff

1. In chat, identify the intended target and ask the assistant to check SSH identity, Docker, existing configuration and web access before changing anything.
2. The assistant prepares the Compose file and validates it. If a configuration or container already exists, inspect it and preserve its data before continuing.
3. The assistant supplies a single-line SSH command. Paste it into Terminal on the development computer and enter the **target computer's** password there. `ssh -t` provides an interactive terminal for `sudo`; the password is never entered in chat.
4. Share the final output without secrets. The assistant reconnects to verify web access; the owner completes account creation and other private browser fields.
5. Continue one screen or test at a time and record observed results separately for each target.

Our verified Intel MacBook startup handoff was:

```bash
ssh -t -i ~/.ssh/id_rsa oem@192.168.1.38 'cd ~/homeassistant && sudo docker compose up -d'
```

The Surface's observed address was `192.168.1.52`; the Intel MacBook's was `192.168.1.38`. Check current addresses and SSH identity before using either; these are examples, not fixed assignments. Substitute your username, key and address for another installation.

## Additional video guides

For additional information and demonstrations, search YouTube for [Home Assistant Container installation on Linux](https://www.youtube.com/results?search_query=home+assistant+container+installation+on+linux). Videos can use different versions or installation types; check the [official Linux installation guide](https://www.home-assistant.io/installation/linux/) for the current instructions.

## What you need

- Xubuntu installed and working; [Docker and Docker Compose](03_docker.md) installed and tested.
- Internet access, enough disk space, and an account permitted to use `sudo` on the computer.
- A browser on the computer or another device on the same trusted network.
- For this project's required physical-device proof of concept: a Philips Smart LED **WiZ Connected** bulb in a suitable powered fixture, the WiZ phone app and a home Wi-Fi network that allows communication with Home Assistant. This test uses the built-in WiZ integration; HACS, a bridge and a Zigbee coordinator are not required.
- The computer’s current network address if connecting from another device. Keep account passwords and other secrets out of project notes and chats.

For the continuing examples, the Wi-Fi light is named **Porch Light**. Use your actual entity ID; changing a display name does not require renaming that ID.

## Step 1: Check for existing installations

In Terminal on the **target computer**, run each command:

```bash
systemctl is-active docker
docker --version
docker compose version
ls -ld ~/homeassistant
sudo docker ps -a --filter name=homeassistant
```

Docker should report `active`. A missing `~/homeassistant` directory is expected on a new installation. If the directory or a Home Assistant container already exists, inspect and preserve its configuration and data before continuing. Do not overwrite it with the new-installation steps. Enter administrator passwords in Terminal.

**Our check:** Docker Engine 29.10.0 and Compose v5.8.0 were installed, the service was active, and `~/homeassistant` was not present before preparation. The owner's account requires a password for administrator commands.

## Step 2: Prepare the Home Assistant files

On the **computer**, create a directory for the Compose file and persistent configuration:

```bash
mkdir -p ~/homeassistant/config
```

For a new installation, open the file in a text editor on the target:

```bash
nano ~/homeassistant/compose.yaml
```

Enter the following content, replacing the time zone with your own if needed. In nano, save with **Ctrl+O**, press **Enter**, then exit with **Ctrl+X**:

```yaml
services:
  homeassistant:
    container_name: homeassistant
    image: ghcr.io/home-assistant/home-assistant:stable
    volumes:
      - ./config:/config
      - /etc/localtime:/etc/localtime:ro
    restart: unless-stopped
    stop_grace_period: 60s
    network_mode: host
    environment:
      TZ: America/Los_Angeles
```

Validate the saved file before starting:

```bash
cd ~/homeassistant
docker compose config --quiet
```

No output and a successful return indicate valid Compose syntax. Correct any reported error before continuing.

The `config` folder stores Home Assistant settings outside the container. Host networking permits network discovery but exposes Home Assistant on the host network. This minimal configuration omits privileged container mode and the D-Bus mount in the official example; some hardware integrations may need additional, carefully scoped access later. Back up the configuration directory and keep it private.

**Our check:** The assistant prepared this file and `docker compose config --quiet` validated its syntax. This does not yet prove Home Assistant runs.

## Step 3: Start Home Assistant

On the **computer**, run:

```bash
cd ~/homeassistant
sudo docker compose up -d
```

The first start downloads the Home Assistant image and can take several minutes. Enter the computer’s administrator password directly into Terminal if asked.

**Our AI-assisted handoff:** If the assistant asks you to start it from the MacBook, use a command like the following in the **MacBook Terminal**. Substitute your computer’s username, network address and directory; do not assume ours apply to your PC.

```bash
ssh -t USER@HOST_ADDRESS 'cd ~/homeassistant && sudo docker compose up -d'
```

## Step 4: Perform basic testing and first-time setup

1. Check the container with `sudo docker compose ps` from `~/homeassistant`. It should be running. If it is not, inspect `sudo docker compose logs --tail=100 homeassistant` and troubleshoot before continuing.
2. In a browser on the computer, visit `http://localhost:8123`. From another device on the trusted network, use `http://HOST_ADDRESS:8123`, substituting its current address. Initial startup can take several minutes. Avoid exposing this local HTTP interface to the internet.
3. Confirm the Home Assistant welcome/onboarding screen appears. Complete setup yourself, choosing your own administrator credentials; never share those credentials in chat or project files.
4. Once setup is complete, confirm you can sign in and see the dashboard. Record the observed result. A separate restricted dashboard account and full restart/recovery tests are later steps.

If the page is unavailable, check the container, logs, address and any firewall rules. Do not broadly open firewall ports without checking the intended network and access.

**Our check — November 21, 2026:** The owner ran the SSH command and its output reported that the image was pulled and the container started. Docker was active; Home Assistant responded on port 8123 from the Surface, and the MacBook received HTTP 200 after following its redirect. The owner later completed onboarding and confirmed that the dashboard opened in Chrome on the MacBook.

## First-time setup: welcome and onboarding

Follow the [official Home Assistant onboarding guide](https://www.home-assistant.io/getting-started/onboarding/) for the current screens and screenshots. The sequence below summarizes a new installation; labels or screen order may change with the version. If restoring an existing Home Assistant backup, use the restore option and the official restore instructions instead.

1. Open `http://HOST_ADDRESS:8123` from a device on your trusted network. On our system the welcome screen showed **Create my Smart Home**. Click that button for a new installation.
2. On **Create user**, enter a display name and choose a username using lowercase letters with no spaces. Choose a strong password, repeat it under **Confirm Password**, and click **Create Account**. This first account is the owner and administrator. Store its credentials securely; never put passwords in chat messages, screenshots, or project files.
3. Set your home's location by searching, placing the map marker, or using location detection. Detection may ask permission to use browser location or an external service. Select **Next**; if requested, choose your country and time zone. Location can affect location-based automations and time-related behavior.
4. On the screen asking you to share information to help make Home Assistant better (called **Help us help you** in the official guide), review the available categories. Move the sliders for any information you choose to share, then click **Next**. Sharing is optional and off by default according to the official guide; leave the sliders off if you prefer not to share.
5. Review any compatible devices Home Assistant discovers on the local network. Some integrations may already be added and others may need extra configuration; you can return to them later. On our system this screen listed **Bluetooth**, **Sonos**, **Thread**, and **UPnP/IGD**. The devices discovered on your network may differ; if none are found, the screen may say **All set!** Click **Finish** to open the default dashboard.
6. Verify that the dashboard loads and that you can sign in with the account you created. Never post credentials in the project documentation.

### Location and privacy

The home location is used for the Home zone and can affect location-based automations. Home Assistant documents local storage of home data, but enabled cloud integrations, notifications, location detection, external address searches, and remote-access services can involve third parties. Consider selecting an approximate location manually on the map if precise presence detection is not needed, then check that time zone and any sunrise/sunset behavior suit your needs. If using address search, check the service involved; if using Detect, review any browser-location or external-service permission request. The location can be changed later. Protect backups, logs, administrator credentials and dashboard access; do not publish them or paste home coordinates, alarm codes or configuration secrets into chat. See [Home Assistant privacy guidance](https://www.home-assistant.io/faq/is-my-data-private) and [onboarding](https://www.home-assistant.io/getting-started/onboarding/).

**Our result:** The owner completed onboarding and confirmed that the Home Assistant dashboard opened in Chrome on the MacBook.

## Open the dashboard on the computer

1. On the computer, open Firefox and enter `http://localhost:8123` in the address bar. `localhost` refers to the computer itself; use the computer’s network address when connecting from another computer.
2. On the Home Assistant login screen, enter your username and password. Choose whether to use **Keep me logged in**, then click **Log In**. Keeping the account logged in makes the dashboard convenient but allows someone with access to the unlocked session to use that account; use a restricted dashboard account when one is configured and tested.
3. To make the dashboard Firefox's home page, open the Firefox menu and go to **Settings → Home**, then set the home page to the custom URL `http://localhost:8123`. Check the startup options for your Firefox version.
4. Close and reopen Firefox. Confirm that it returns to the Home Assistant dashboard. If it opens a login screen, sign in as needed and review your login and startup choices.

**Our check:** The owner signed in on the Surface, enabled **Keep me logged in**, set the custom home page, and confirmed Firefox reopened to the Home Assistant Overview page. This currently uses the owner account; a restricted dashboard account remains future work.

## Step 5: Add a WiZ bulb and verify physical-device control

This is a **required proof-of-concept test for this project**. A running dashboard establishes that Home Assistant starts; this test establishes that it controls a physical device. An additional check can verify state changes made from the phone app. Follow the [official Home Assistant WiZ integration guide](https://www.home-assistant.io/integrations/wiz/). These instructions apply to Philips **WiZ Connected** bulbs; check the product label rather than assuming all Philips bulbs use WiZ.

**Our bulb, confirmed from packaging:** Philips Smart LED **Connected by WiZ**, A19 shape with E26 medium base, full color and adjustable white (2200–6500 K), 800 lumens, 8.8 W (60 W replacement). The box specifies **2.4 GHz Wi-Fi** and Bluetooth for setup only, and displays a Matter logo. The exact model/SKU is not visible in the supplied photos. These are packaging specifications, not verified integration results. We used the built-in WiZ integration for this proof of concept; Matter commissioning is a separate, untested path.

### Connect the bulb to Wi-Fi

1. Install **WiZ V2** from the App Store on the iPhone. Open it and follow its first-time setup prompts to set up your WiZ home and account as requested. Allow the Bluetooth and local-network permissions needed for setup. If you already use WiZ V2, open your existing home instead.
2. Install the bulb in a suitable fixture and power it on. Connect the iPhone to your home Wi-Fi with **2.4 GHz** available and enable Bluetooth. The Home Assistant computer can use another Wi-Fi band or Ethernet if both devices can communicate locally; avoid an isolated guest network.
3. Tap **+** to add a device and follow the app's room, pairing and Wi-Fi prompts, including any power-cycle instructions for your bulb. Enter the Wi-Fi password only in the app. Give the bulb a clear name, such as **Entrance Light**, and finish setup. See [WiZ light setup](https://faq.wizconnected.com/hc/en/7-wiz-v2/faq/527-adding-wiz-lights-in-your-home/).
4. Confirm the physical bulb turns off and on from WiZ. Test brightness and warm-to-cool white or full color where supported. Keep the fixture powered during the remaining tests.
5. From the WiZ V2 **Home** screen, tap the **Settings** icon at the top right. Under **Current home**, tap the **Security icon button**. Move the **Allow local** slider to **On** and select the **Allow all controls** radio button. These labels and selections were confirmed by the owner on the iPhone during the Intel MacBook test. Other app versions may say **Allow local communication** and **All controls**; see [WiZ local integration settings](https://faq.wizconnected.com/hc/en/7-wiz-v2/faq/1178-local-integrations/).

### Add the built-in integration

1. On the intended Xubuntu target (Surface/PC or Intel MacBook), open Firefox at `http://localhost:8123` and sign in to its Home Assistant instance. From the development computer, use that target's current `http://HOST_ADDRESS:8123`. Confirm you are working on the intended instance.
2. Go to **Settings → Devices & services**. If WiZ appears as discovered, select its setup/configure control and complete the prompts.
3. If it is not discovered, choose **Add Integration → WiZ**. When prompted for an IP/host address, **leave the field empty and click Submit** to use discovery. This found our bulb; no IP address was needed. If discovery fails, confirm the phone security settings above and local network connectivity, then retry. For manual setup, use the bulb's actual current IP address from your router or app, not the Home Assistant computer's address.
4. If discovery returns a selection list, select the radio button for the intended bulb and its displayed network address, then click **Submit**. On **Name and assign**, enter a device name, assign an area if desired, and click **Finish** or **Skip and finish**, as offered. Select only the bulb intended for this installation. Using the WiZ app name can help identify it, but the names can differ: our Intel MacBook bulb is **Entrance Light** in WiZ V2 and **Porch Light** in Home Assistant. Our Surface device was named **WiZ bulb**.
5. Open **Settings → Devices & services → WiZ**, select the named test bulb, then open its light controls. No HACS installation or Zigbee pairing is part of this procedure.

### Final test: control the physical bulb from Home Assistant

1. **Required:** In Home Assistant, open **Overview → Lights** and turn the test bulb **off**, then **on**. Confirm the physical bulb responds both times. If it is not shown there, open **Settings → Devices & services → WiZ**, select the bulb, and open its light controls.
2. **Optional, depending on bulb type:** Select the light on the Lights screen to open its detailed controls. Test brightness, white color balance/temperature from warm to cool, and different colors where supported. Confirm the physical bulb responds. A white-temperature bulb is not expected to offer full-color controls; absence of unsupported controls is not a failed test.
3. **Additional state-update check:** With Home Assistant open, change the bulb's on/off state in the WiZ app and check that Home Assistant reflects the change without relying solely on a page refresh. You can also check brightness or other supported settings. Record any delay or failure separately.
4. Restore the desired state and record the bulb type, names in both apps, tested host and observed results. Do not include Wi-Fi passwords or account credentials.

**Completion:** The basic physical-device proof of concept passes when the Home Assistant dashboard works and the physical bulb responds to on/off commands from Home Assistant. Brightness, white-temperature and color checks are optional and depend on bulb capabilities. Record the phone-app state-update check separately; it does not block the basic control proof of concept. This test does not establish automations, alarm operation or power-loss recovery.

### Verified Surface proof-of-concept result — November 25, 2026

The owner completed WiZ phone-app setup, used **Allow local communication → All controls**, and added the bulb through Home Assistant's built-in WiZ integration. Leaving the IP address empty successfully discovered the bulb. The owner named it **WiZ bulb**, clicked **Finish**, and confirmed that it worked from Home Assistant on the Surface.

| Check | Result |
| --- | --- |
| WiZ bulb discovered with IP address left empty | Passed |
| Device added as **WiZ bulb** | Passed |
| Physical bulb turns off and on from Home Assistant | Passed — owner confirmed |
| Physical brightness changes from Home Assistant | Passed — owner confirmed |
| Physical color changes from Home Assistant | Passed — owner confirmed |
| Changes made in the WiZ phone app appear in Home Assistant | Not yet verified |

**Current test status:** The Surface passed the basic physical-device proof of concept. Optional brightness and full-color tests also passed. The additional phone-app-to-Home-Assistant state-update check remains unverified. White-temperature control, automations, alarm operation, restart/power-loss recovery and operation without internet were not verified by this bulb test.

### Intel MacBook repeat test — started November 28, 2026

The second WiZ bulb supports on/off and warm-to-cool white temperature, according to the owner; it does not support the first bulb's full-color controls. Test brightness if available and white temperature rather than requiring RGB color changes. The app identified this bulb as **ST19 Filament**; the owner named it **Entrance Light** in room **Entrance**. The exact model/SKU and electrical ratings have not been recorded.

**Preparation verified:** SSH reached `oem-MacBookPro11-1` as `oem` at `192.168.1.38`. Docker was active, Docker Engine reported 29.10.1 and Compose v5.8.0. No `~/homeassistant` directory was found and the local Home Assistant web endpoint did not respond. The assistant created `~/homeassistant/config` and the minimal `compose.yaml` from Step 2; Compose syntax validation passed. The account cannot access Docker's socket without administrator privileges, so container inspection and startup require a password entered by the owner in the development Mac's Terminal.

**Startup verified:** The owner ran the single-line SSH password handoff from the development Mac. The supplied Terminal screenshot showed the stable Home Assistant image pulled and container `homeassistant` started. The assistant subsequently verified hostname `oem-MacBookPro11-1`, HTTP 200 from the local web interface, and an onboarding response with user, core configuration, analytics and integration steps all incomplete.

**Desktop interruption:** Both pointing devices stopped responding to clicks during setup. SSH remained responsive, system state reported running, memory and disk space were available, and Home Assistant responded. The owner was given `ssh -t -i ~/.ssh/id_rsa oem@192.168.1.38 'sudo reboot'` to run from the development Mac and subsequently confirmed clicking worked again. The underlying cause was not established.

**Onboarding completed — owner confirmed:** On the Xubuntu MacBook, the owner selected **Create my Smart Home**, entered account information and clicked **Create Account**, set the home location and clicked **Next**, declined information sharing on **Help us help you**, and clicked **Next**. The compatible-device summary appeared; the owner clicked **Finish** and confirmed the default **Overview** dashboard opened. These browser steps are the same manual workflow described above. Account passwords remain private; each Home Assistant installation has independent accounts.

**Phone pairing completed — owner confirmed:** The owner followed the WiZ V2 pairing prompts using the home 2.4 GHz Wi-Fi, completed setup of **ST19 Filament** as **Entrance Light** in **Entrance**, and confirmed physical on/off control from the iPhone. Brightness and white-temperature control have not yet been confirmed in this pairing test.

**Local control settings confirmed — owner verified:** From WiZ V2 Settings, the owner tapped the **Security icon button**, moved **Allow local** to **On**, and selected the **Allow all controls** radio button.

**Home Assistant integration completed — owner confirmed:** On the Xubuntu MacBook, the owner opened **Settings** from the left menu and clicked the right chevron beside **Devices & services**. No WiZ device appeared as discovered. The owner clicked **+ Add Integration**, searched for **WiZ**, selected it using its right chevron, left the IP address blank and clicked **Submit**. In the resulting list, the owner selected the radio button for the new bulb and its displayed network address, then clicked **Submit**. On **Name and assign**, the owner entered **Porch Light** as the device name and clicked **Skip and finish**. This is the same physical bulb named **Entrance Light** in the WiZ V2 room **Entrance**; the names in the two apps differ. Its Home Assistant entity ID was not recorded.

**Physical-control test passed — owner confirmed:** From **Home Assistant → Overview → Lights** on the Xubuntu Intel MacBook, the owner turned the bulb off and on. Selecting the light on that screen opened detailed controls, where on/off, brightness and white temperature from **Warm to Cool** all worked. This passes the basic physical-device proof of concept and the optional brightness and white-temperature tests. Full-color testing does not apply to this bulb. The device was named **Porch Light** during Home Assistant setup.

**Additional checks not yet verified:** Changes made in the WiZ phone app appearing in Home Assistant, operation without internet, and restart/power-loss recovery of the completed setup.

### PC/Surface and Intel MacBook: verified similarities and differences

The same Xubuntu, Docker Compose, browser onboarding and built-in WiZ integration procedure worked on both computers. No MacBook-specific Home Assistant configuration change was needed. Use the target's own address and account for SSH and remote browser access; `localhost:8123` works when the browser runs on that target.

| Item | PC/Surface test | Intel MacBook test |
| --- | --- | --- |
| Target | `oem-Surface-Pro`, observed address `192.168.1.52` | `oem-MacBookPro11-1`, observed address `192.168.1.38` |
| Installation | Home Assistant Container with host networking | Same Compose configuration and installation method |
| Password handoff | Owner started Home Assistant through an SSH command from the development Mac | Same workflow; owner entered the target password in development-Mac Terminal |
| Onboarding | Completed; dashboard viewed locally and remotely | Completed in Firefox on the Xubuntu MacBook; information sharing declined |
| WiZ setup | Blank IP address successfully discovered bulb | No initial discovery card; **Add Integration → WiZ**, blank IP, then radio-button selection found bulb |
| Bulb type | Philips Smart LED Connected by WiZ, A19, full color and adjustable white | WiZ app identified **ST19 Filament**, warm-to-cool white, without full-color support |
| Recorded names | **WiZ bulb** in Home Assistant | **Entrance Light** in WiZ, **Porch Light** entered in Home Assistant |
| Required physical on/off test | Passed | Passed from **Overview → Lights** and detailed controls |
| Optional tests confirmed | Brightness and different colors | Brightness and warm-to-cool white temperature |
| Desktop issue during setup | No equivalent issue recorded in this test | Clicking stopped responding; worked again after the restart handoff. Cause unverified |

The different color controls reflect **bulb capabilities**, not PC versus MacBook hardware. Discovery screens can vary with device and application state; the manual integration path above covers either computer. Both basic physical-control proofs of concept are complete; the additional phone-app state-update check remains unverified on each.

## Troubleshooting and maintenance

Home Assistant Container does not automatically provide Home Assistant OS apps or one-click system management. Record the chosen update, backup and restore procedures before relying on the system. For Zigbee, determine the correct coordinator and integration, then grant only the access actually needed; do not assume a device path or enable privileged mode without a reason.

## Next

Once the initial dashboard and required WiZ bulb proof of concept pass, continue to [Custom dashboards](05_Custom_Dashboards.md) to create a simpler control screen. Then continue to [Zigbee controller and network](09_zigbee_network.md). The WiZ test uses Wi-Fi and does not validate the later Zigbee setup. Refer to the [acceptance checklist](../02_acceptance_checklist.md) for later system and failure tests.
