# 7. Add a local Home Assistant chime

## Goal and why we chose this setup

Use **Music Player Daemon (MPD)** to play a short local chime through the Xubuntu computer's speaker when the test light turns on or off: **low-to-high for on**, and **high-to-low for off**. This guide assumes only components 01–06 have been completed. It adds local sound playback and an on/off confirmation for the single working light, using standard Home Assistant functionality without HACS.

These instructions cover one selected **Xubuntu PC or Intel MacBook**. MPD supplies the playback endpoint; Home Assistant controls it using its built-in MPD integration. Home Assistant Container uses host networking, allowing MPD to listen only at `127.0.0.1:6600`.

## Follow the guide with an AI assistant

Ask the assistant to inspect existing audio services, prepare the MPD files and both chimes, add the integration and automation, and guide the audible tests. Existing MPD installations should be inspected and reused where suitable. For administrator commands, the owner enters the Xubuntu password privately in Terminal on the configuration machine.

A typical password handoff, after the assistant verifies the target, is:

```bash
ssh -t -i ~/.ssh/id_rsa USER@TARGET_ADDRESS 'sudo apt install mpd'
```

Replace USER and TARGET_ADDRESS with the chosen computer's values. The assistant can prepare user-owned files separately and provide additional single-line SSH commands as needed. Manual users follow the steps below in Terminal on Xubuntu, or connect over SSH first. Do not run Linux installation commands directly on macOS.

## Additional video guides

