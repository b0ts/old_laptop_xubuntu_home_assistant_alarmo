# 1. Install Xubuntu on an older Windows PC

**Using an Intel-based MacBook?** Follow [Xubuntu on an Intel MacBook](01a_xubuntu_intel_macbook.md) instead. Installation and basic hardware checks are complete on the tested Late 2013 MacBook Pro; remaining limitations are documented there.

**Using a Raspberry Pi or another platform?** A similar approach may be possible, but platform-specific setup is outside this project’s scope and has not been tested here. Give your AI assistant this project’s [GitHub repository and guides](../../README.md), along with your hardware model and intended operating system, and ask it to help adapt and verify the steps for your platform.

This guide covers older 64-bit Intel and AMD Windows PCs. The Surface Pro 5 was used to test the procedure; other makes and models have not yet been verified.

> **This guide replaces Windows with Xubuntu.** The installation steps erase Windows, installed programs, and files on the selected PC disk. This is **not a dual-boot setup**. Back up and verify anything you want to keep before installing. Writing the installer also erases the selected USB flash drive.

## Goal and our tested example

We repurposed a Surface Pro 5 that was no longer a suitable Windows 11 upgrade candidate. Xubuntu uses the Xfce desktop and has modest system requirements, making it a useful option to try on an older PC. Hardware support still varies by model, so we tested it from USB before committing to an installation. See [Xubuntu system requirements](https://xubuntu.org/download/) and the [Linux Surface device matrix](https://github.com/linux-surface/linux-surface/wiki/Supported-Devices-and-Features).

**Our result:** Xubuntu installation and basic hardware checks are complete on the Surface Pro 5. Internal-disk boot and login, display readability, keyboard, trackpad, Wi-Fi, sound, USB ports, Bluetooth mouse use, touchscreen selection and Firefox one-finger touch scrolling passed the owner's checks. Touch required the Surface-specific setup below. The installed system reports Ubuntu 24.04.5 LTS, Surface kernel `7.3.4-2-surface` and Secure Boot enabled. After idle screen blanking, moving the mouse restored the desktop without a password; the owner confirmed all tested functions still worked. A Bluetooth management-app crash remains a documented limitation.

## Follow the guide with an AI assistant

You can follow these steps yourself, use an AI chatbot alongside the guide, or ask an AI assistant to walk you through the installation one step at a time. The [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md) defines the hardware and setup guide role for this project.

1. Open the AI chatbot of your choice. Copy the Hardware Guru persona prompt into the chat or attach it if your chatbot supports files.
2. Add this component document to the chat, either as an attachment or by copying its contents. Tell the assistant the make and model of the PC you are dedicating to the system and that you intend to **erase Windows and replace it with Xubuntu**, not set up dual boot.
3. Ask, for example: “Using the attached Hardware Guru prompt and installation guide, walk me through installing Xubuntu on my PC one step at a time. Help me test the hardware and troubleshoot any problems.”
4. If something looks different or a step fails, describe what happened and paste or attach a screenshot if the chatbot supports images. Include any error message and explain which step you reached. Review the assistant's advice against the device and official documentation before making changes, particularly when selecting a disk or changing boot settings.

An AI chatbot can give guidance without having access to your computer; it can perform actions only if its tools, connection and permissions support them. Keep passwords, recovery keys, private keys and other sensitive information out of the chat and screenshots. You are responsible for verifying the target disk and backing up files before confirming an erase.

## AI-assisted troubleshooting with phone photos and ChatGPT

When the PC is showing an installer, boot menu or error that is difficult to describe, use an iPhone, Android phone or another camera phone to photograph the screen and discuss it with ChatGPT on a separate development computer, such as a Mac, Windows PC or Linux computer. This is useful before remote administration is available, or when the PC cannot reach its desktop.

1. Take a clear photo with your phone. Include the whole dialog or error message and enough of the surrounding screen to show where you are. Check that small text is readable and that no passwords, recovery keys or other sensitive information are visible.
2. Send the photo to your development computer using a method your devices support: AirDrop from an iPhone to a Mac, a text or picture message you can open on the computer, or an email to yourself with the photo attached. Open the message or email on the development computer and save the photo if needed. Check that the transferred image is still readable; if messaging reduces its quality, email the full-size photo instead. The transfer is between your phone and development computer; it does not need to connect to the Xubuntu PC.
3. On the development computer, open the received photo and copy the image, then paste it into your ChatGPT troubleshooting chat (Command + V on a Mac, or Ctrl + V on Windows/Linux), where image attachments are available. Check that an image attachment appears before sending. If pasting is unavailable, drag the photo file into the chat or use the attachment control. Keep the installation guide and hardware details in that chat, and explain which step you reached, what you expected and what happened. See [ChatGPT image inputs](https://learn.chatgpt.com/docs/image-inputs) for image guidance.
4. Ask ChatGPT to explain the visible message and suggest one next step at a time. For example: “This is my Surface Pro 5 while following Step 4 of the attached Xubuntu guide. What does this screen mean, and what should I check next? Ask me for any text you cannot read.”
5. Review the suggested step before carrying it out on the PC. Afterward, take and share another photo or paste the exact output, then report whether the result matched the expected behavior. Continue until you can verify the fix, and record the working steps and any remaining issues.

A photo gives the assistant context; it does not give it control of the PC. Check any commands and disk-erasing or boot-setting changes against this guide and the relevant official documentation. If the assistant misreads the image, type the exact message rather than acting on its guess.

## Additional video guides

For additional information and step-by-step demonstrations, there are many YouTube videos about replacing an older Windows installation with Linux. For example:

- [Video guide 1](https://youtu.be/H669Fwtv-3o?is=DmmLnhoc-4E1Gzoq)
- [Video guide 2](https://youtu.be/6_EHEmz_j4o?is=UQuyp5c_2rvv5t-I)

These examples may use different hardware, Linux distributions, or installer versions. Follow the instructions appropriate for your device and review the selected disk carefully before confirming any erase operation.

## What you need

- A compatible 64-bit Intel or AMD Windows PC, power adapter, keyboard and pointing device. The PC download may be labeled **amd64**; it works on compatible 64-bit Intel and AMD processors. See [Xubuntu system requirements](https://xubuntu.org/download/).
- A computer with internet access to prepare the installer, and a USB flash drive whose contents can be erased.
- A separate backup destination for important files, plus any Windows recovery information you need. Check the model and applicable installation documentation before proceeding.

## Step 1: Start Windows and check the existing hardware

1. Start the computer in its current operating system before changing it. Record the model, operating-system version, installed memory (RAM) and internal-disk capacity. Confirm the reported RAM matches the expected amount; this is an inventory check, not a full memory diagnostic. Investigate crashes or suspected memory faults before installation.
2. Open a browser and load a web page to verify internet access. Record whether you used Wi-Fi or wired Ethernet.
3. Test Bluetooth if present, using a known working device where available. Record unavailable or untested features explicitly.
4. Type a short sentence to check the keyboard. Test pointer movement, clicking, double-clicking and scrolling with the trackpad if present, or a mouse otherwise.
5. Check the screen for readable text and usable display output. Test touch selection and scrolling if a touchscreen is present. Mark touchscreen checks not applicable on computers without one.
6. Check other hardware you will need, such as speakers and USB ports. Record failures now so pre-existing problems can be distinguished from Linux compatibility issues.

**Check:** Keep a short baseline of working, failing, untested and not-applicable components. Do not infer that a feature works merely because the computer starts.

## Step 2: Back up the old computer

Copy important files, including photos, videos, music and documents, to an external drive or NAS and verify that they can be read there. Save recovery information for any encrypted disks separately. This guide erases the selected PC disk and replaces Windows with Xubuntu; do not proceed if you need Windows or files that have not been backed up. Disconnect the backup device before installation to avoid selecting it by mistake.

**Our experience:** We copied important files to a 32 GB card and removed it from the Surface before continuing.

## Step 3: Download Xubuntu and prepare the USB drive

1. Download a suitable 64-bit PC image from [Xubuntu downloads](https://xubuntu.org/download/). Follow the published integrity-verification instructions for the image.
2. Install a USB image-writing application appropriate for the computer you are using to prepare the installer. [Xubuntu’s installation guide](https://docs.xubuntu.org/user/C/installation.html) lists options. We used balenaEtcher on a MacBook.
3. Insert the flash drive. In the writing app select the Xubuntu ISO and carefully select the flash drive, then write and validate it. Writing erases that flash drive. Eject it when finished.

**Check:** The writer reports success. The USB is installation media; a simple copy of the ISO file is not the same thing.

## Step 4: Try Xubuntu on the PC

1. With the PC powered off, connect the USB drive to a data-capable port and connect power. Use the manufacturer’s boot-from-USB procedure; boot controls and firmware settings differ by model.
2. Start the live or **Try Xubuntu** session. Trying the live session does not itself install Xubuntu or erase Windows; do not start the installer or select a disk-erasing option while testing. Wait for the desktop.
3. Test the keyboard, trackpad if present (otherwise a mouse), screen and any touchscreen. Adjust display scaling, font size and browser zoom if text is too small. Also test Wi-Fi, internet access in a browser, Bluetooth if needed, sound, USB ports and other hardware you intend to use. Record anything that fails. A live session may not show exactly the same behavior as the installed system.

**Our check:** The keyboard and trackpad worked, and Firefox could browse the web. The touchscreen was unresponsive. We proceeded knowing that it needed further work. See [Xubuntu installation documentation](https://docs.xubuntu.org/user/C/installation.html).

### If live-USB Wi-Fi is unavailable

Connect a compatible wired Ethernet adapter and cable, then verify internet access in a browser. If needed, boot the live USB with the adapter already attached. Once wired internet works, use it during installation and configure the Wi-Fi driver afterward on the installed system, checking the exact adapter and installed kernel. Adapter support must be tested on the target PC. This is the preferred fallback rather than transferring driver packages on a second USB drive.

## Step 5: Install Xubuntu on the internal disk

1. Once the backup and target disk are verified, start **Install Xubuntu** from the live desktop. Follow the installer for language, network and account choices.
2. At the storage or installation-type step, choose the option labeled **Erase disk and install Xubuntu**, or the equivalent wording for your installer. Do not choose an option to install alongside Windows: this guide does not configure dual boot.
3. Carefully review the selected internal disk and the proposed changes before confirming. **The selected disk will be erased, including Windows, installed programs and files.** Do not copy another computer's disk or partition names. If the selected disk or proposed changes are unclear, stop before confirming.
4. Complete installation, then follow Step 6 to restart into the installed system and test it.

**Our check:** The installation completed and the Surface reached its desktop login. Touch still required additional setup.

## Step 6: Boot from the internal disk, test and fix critical issues

1. Restart when the installer directs, remove the USB when prompted and boot Xubuntu from the internal disk. Log in. If the installer desktop returns, shut down, remove the USB and start again; do not repeat disk erasure.
2. Check the screen and adjust display scaling, font size and browser zoom if text is too small. Use Xubuntu's display and appearance settings as appropriate; verify that dialogs and controls remain usable.
3. Test the keyboard, trackpad if present (otherwise a mouse), and touchscreen if available. Check pointer movement, clicking, typing and scrolling.
4. Verify internet access by opening a fresh web page. Test Wi-Fi or Ethernet as intended. Pair a Bluetooth device if needed and verify actual use, rather than discovery alone. Play audio and test volume and mute. Test each USB port with a mouse or spare flash drive; open a file and safely eject storage afterward. Compare with the original-OS baseline and live-session checks.
5. Resolve critical failures using guidance for the exact hardware and installed release. If internet access is unavailable, establish a supported temporary connection or a verified offline driver path before relying on online installation commands. Record the issue, actual fix and result; a planned fix is not a passed test.
6. Record the installed release, kernel and Secure Boot state using the commands below. Install available regular current-release updates and restart before repeating affected checks. If offered a new Ubuntu release during initial setup, choose **Don't Upgrade** and finish verifying the current installation first. Regular software/security updates are separate from a release upgrade; completion of those updates was not recorded in this acceptance test.

   ```bash
   cat /etc/os-release
   uname -r
   mokutil --sb-state
   ```

7. Restart with the installer USB removed and repeat affected checks to confirm fixes persist, including touch and Firefox one-finger scrolling on a Surface. With power connected, leave the computer idle for 20–30 minutes, then wake the display, unlock if requested and retest controls and networking. Record whether a password is required. Server sleep, lid and power-loss recovery checks are separate follow-up work; a working desktop alone does not establish 24/7 reliability.

**Check:** The computer boots from its internal disk without the installer USB, text is readable, required controls and internet work, and unresolved hardware issues are clearly recorded. Finish critical fixes before continuing to service setup.

**Our check:** The owner confirmed all requested installed-system tests passed: boot/login, display, keyboard/trackpad, Wi-Fi, touchscreen selection, Firefox one-finger touch scrolling, sound, Bluetooth mouse use and USB ports. After idle screen blanking, moving the mouse restored the desktop without a password and all tested functions still worked. The Bluetooth app error below did not stop the mouse from working.


## Optional: Troubleshoot a Surface touchscreen

This section applies to a Surface with touchscreen problems. Other PCs should use troubleshooting guidance for their own hardware; do not install Surface-specific software on them.

The appropriate fix depends on model, distribution, kernel and Secure Boot. Keep a working keyboard and a recovery path available. Consult the current [Linux Surface installation and setup guide](https://github.com/linux-surface/linux-surface/wiki/Installation-and-Setup) and its device matrix before changing kernel or boot settings.

1. On the installed system, check the running kernel with `uname -r` and Secure Boot state with `mokutil --sb-state` if available. On our Surface the generic kernel was running and Secure Boot was enabled before the fix.
2. Follow the Linux Surface guide for the Ubuntu-based distribution to add its verified signing key and package repository. Our recorded installation included `linux-image-surface`, `linux-headers-surface`, `iptsd` and `libwacom-surface`.
3. If Secure Boot is enabled, follow the project's current Secure Boot instructions, including certificate enrollment where required, before booting the Surface kernel. Do not assume enrollment succeeded simply because the package installed.
4. Restart, verify the running kernel with `uname -r`, then test touch selection and Firefox scrolling. Test again after another restart.

**Our check:** The system later reported `7.3.4-2-surface`, and the owner confirmed one-finger scrolling in Firefox after restarting. A subsequent installed-system check confirmed Ubuntu 24.04.5 LTS, running kernel `7.3.4-2-surface` and `SecureBoot enabled` from `mokutil --sb-state`. This confirms the Surface kernel is running with Secure Boot enabled; the exact certificate-enrollment steps were not recorded. The exact Firefox scrolling configuration remains to be documented; do not assume it is reproduced by the kernel installation alone.

## Bluetooth management-app error

During installed-system testing, the owner paired a Bluetooth mouse and reported that it continued working after an internal-error dialog appeared. The photographed report identifies `/usr/bin/blueman-applet`, package `blueman 2.3.5-3build1`, crashing with `gi.repository.GLib.GError`. The complete error extends beyond the photographed window, so the precise cause is unconfirmed. The MacBook test produced a similar report from the same package; this does not establish a shared root cause or a hardware fault.

If this occurs, capture the full error details and record whether the connected device still works. Install available regular current-release updates and retest after restarting; this is a recommended follow-up, not a verified fix. Investigate recurring errors or failed reconnection before marking Bluetooth fully reliable. See also the [MacBook Bluetooth troubleshooting procedure](01a_xubuntu_intel_macbook.md#troubleshoot-a-bluetooth-management-app-error).

## Screen lock and power behavior

On any PC, check that it remains awake and connected when idle and, for laptops, when the lid is closed if that is how it will be used. Verify the alarm after idle, power loss and restart. Screen blanking is different from putting the whole computer to sleep.

### Our Surface settings

On November 21, 2026, the owner authorized disabling automatic screen locking when the screensaver activates, so the future touchscreen dashboard can be reached after idle. The setting was changed remotely and read back successfully. The owner then reported that, while connected to power, the screen went black and returned on mouse movement without requiring a password. Anyone with physical access may use the unlocked session. Locking on suspend and other lock mechanisms were not changed.

The display was configured to blank after 15 minutes on AC and 10 minutes on battery. In the final installation check, the owner again observed a black screen, moved the mouse and returned directly to the desktop without a password. All requested hardware and network tests still worked afterward. This verifies the observed idle/wake behavior, not uninterrupted networking or services throughout the idle interval.

### Optional: Return from idle without a password

Our Surface behavior comes from disabling **locking when the screensaver activates**, rather than extending the display timer. A later remote inspection confirmed `/lock/saver-activation/enabled` is `false`. Display blanking remains 15 minutes on AC and 10 minutes on battery; locking on suspend/hibernate remains enabled. Anyone with physical access can resume the idle session without a password.

To reproduce this setting for the logged-in desktop user:

1. Open Terminal on the Xubuntu computer, or connect by SSH as that same desktop user. Run these commands without `sudo`:

   ```bash
   xfconf-query -c xfce4-screensaver -p /lock/saver-activation/enabled --create -t bool -s false
   xfconf-query -c xfce4-screensaver -p /lock/saver-activation/enabled
   ```

2. Confirm the second command prints `false`. This changes automatic locking on screensaver activation; it does not sign in at boot, unlock an already locked screen or disable locking on suspend. If currently locked, unlock once normally.
3. Leave the computer idle, then wake the display and verify the result using the checks below. Confirm the setting and behavior again after a restart.
4. To restore password locking when the screensaver activates, run:

   ```bash
   xfconf-query -c xfce4-screensaver -p /lock/saver-activation/enabled -s true
   ```

To keep automatic locking but wait longer before the display blanks, use **Settings → Power Manager → Display** to adjust the plugged-in and battery blanking timers separately. Screen-lock timing is configured separately in the screensaver preferences; changing the display timer alone may not delay a lock. The subsequent never-blank configuration below supersedes the AC timers on both tested computers.

### Optional: Never blank the display while plugged in

The owner later requested this on both the Surface and Intel MacBook. The earlier 15-minute AC blanking setting above is historical; the current AC blanking, display-sleep and display-off timers are all **Never** (`0`). Battery display timers remain 10 minutes to blank, 15 minutes to display sleep and 30 minutes to display off. Display sleep here means monitor power management, not whole-system suspend.

1. As the logged-in desktop user, run without `sudo`:

   ```bash
   xfconf-query -c xfce4-power-manager -p /xfce4-power-manager/blank-on-ac -s 0
   xfconf-query -c xfce4-power-manager -p /xfce4-power-manager/dpms-on-ac-sleep -s 0
   xfconf-query -c xfce4-power-manager -p /xfce4-power-manager/dpms-on-ac-off -s 0
   xfconf-query -c xfce4-screensaver -p /saver/idle-activation/enabled --create -t bool -s false
   ```

2. Disabling screensaver idle activation prevents its separate blank screen from taking over. This screensaver preference applies on both AC and battery; the battery display timers in Power Manager remain configured as above. In a local desktop Terminal, also run `xset s off` to clear the current X11 screensaver timer. For our SSH verification, `DISPLAY=:0 xset s off` targeted the active X11 desktop.
3. Inspect `xfconf-query -c xfce4-power-manager -lv` and `xfconf-query -c xfce4-screensaver -lv`. On both tested machines, the three AC values read back `0`, screensaver idle activation read back `false`, and the active X11 DPMS standby/suspend/off timers were all zero. Locking on suspend/hibernate remains enabled. Whole-system sleep and lid behavior were not changed by this procedure.
4. Leave each computer plugged in and idle beyond the former timeout, then repeat after restart. Settings and live timers were verified remotely. The owner subsequently left both computers idle for approximately 30 minutes and confirmed neither went to sleep, completing the requested idle test. Persistence after restart has not been tested for this change.
5. To restore the previous display configuration, set `blank-on-ac` to `15`, `dpms-on-ac-sleep` to `20`, `dpms-on-ac-off` to `60`, and `/saver/idle-activation/enabled` to `true` using the respective channels above. Use `xset s default` in the local desktop Terminal to restore the current session's default X11 screensaver timer. Automatic password locking is controlled separately by the preceding section.

**Acceptance result:** The never-blank change is complete on both the Surface and Intel MacBook: configuration readback and the owner's approximately half-hour idle observation passed. This observation does not establish uninterrupted background-service operation, lid-closed behavior or recovery after power loss.

### Verify idle behavior

To check another PC:

1. Review display blanking and automatic system-sleep settings in **Xfce Power Manager**. Review screen-lock settings separately; choose whether local access should require a password for that computer's intended use.
2. Leave the computer plugged in and idle for 20–30 minutes. Wake the display and record whether it returns directly to the desktop or requires unlocking.
3. Retest the keyboard, pointing device, touchscreen if present, Bluetooth device and internet access. Record any failure or changed behavior.

**Future server checks:** Automatic system-sleep and lid behavior, battery and disk health, power-loss recovery and uninterrupted alarm/service operation remain outside the completed basic installation checks. Test these before relying on the system for 24/7 service. The idle/wake result does not establish them.

## Next

**Xubuntu installation and basic hardware acceptance are complete on our tested Surface Pro 5**, with the Bluetooth management-app crash documented above. Continue with [remote administration](02_remote_access.md) and service setup as needed. Keep server-reliability testing separate from installation completion.

Other PC models still require their own hardware checks. Record model-specific issues and the exact working procedure as you verify them; keep exploratory dead ends in the [exploration log](../EXPLORATION_LOG.md).
