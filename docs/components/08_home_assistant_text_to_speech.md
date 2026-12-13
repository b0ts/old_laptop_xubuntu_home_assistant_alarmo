# 8. Install Piper text to speech for Home Assistant

## Goal and why we chose this setup

**Piper** turns written text into spoken audio locally. Use it for spoken responses and announcements without a Home Assistant Cloud subscription. It generates audio; a playback device or client must play that audio for you to hear it. This guide assumes components 01–07 are complete: the computer already plays a rising chime when the light turns on and a falling chime when it turns off. This component adds spoken confirmation after each chime.

We use a **Wyoming Piper Docker container** alongside Home Assistant Container on Xubuntu. This works with either an older Intel/AMD PC or an Intel MacBook running Xubuntu. Choose one computer and use its own address throughout. HACS and Home Assistant OS add-ons are not needed. See the [Piper service documentation](https://github.com/OHF-Voice/wyoming-piper) and [Home Assistant Wyoming integration](https://www.home-assistant.io/integrations/wyoming/).

Our selected voice is **en_GB-northern_english_male-medium**: English (Great Britain), Northern English Male, medium quality. Initial image and model downloads require internet access; speech generation then runs on your computer. A future voice change may require another model download.

## Follow the guide with an AI assistant

Give the assistant this guide and the [configuration guide persona](../../prompts/05_configuration_guide.md). For example:

> Install and connect Piper to Home Assistant Container on my Xubuntu computer. Inspect existing services first, prepare the files, and perform as much work as possible. Give me single-line SSH commands to run on my configuration computer whenever my Xubuntu administrator password is needed. Help test spoken output and update the manual instructions with verified results.

1. Identify the target computer and verify SSH, memory, storage, existing containers, and audio services.
2. Let the assistant prepare the voice Compose file and inspect existing files before changing them. Keep Home Assistant's existing Compose configuration intact.
3. Run password-requiring commands yourself in Terminal on the configuration computer. Enter the **target's Xubuntu password**, never a password in chat.
4. The assistant verifies startup and helps add the Wyoming integration in the browser. The owner confirms whether audio is actually heard.
5. Use the same installation and test steps below for a fully manual installation. Record generation, playback and restart results separately.

### Single-line SSH/password handoff

After the assistant prepares `~/homeassistant-voice/compose.yaml`, the owner can run this example on the configuration Mac:

```bash
ssh -t -i ~/.ssh/id_rsa oem@192.168.1.52 'cd ~/homeassistant-voice && sudo docker compose config -q && sudo docker compose up -d piper && sudo docker compose ps && sudo docker compose logs --tail=30 piper'
```

This validates the prepared file and starts Piper. It may still be downloading the voice when the command finishes. Substitute your verified username, key and target address for another installation. For manual work over SSH, connect to the target first, then run the numbered commands there. Do not run the Linux Docker setup on the M5 itself.

## Additional guides

Use the [official Wyoming Piper README](https://github.com/OHF-Voice/wyoming-piper) for container options and [Home Assistant text-to-speech documentation](https://www.home-assistant.io/integrations/tts/) for playback actions. Home Assistant's [local voice guide](https://www.home-assistant.io/voice_control/voice_remote_local_assistant/) explains the complete pipeline; its add-on installation screens differ from our Container setup.

## Which computer and workflow to use

Use the same single Xubuntu PC or Intel MacBook configured in components 01–07. The MPD player, chime files/playlists and light automation from component 07 are prerequisites. The configuration computer is used only for SSH and assistance; the chime and speech play on the target's speaker.

For manual setup, follow the numbered steps on the target or through SSH. For AI assistance, the assistant prepares files and configures Home Assistant while you enter any required administrator password privately.

## What you need

Complete [component 07: local chime and MPD](07_home_assistant_chime.md), including both chimes, brightness silence and restart tests.

- Xubuntu, [Docker and Compose](03_docker.md), and [Home Assistant Container](04_home_assistant.md) already working.
- Administrator access on the Xubuntu computer and internet access for downloads.
- Free memory and disk space for the image, model and generated audio.
- The working MPD playback endpoint and `chime-on` / `chime-off` playlists from component 07.
- Home Assistant administrator access to add the Wyoming integration.

## Step 1: Check the computer and existing services

In Terminal on the **Xubuntu computer**, run:

```bash
hostname
free -h
df -h /
sudo docker ps -a
ss -ltn
ls -ld ~/homeassistant-voice
```

A missing voice directory is expected on a new installation. If it or a Piper container already exists, inspect it before proceeding; do not overwrite a working installation. Check port **10200** is unused. Confirm the existing Home Assistant service uses **host networking**, as in component 04; the loopback connection below depends on that arrangement.

## Step 2: Choose a voice before installing Piper

1. Open [Piper's voice samples](https://rhasspy.github.io/piper-samples/).
2. Select your preferred language/accent, voice, and quality, then play its sample. Listen for clear pronunciation and a voice you would be comfortable hearing for everyday announcements.
3. For the voice used in this guide, select **English (English, Great Britain)**, **northern_english_male**, and **medium**. The [direct sample selection](https://rhasspy.github.io/piper-samples/#en_GB-northern_english_male-medium) opens that model.
4. Record the complete model identifier: **`en_GB-northern_english_male-medium`**. The Compose configuration in the next step uses this identifier, rather than the display label.
5. If choosing another catalog voice, substitute its complete identifier in the `--voice` setting before starting Piper. Custom/community models may need additional model-download and configuration steps.

**With AI assistance:** Tell the assistant your language, voice and quality choice. It should update the prepared configuration before giving you the startup command. **Manually:** Put the selected identifier into the Compose file in Step 3. Sample playback helps choose a voice; it does not verify local installation or speaker playback.

## Step 3: Prepare the Piper files

Create a separate directory for voice services:

```bash
mkdir -p ~/homeassistant-voice/piper-data
cd ~/homeassistant-voice
nano compose.yaml
```

For a new installation, enter this content and save with **Ctrl+O, Enter**, then exit with **Ctrl+X**:

```yaml
services:
  piper:
    image: rhasspy/wyoming-piper:latest
    container_name: homeassistant-piper
    restart: unless-stopped
    ports:
      - "127.0.0.1:10200:10200"
    volumes:
      - ./piper-data:/data
    command: ["--voice", "en_GB-northern_english_male-medium"]
```

The data directory retains downloaded voices across container replacement. Binding the port to **127.0.0.1** keeps the Wyoming service on this computer; do not forward it through the router. This port speaks Wyoming, not a browser web page. Home Assistant's host networking allows it to connect locally. If your networking differs, adapt the connection deliberately rather than exposing the port broadly.

## Step 4: Start Piper and check readiness

Run on the target:

```bash
cd ~/homeassistant-voice
sudo docker compose config -q
sudo docker compose up -d piper
sudo docker compose ps
sudo docker compose logs --tail=50 piper
```

Allow time for the first image and model downloads. Check logs for readiness or download errors; a running container alone does not prove the model is ready. Repeat the logs command if necessary. Confirm the port is listening:

```bash
ss -ltn 'sport = :10200'
```

**Check:** Piper remains running, its model has loaded, and the local port is available. Save the image version/digest used when recording the verified installation because `latest` can change.

## Step 5: Integrate Piper with Home Assistant

After Piper is ready:

1. Open your Home Assistant installation and go to **Settings → Devices & services → Add integration**.
2. Search for **Wyoming Protocol** and select it. Use a discovered Piper entry if one appears instead; loopback-only services may need manual addition.
3. Enter **Host: 127.0.0.1**, **Port: 10200**, then submit and finish.
4. Confirm the Piper integration/device and its text-to-speech entity appear. Record the actual entity name; do not assume it is identical on every installation.

The host is the Xubuntu computer from Home Assistant's perspective. Do not enter the M5's SSH-tunnel address or the phone's address.

## Step 6: Test audio generation and playback

1. Identify the intended playback endpoint. If using a Home Assistant media player, confirm it plays ordinary audio before testing Piper.
2. Open **Developer tools → Actions**, or **Settings → Tools → Actions**, and choose **Text-to-speech: Speak** (`tts.speak`).
3. Select the actual **Piper text-to-speech entity** as the target and the intended **media player entity** as the playback destination.
4. Enter a short message such as **Hello. This is the local Piper text to speech test.** Enable **Options** and enter `voice: en_GB-northern_english_male-medium` to explicitly select the chosen model, then perform the action. For the existing Surface speaker setup, the playback destination is **Music Player Daemon** (`media_player.music_player_daemon`). Other installations must select their own verified player.
5. Confirm the generated speech is heard and understandable at a comfortable volume. Check the action result and Piper logs if it fails.

**Check separately:** successful synthesis, successful playback, and the actual device where speech is heard. A text result or a generated audio file does not prove the computer speaker played it. Reuse the MPD service already tested in component 07.

No microphone or speech recognition is needed for these text-to-speech tests.

## Step 7: Verify restart and maintain the installation

At a convenient time, restart the Xubuntu computer, then confirm Home Assistant and Piper return. Repeat the speech test using a **new phrase and Cache off** so cached audio cannot substitute for fresh speech generation. Confirm audible output from the intended speaker. `restart: unless-stopped` restarts the container with Docker unless you deliberately stopped it.

For logs and status:

```bash
cd ~/homeassistant-voice
sudo docker compose ps
sudo docker compose logs --tail=50 piper
```

For an intentional update, review release changes, then pull and recreate **only Piper** and repeat the speech test:

```bash
cd ~/homeassistant-voice
sudo docker compose pull piper
sudo docker compose up -d piper
```

Keep the Compose file and retained model data when troubleshooting. Removing containers or files is not the first response to a playback failure.

## Step 8: Add speech after the existing on/off chimes

### With AI assistance

Ask the assistant to extend **Light chime confirmation** from component 07, keeping its triggers and chime selection. It should insert a speech action after the chime delay and derive the words from the triggering light's current name and state. Verify actual audible output together; the assistant cannot confirm what you heard.

### Manual steps

1. Open **Settings → Automations & scenes → Automations → Light chime confirmation**. Edit this automation rather than adding a second one for the same light.
2. Keep both exact state triggers: **Off → On** and **On → Off**. Keep the action selecting `chime-on` or `chime-off` and its two-second delay.
3. After that delay, add **Text-to-speech: Speak**, targeting your Piper entity and the same MPD player used for the chime.
4. Set **Message** to `The {{ trigger.to_state.name }} was turned {{ trigger.to_state.state }}.`. Enable **Options** and enter `voice: en_GB-northern_english_male-medium`, or your selected voice.
5. Add a four-second delay after speech dispatch. Keep **Queued** mode. The delays space short messages; they do not detect completion of arbitrary-length speech. Adjust them for longer names, slower voices or playback latency.
6. Rename the automation **Light chime and spoken confirmation**, save, and leave it enabled. Only this combined automation should handle the test light's audio confirmation.

For a reproducible configuration, choose **⋮ → Edit in YAML** and substitute your actual light, player and Piper entities:

```yaml
alias: Light chime and spoken confirmation
description: State-specific chime followed by the light name and on/off confirmation.
triggers:
  - trigger: state
    entity_id: light.wiz_bulb
    from: "off"
    to: "on"
  - trigger: state
    entity_id: light.wiz_bulb
    from: "on"
    to: "off"
conditions: []
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.music_player_daemon
    data:
      media:
        media_content_type: playlist
        media_content_id: "{{ 'chime-on' if trigger.to_state.state == 'on' else 'chime-off' }}"
        metadata: {}
  - delay: "00:00:02"
  - action: tts.speak
    target:
      entity_id: tts.piper
    data:
      media_player_entity_id: media_player.music_player_daemon
      message: "The {{ trigger.to_state.name }} was turned {{ trigger.to_state.state }}."
      options:
        voice: en_GB-northern_english_male-medium
  - delay: "00:00:04"
mode: queued
max: 10
```

The words follow the **light entity's friendly name**, not a dashboard-only card label. A light named WiZ Bulb produces “The WiZ Bulb was turned on”; a light named Front Porch Light produces “The Front Porch Light was turned on.” The same template handles off. Renaming the entity updates future spoken messages without editing the sentence.

## Step 9: Test the complete sequence

1. Turn the light **off**. Confirm the physical bulb changes, the falling chime finishes, and the voice then says the correct light name and “turned off.”
2. Wait for completion, then turn it **on**. Confirm a rising chime followed by the correct name and “turned on.”
3. Adjust brightness while it remains on. Confirm no chime and no speech. Test other supported attributes similarly.
4. Repeat from the Companion App if desired. The audio plays on the target computer, including when the light is controlled remotely.
5. Restart the target, return to its Xubuntu desktop, and repeat on/off and brightness checks. Test a new uncached phrase separately if verifying fresh synthesis after reboot, as described in Step 7.
6. Disable the automation in the Automations list if audible confirmations are unwanted. Use actual light changes for testing; **Run actions** does not supply the state-trigger data used by the message.

## Optional: A reusable chime-and-speech script

For messages that do not originate from this light automation, create a script named **Chime and speak** under **Settings → Automations & scenes → Scripts**. This is optional; the light automation above does not require it. In the script's **⋮ → Edit in YAML**, enter:

```yaml
alias: Chime and speak
fields:
  message:
    name: Message
    required: true
    selector:
      text:
sequence:
  - action: media_player.play_media
    target:
      entity_id: media_player.music_player_daemon
    data:
      media:
        media_content_type: playlist
        media_content_id: chime-on
        metadata: {}
  - delay: "00:00:02"
  - action: tts.speak
    target:
      entity_id: tts.piper
    data:
      media_player_entity_id: media_player.music_player_daemon
      message: "{{ message }}"
      options:
        voice: en_GB-northern_english_male-medium
  - delay: "00:00:04"
mode: queued
max: 10
```

Substitute the entities and voice for your computer. Save, verify the script entity ID (for example `script.chime_and_speak`), and test from **Tools → Actions** with a supplied message. This optional script uses the rising chime for general messages. Verify timing and audible playback before reusing it.

## Troubleshooting and maintenance

- **Image download interrupted (connection reset by peer):** Retry the same Compose startup command. Docker can reuse completed image layers. Leave the existing Home Assistant and MPD services running; do not delete voice data or reinstall Docker for a download interruption.
- **Japanese/Thai voice warnings while using English:** Warnings about missing `ja` or `th` extras concern those optional language voices. They do not by themselves indicate failure of the selected English voice; verify its readiness and synthesis separately.

- **Docker permission denied:** Use `sudo` through the password handoff; do not change Docker socket permissions.
- **Integration cannot connect:** Check model readiness, container logs, port 10200 and Home Assistant's host networking.
- **No sound despite successful generation:** Check the selected media player, volume, audio service and its ability to fetch the generated audio URL. Test the playback endpoint independently.
- **Wrong language or voice:** Confirm the configured model and any selected voice options. Review model licensing before distributing voice assets.
- **Browser or phone playback differs:** Verify the intended endpoint explicitly; the browser's current device and the Xubuntu built-in speaker are separate destinations.

## Installation and test checklist

| Check | Expected result | Your result/date |
| --- | --- | --- |
| Voice selection | Preferred language, voice and quality recorded | |
| Piper service | Model ready and local Wyoming endpoint available | |
| Home Assistant integration | Piper text-to-speech entity present | |
| Standalone speech | Correct voice audible through the tested MPD speaker | |
| Light on | Rising chime, then correct name and “turned on” | |
| Light off | Falling chime, then correct name and “turned off” | |
| Brightness change | No chime or speech while state remains on | |
| Restart recovery | Fresh synthesis and complete light sequence still work after desktop login | |

## Completion

This component is complete when local speech and both chime-then-speech confirmations work on your selected computer, brightness changes remain silent, and the tests pass after restarting and returning to the desktop. Record observed results separately in the [test results document](../04_test_results.md).

## Next

Continue to [component 09: Zigbee controller and network](09_zigbee_network.md), followed by [component 10: Alarmo](10_alarmo.md). Optional cloud and local AI follow in components 11 and 12.