For demonstrations, search for [Home Assistant MPD local audio setup](https://www.youtube.com/results?search_query=Home+Assistant+MPD+local+audio+Linux). Check instructions against the [Home Assistant MPD integration](https://www.home-assistant.io/integrations/mpd/) and [MPD documentation](https://mpd.readthedocs.io/en/stable/). Phone notifications are separate and covered in [component 06](06_home_assistant_phone_app.md).

## Which computer and workflow to use

- **Target computer:** one older PC or Intel MacBook running Xubuntu and Home Assistant Container. The steps are the same for either choice; use its own account and address.
- **Configuration computer:** optional separate computer used for SSH and AI assistance. Administrator passwords are entered in its Terminal, not in chat.
- **Phone:** the Companion App from component 06 can control the light during testing. The sound plays on the Xubuntu computer, not the phone.

For a manual installation, follow the numbered steps on the target. For AI assistance, let the assistant inspect and prepare ordinary files, then run any supplied password-requiring SSH command yourself.

## What you need

- Working Xubuntu desktop audio and Home Assistant Container from component 04, with host networking.
- The logged-in Xubuntu desktop account, administrator access for package installation, and a single working light.
- Two short chimes: a rising tone for on and a falling tone for off. The example below generates both WAV files locally without downloading sounds.

## Step 1: Check the speaker and existing services

On the target, while its desktop user is logged in:

```bash
paplay /usr/share/sounds/freedesktop/stereo/message.oga
ss -ltn 'sport = :6600'
systemctl --user status homeassistant-audio.service --no-pager
```

Listen at the computer and check its volume/output selection. A missing user service is expected on a new installation. If port 6600 is already occupied, inspect the player before creating another one. Check the user's PulseAudio-compatible socket exists, whether supplied by PulseAudio or PipeWire.

## Step 2: Install and configure MPD

On the **Xubuntu computer**, install MPD:

```bash
sudo apt install mpd
```

For this user-session setup, stop and disable the newly installed system-wide MPD service and socket to avoid a port conflict:

```bash
sudo systemctl disable --now mpd.service mpd.socket
```

If your distribution reports that a unit is missing or you already use MPD for something else, inspect the existing setup rather than disabling it blindly.

Create directories for this user's configuration and playlist:

```bash
mkdir -p ~/homeassistant/audio ~/.config/mpd ~/.config/systemd/user ~/.local/state/homeassistant-audio/playlists
```

Create `~/.config/mpd/mpd.conf` as shown below. These commands insert the current account's home directory and user ID; inspect any existing MPD configuration first and do not overwrite a setup you need. The `/run/user/.../pulse/native` path must match the audio service for the logged-in desktop user.

```bash
cat > ~/.config/mpd/mpd.conf <<EOF_CONFIG
music_directory "$HOME/homeassistant/audio"
playlist_directory "$HOME/.local/state/homeassistant-audio/playlists"
db_file "$HOME/.local/state/homeassistant-audio/database"
state_file "$HOME/.local/state/homeassistant-audio/state"
sticker_file "$HOME/.local/state/homeassistant-audio/sticker.sql"
bind_to_address "127.0.0.1"
port "6600"
auto_update "yes"
audio_output {
    type "pulse"
    name "Local speaker"
    server "unix:/run/user/$(id -u)/pulse/native"
}
EOF_CONFIG
```

Create `~/.config/systemd/user/homeassistant-audio.service`:

```bash
cat > ~/.config/systemd/user/homeassistant-audio.service <<EOF_SERVICE
[Unit]
Description=Local audio player for Home Assistant
After=pipewire-pulse.service

[Service]
ExecStart=/usr/bin/mpd --no-daemon $HOME/.config/mpd/mpd.conf
Restart=on-failure

[Install]
WantedBy=default.target
EOF_SERVICE
```

Enable and start the user service:

```bash
systemctl --user daemon-reload
systemctl --user enable --now homeassistant-audio.service
systemctl --user status homeassistant-audio.service --no-pager
```

**Check:** The service reports **active (running)**. This confirms the player started, not that Home Assistant can play the recording or that it will start when nobody is logged in. If it fails, inspect `journalctl --user -u homeassistant-audio.service --no-pager` and confirm the audio socket and file paths. Proceed only when both the service and desktop audio are available.


## Step 3: Prepare the on and off chimes

Create the media directory if needed:

```bash
mkdir -p ~/homeassistant/audio
nano /tmp/create-ha-chime.py
```

Paste this Python script, save and exit:

```python
from pathlib import Path
import math
import struct
import wave

rate = 22050
for name, frequencies in [('chime-on', (660, 880)), ('chime-off', (880, 660))]:
    samples = []
    for frequency in frequencies:
        count = int(rate * 0.3)
        for i in range(count):
            envelope = min(1, i / (rate * 0.02)) * (1 - i / count) ** 2
            samples.append(int(7000 * envelope * math.sin(2 * math.pi * frequency * i / rate)))
        samples.extend([0] * int(rate * 0.1))
    output = Path.home() / ('homeassistant/audio/' + name + '.wav')
    with wave.open(str(output), 'wb') as sound:
        sound.setnchannels(1)
        sound.setsampwidth(2)
        sound.setframerate(rate)
        sound.writeframes(struct.pack('<' + 'h' * len(samples), *samples))
    print(output)
```

Run and listen:

```bash
python3 /tmp/create-ha-chime.py
paplay ~/homeassistant/audio/chime-on.wav
paplay ~/homeassistant/audio/chime-off.wav
printf '%s\n' 'chime-on.wav' > ~/.local/state/homeassistant-audio/playlists/chime-on.m3u
printf '%s\n' 'chime-off.wav' > ~/.local/state/homeassistant-audio/playlists/chime-off.m3u
```

This creates two approximately 0.8-second sounds: **chime-on** rises from low to high; **chime-off** falls from high to low. Use a comfortable desktop volume before playback. If choosing a different recording, verify its format, duration and permissions, then update the playlist filename and later delays. Inspect existing files before replacing them.

## Step 4: Add MPD and test both chimes from Home Assistant

1. Open **Settings → Devices & services → Add integration → Music Player Daemon (MPD)**.
2. Enter **Host: 127.0.0.1**, **Port: 6600**, with password blank for this loopback-only setup. Finish and note the actual media-player entity ID.
3. Open **Settings → Tools → Actions**, choose **Media player: Play media**, and select this player.
4. Set **media content type** to `playlist` and **media content ID** to `chime-on`, then perform the action. Repeat with `chime-off` and confirm the opposite pitch direction.
5. Listen for the chime from the computer's speaker. A successful action response alone does not verify audio.

The equivalent action is shown below. Replace the example entity ID with the MPD player created on your installation:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.music_player_daemon
data:
  media_content_type: playlist
  media_content_id: chime-on
```

## Step 5: Chime when the light changes on/off

Create an automation under **Settings → Automations & scenes → Create automation → Create new automation**. Add two **State changed** triggers for the selected light: **Off → On** and **On → Off**. Add the chime playback action with the state-dependent playlist template shown below and a two-second delay; choose **Queued** mode and save as **Light chime confirmation**.

For an exact example, use **⋮ → Edit in YAML** and substitute your actual light/player entities:

```yaml
alias: Light chime confirmation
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
mode: queued
max: 10
```

Use the actual light entity from component 04. The example `light.wiz_bulb` is a placeholder to substitute; its ID depends on the name assigned during setup. Exact off/on transitions avoid announcements for brightness-only changes or recovery from unavailable.

## Step 6: Test and verify restart

1. Turn the physical light off and on from Home Assistant, waiting for each chime to finish. Confirm **on plays low-to-high** and **off plays high-to-low**, once each.
2. Change brightness while the light remains on. Confirm no chime.
3. Restart the computer, log into its Xubuntu desktop if required, and repeat the tests.
4. Disable **Light chime confirmation** in the Automations list if the sound is unwanted. Test only one chime automation for this light to avoid duplicate sounds.

This user-session player depends on the desktop user's audio session. Successful playback after desktop login does not prove operation before login, after logout, or after a power failure. Test those scenarios separately if required; enabling user lingering alone does not establish an audio session.

## Troubleshooting and maintenance

- Check the selected audio output, volume, PulseAudio-compatible socket and user ID.
- Check `systemctl --user status homeassistant-audio.service` and `journalctl --user -u homeassistant-audio.service --no-pager`.
- Keep MPD on loopback; do not expose its unauthenticated port to the LAN or internet.
- If Home Assistant cannot find the playlist, check the configured music/playlist directories and exact file names.
- Avoid running the packaged user `mpd.service` and custom `homeassistant-audio.service` simultaneously. Inspect existing services before disabling or replacing anything.
- Retain the MPD configuration, service, chime and playlist for recovery. Adjust spacing if a longer sound is selected.

## Installation and test checklist

Use this checklist for the one computer you selected. Record observed results separately from completed configuration steps.

| Check | Expected result | Your result/date |
| --- | --- | --- |
| Desktop audio | A short sound is audible from the intended speaker | |
| MPD service | Active, listening only on loopback port 6600 | |
| Direct chime playback | Both files play completely, with opposite pitch directions | |
| Home Assistant playback | The selected MPD entity plays each named playlist correctly | |
| Light off/on | Falling chime for off, rising chime for on | |
| Brightness adjustment | No chime while the light remains on | |
| Restart and desktop login | Service returns and the same tests pass | |

## Completion

The component is complete when the light responds physically, each on/off change produces one chime, brightness changes remain silent, and the test still works after restarting and returning to the desktop. Keep the configuration, sound file and playlist for maintenance. Record results in the [test results document](../04_test_results.md).
