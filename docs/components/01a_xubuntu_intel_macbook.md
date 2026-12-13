# 1a. Install Xubuntu on an Intel MacBook

**Using an older Windows PC, including a Surface?** Follow [Xubuntu on an older Windows PC](01_xubuntu_windows_pc.md) instead.

**Using a Raspberry Pi or another platform?** Platform-specific setup is outside this project's tested scope. See the [project repository and guides](../../README.md) for context when adapting the procedure.

This guide covers a clean installation on an Intel MacBook. The Late 2013 MacBook Pro below was used to test the procedure; other models have not been verified. Apple silicon Macs (M1 and later) are outside its scope. Boot requirements and hardware support vary by model and year, including on Intel Macs with an Apple T2 security chip.

> **This guide replaces macOS with Xubuntu.** Installation erases macOS, applications and files on the selected internal disk. This is **not a dual-boot setup**. Back up and verify anything you want to keep before installing. Writing the installer also erases the selected USB flash drive.

## Goal and our tested example

We repurposed a Late 2013 MacBook Pro for a planned dedicated Home Assistant and Alarmo server, separate from local AI experiments. We tested Xubuntu from USB before installing it on the internal SSD.

**Owner-confirmed hardware:**

- MacBook Pro Retina, 13-inch, Late 2013 (`MacBookPro11,1`).
- 2.4 GHz dual-core Intel Core i5, 8 GB 1600 MHz DDR3 and Intel Iris graphics.
- Internal SSD reported by macOS as **251 GB Flash Storage** (250.79 GB capacity). This is a capacity observation, not an SSD-health test.
- Previous operating system: macOS Big Sur 11.7.10. This model has no touchscreen.

**Our result:** Xubuntu installation and the basic post-install checks are complete on this MacBook. The owner confirmed internal-SSD boot, login, keyboard and trackpad operation, readable display/scaling, sound, USB ports, wired internet and Wi-Fi. Wi-Fi passed a speed test after a fresh boot with both the installer USB and Ethernet adapter removed. A Bluetooth mouse paired and worked, including after the idle/unlock test; one Bluetooth management-app crash remains a recorded limitation. See the troubleshooting section below.

The USB desktop identified the installer as **Xubuntu 24.04.5 LTS**. Its `/etc/os-release` reported Ubuntu 24.04.5 LTS (Noble Numbat), `VERSION_ID=24.04` and `UBUNTU_CODENAME=noble`; `uname -r` reported `7.0.0-31-generic`. **Installed-system confirmation:** `/etc/os-release` reports **Ubuntu 24.04.5 LTS (Noble Numbat)** and `uname -r` reports **`7.0.0-44-generic`**. The Ubuntu name identifies Xubuntu's base operating system. Keep these installed values separate from the live-session kernel above.

## Follow the guide with an AI assistant

Use the [AI-assisted workflow in the Windows PC guide](01_xubuntu_windows_pc.md#follow-the-guide-with-an-ai-assistant) and the [Hardware Guru persona prompt](../../prompts/03_hardware_setup.md). Supply this MacBook guide, the exact model and the decision to replace macOS rather than configure dual boot. Follow the MacBook startup and troubleshooting steps here instead of the Surface-specific instructions.

For installer screens and errors, use the [phone-photo troubleshooting procedure](01_xubuntu_windows_pc.md#ai-assisted-troubleshooting-with-phone-photos-and-chatgpt). Include the current step and exact error text, keep sensitive information out of photos, and review suggested commands and disk choices before acting. Photos provide context; they do not give an assistant control of the MacBook.

## What you need

- The target Intel MacBook, power adapter and working keyboard and pointing device.
- A computer with internet access to prepare the installer, and a USB flash drive whose contents can be erased.
- A separate backup destination, such as an external drive or NAS, and any recovery information you need.
- A compatible Ethernet adapter and network cable if Wi-Fi is unavailable. Our tested adapter is the **Apple Thunderbolt to Gigabit Ethernet Adapter**; other adapters require testing on the target MacBook.

## Step 1: Start macOS and check the existing hardware

1. Before replacing macOS, record the model, macOS version, RAM and internal-disk capacity using **Apple menu → About This Mac**. Confirm the reported memory matches the expected amount; investigate crashes or suspected hardware faults before installation.
2. Test internet access in a browser and record whether the connection is Wi-Fi or Ethernet. Test Bluetooth if needed, using a known working device.
3. Check typing, trackpad movement, clicking, double-clicking and scrolling. Check display readability, sound, USB ports and other hardware you intend to use. Touchscreen testing is not applicable to our Late 2013 model.
4. Record working, failing and untested components. Check battery condition and SSD health separately; reaching the desktop does not establish either.

**Our check:** The hardware inventory above was confirmed. With Wi-Fi turned off in macOS, the owner successfully ran an internet speed test over Thunderbolt Ethernet. Other baseline tests were not fully recorded.

## Step 2: Back up the old computer

Copy important files to an external drive or NAS and verify that you can read them there. Save recovery information separately. Disconnect backup drives before installation to avoid selecting one by mistake. Do not proceed with erasure if anything you need remains only on the MacBook.

**Our experience:** The owner confirmed that everything they wanted to keep had been moved to the NAS and the remaining internal-disk contents could be discarded. The NAS copies were not independently checked by the assistant.

## Step 3: Download Xubuntu and prepare the USB drive

1. Download a suitable **64-bit PC (amd64)** desktop ISO from [Xubuntu downloads](https://xubuntu.org/download/) and follow its published integrity-verification instructions. Despite the name, amd64 supports compatible Intel processors; this target does not require a separate Mac-specific image. Our chosen release family was Xubuntu 24.04 LTS.
2. Follow [Step 3 of the Windows PC guide](01_xubuntu_windows_pc.md#step-3-download-xubuntu-and-prepare-the-usb-drive) to write and validate the ISO, carefully selecting the USB drive by name and capacity. The writer must report success; simply copying the ISO file does not create equivalent installation media.
3. Safely eject the USB when writing and validation finish.

**Our check:** We reused the existing Xubuntu installer USB from the Surface installation. It reached the MacBook live desktop and displayed **Install Xubuntu 24.04.5 LTS**. A standard amd64 installer does not need rewriting solely because the target is an Intel Mac; its release and hardware compatibility still need checking.

## Step 4: Boot from USB and test the MacBook

These startup steps were tested on our Late 2013 MacBook Pro. See also [Ubuntu's Mac USB startup instructions](https://ubuntu.com/tutorials/create-a-usb-stick-on-macos).

1. Shut down the MacBook, connect power and insert the installer USB. If using wired networking, attach the Ethernet adapter and cable before startup.
2. Turn on the MacBook and immediately hold **Option (⌥ / Alt)** until the startup manager appears.
3. Select the external USB entry labeled **EFI Boot** with the arrow keys and press **Return**. Our startup manager also showed **Macintosh HD**, the internal macOS disk.
4. At GRUB, select **Try or Install Xubuntu** and press Return, or let its countdown proceed. Our MacBook reached the live desktop directly without a separate Try/Install selection screen. Leave **Install Xubuntu** unopened while testing; booting the live session does not itself erase macOS.
5. Make the Retina display readable using the scaling procedure below. Then test trackpad movement and double-click **Home** to open it. Check typing, clicking and scrolling as well.
6. Connect to the intended network and verify internet access in Firefox. If Wi-Fi is unavailable, use the wired procedure below.
7. Test Bluetooth if needed, sound, USB ports and other required hardware. Record failures before committing to installation; live-session behavior can differ from the installed system.

**Our check:** Trackpad movement and double-clicking Home worked. Window Scaling 2x made the desktop usable. The network menu initially showed **No network devices available** despite **Enable Networking** being checked. The wired adapter subsequently provided working internet. These are live-session results; the installed-system checks are recorded in Step 6.

### Make the Retina desktop easier to read

1. On the MacBook running Xubuntu, press **Fn + Option (Alt) + F2**, enter `xfce4-appearance-settings` and press Return. Alternatively, open **Settings → Appearance** from the applications menu. On our keyboard, Option + F2 alone changed brightness; Fn was needed to send F2 to the launcher.
2. Under **Appearance → Settings**, set **Window Scaling → 2x**. Reopen applications that do not resize immediately.
3. Check that menus, file-manager windows and installer dialogs remain readable and fit on screen. Restore 1x if the result is unsuitable.

**Our check:** The owner confirmed 2x was sufficient; no additional font-size or DPI changes were needed. If further adjustment is necessary, use the [Xfce Appearance settings](https://docs.xfce.org/xfce/xfce4-settings/appearance) to adjust fonts or DPI gradually. Those alternatives were not tested here. Browser zoom is separate from desktop scaling. Live-session settings may be lost after restart and should not be assumed to transfer to the installed system.

### If live-USB Wi-Fi is unavailable, use wired Ethernet

1. Connect the Ethernet adapter and network cable to the MacBook and router or network. If needed, restart the live USB with the adapter already attached, then restore 2x scaling.
2. Open Firefox and load a web page to verify internet access. Seeing an adapter listed is not a passed internet test.
3. Keep the working connection attached during installation. Check Wi-Fi afterward on the installed system; no second USB drive for driver transfer is needed in this workflow.

**Our check:** After rebooting the live USB with the Apple Thunderbolt to Gigabit Ethernet Adapter attached, the owner restored scaling and successfully ran a Firefox speed test. This confirmed Linux live-session internet access separately from the earlier macOS test.

The adapter was identified in macOS under **About This Mac → System Report → Hardware → Thunderbolt** as an Apple Inc. Thunderbolt to Gigabit Ethernet Adapter, device ID `0x8003`, vendor ID `0x1`, device revision `0x1`, firmware `5.5`. These are Thunderbolt identifiers, not the Ethernet controller's PCI IDs. The active macOS service was **Thunderbolt Ethernet**, not the separate inactive USB Ethernet service.

## Step 5: Install Xubuntu on the internal disk

1. Verify backups, disconnect backup drives and keep power and the working Ethernet connection attached. Open **Install Xubuntu** and follow the language, keyboard, network and account screens. Our recorded selections were **English**, **US keyboard** and **Wired Internet**.
2. For this project's full graphical setup, choose **Xubuntu Desktop** rather than **Xubuntu Minimal**. Desktop was the intended choice; the original record did not confirm the final selection.
3. At **Optimise your computer**, consider **Install third-party software for graphics and Wi-Fi hardware** and **Download and install support for additional media formats**. These were recommended for this installation, but their selection and resulting package installation were not confirmed. Do not assume Wi-Fi was fixed by the installer.
4. Choose **Erase disk and install Xubuntu**, or equivalent wording. Our recorded storage screen showed this selected, **Advanced features: None selected**, and Manual installation unselected. This follows the clean-replacement decision, without a macOS dual-boot partition.
5. Review the internal SSD's model and capacity and all proposed changes before confirming. **The selected disk will be erased, including macOS, applications and files.** Do not select the installer USB or copy another machine's disk names. Stop if the target is unclear.
6. Complete installation, then follow Step 6 to start from the internal SSD and test the installed system.

**Our check:** The owner confirmed installation completed successfully and the MacBook booted Xubuntu from its internal SSD. The completion report does not establish every installer option; the Desktop and optional-software choices above remain recommendations where final selections were not recorded.

## Step 6: Boot from the internal disk, test and fix critical issues

1. Restart when directed, remove the installer USB when prompted and boot from the internal SSD. Log in. If the live installer desktop returns, shut down, remove the USB and start again; do not repeat disk erasure.
2. Check display readability and repeat the scaling adjustment if needed. Confirm settings remain usable after restart. Type a sentence and test trackpad movement, clicking, double-clicking, dragging and two-finger scrolling.
3. Verify wired internet in a browser with the Ethernet adapter. Then open the network menu, check **Enable Wi-Fi**, choose **Available networks**, select your network and enter its password locally. A Wi-Fi entry labeled **disconnected** does not by itself mean a driver is missing.
4. Once Wi-Fi connects, disconnect Ethernet and load a fresh web page or run a speed test. Shut down, remove both the installer USB and Ethernet adapter, boot from the internal SSD and repeat the Wi-Fi test. Use the Broadcom troubleshooting section only if this fails.
5. Play audio and test volume and mute. Pair a Bluetooth device and verify actual use, rather than discovery alone. Test each USB port with a mouse or spare flash drive; open a file and safely eject storage afterward. Record any errors.
6. Record the installed release and kernel with `cat /etc/os-release` and `uname -r`. Install regular software and security updates through **Software Updater** when offered, then restart and repeat affected checks. If offered a new Ubuntu release during initial setup, choose **Don't Upgrade** and finish verifying the current installation first. Updating current-release packages is separate from a release upgrade. Completion of these regular updates has not yet been reported for our MacBook.
7. With power connected and the lid open, leave the computer idle for 20–30 minutes. Move the mouse, unlock if requested and retest Wi-Fi, mouse and trackpad. Record the behavior; successful use after unlocking does not establish uninterrupted service while idle.

**Our check:** Internal-SSD boot and login, keyboard/trackpad checks, display/scaling checks, sound and USB ports passed. Wired internet passed an installed-system speed test. Wi-Fi worked without Ethernet and passed another speed test after booting with both the USB installer and Ethernet adapter removed. The owner also rechecked the USB live session, where Wi-Fi remained unavailable. The Bluetooth mouse paired and continued working despite one management-app crash. The idle/unlock check passed as described below.

## Troubleshoot Broadcom Wi-Fi

Use these read-only commands on the system being diagnosed:

```bash
cat /etc/os-release
uname -r
lspci -nnk | grep -A3 -i network
modinfo wl
```

**Our live-session findings:**

- Broadcom BCM4360 802.11ac dual-band wireless adapter, PCI ID `14e4:43a0`, revision 03; Apple subsystem `106b:0112`.
- Kernel driver in use: `bcma-pci-bridge`; listed module: `bcma`.
- `modinfo wl` returned `modinfo: ERROR: Module wl not found.` The Broadcom STA `wl` module was unavailable through the live kernel's module lookup.
- The network menu offered no usable network device. This was not a successful Wi-Fi connection despite the controller appearing in `lspci`.

**Our installed-system result:** Wi-Fi worked without a separate post-install driver procedure. The installed-system crash report listed the proprietary `wl` module, and the owner verified wireless internet after a fresh internal-SSD boot with no Ethernet adapter attached. The exact installer action or package that supplied the driver was not recorded. Do not repeat the live-session diagnosis or install replacement drivers when installed Wi-Fi already works.

**If Wi-Fi still fails on another installation:** Establish wired internet, check the installed release, running kernel and driver availability with the commands above, and investigate an appropriate driver using Ubuntu guidance, including the [Broadcom STA package](https://packages.ubuntu.com/noble/amd64/broadcom-sta-dkms). Account for kernel compatibility, headers and dependencies. No manual driver-installation command was verified here. Test wireless internet with Ethernet disconnected and repeat after restart before marking Wi-Fi working.

An offline driver-transfer approach was considered but not performed. The successful wired installation workflow replaced it; live-USB driver changes should not be assumed to persist or transfer to the installed system.

## Troubleshoot a Bluetooth management-app error

Our Bluetooth mouse paired and worked, but Ubuntu displayed an internal-error report for `/usr/bin/blueman-applet`, package `blueman 2.3.5-3build1`. The report identified a crash involving `gi.repository.GLib.GError`; the full error text was not captured. It also flagged outdated package versions. This identifies the failed management application, not a confirmed hardware or driver fault. The mouse continued working after **Don't Send** dismissed the report, and it worked after the idle/unlock test. No further errors were reported at that point.

1. If the dialog appears, expand **Details** and record the executable, package, full error and whether the device still works. Dismissing the report does not fix the cause.
2. Install available regular current-release updates, restart and test Bluetooth reconnection and use. This is a recommended follow-up, not a verified fix for our observed crash.
3. If the error recurs, capture its complete details and investigate that error before changing Bluetooth packages or drivers. Record recurring errors or failed reconnection as unresolved.

## Screen lock and power behavior

For the planned dedicated server, review Xfce Power Manager and verify the MacBook remains awake and connected while idle and, if intended, with the lid closed. Screen blanking is different from suspending the whole computer. Check battery condition, startup after power loss where supported, and service recovery after restart before relying on 24/7 operation.

**Initial idle check:** With power connected and the lid open, the screen went black. Moving the mouse brought up an unlock screen requiring the login password and **Unlock** button. After unlocking, the desktop, Wi-Fi, Bluetooth mouse and trackpad worked.

### Optional: Match the Surface's return from idle without a password

The owner subsequently requested the same idle behavior as the Surface. Inspection showed identical display blanking settings on both computers: **15 minutes on AC** and **10 minutes on battery**. The Surface had automatic locking on screensaver activation disabled; the MacBook had no explicit override for that property and had been observed to require unlocking.

1. Follow [Return from idle without a password](01_xubuntu_windows_pc.md#optional-return-from-idle-without-a-password) as the MacBook's logged-in desktop user. The same `xfconf-query` commands apply; no MacBook-specific command or administrator privilege is needed.
2. Confirm `/lock/saver-activation/enabled` reads `false`. If already locked, unlock once normally. Display blanking remains enabled, and locking on suspend/hibernate remains separate.
3. With power connected and the lid open, leave the MacBook idle for 20–30 minutes. Move the mouse and confirm the desktop returns without a password, then retest Wi-Fi, Bluetooth mouse and trackpad. Repeat after restart to check persistence.
4. To restore automatic idle locking, use the `-s true` command in the linked procedure. To lengthen display blanking instead, adjust **Settings → Power Manager → Display** and review screensaver lock timing separately.

**Earlier lock-setting change:** The MacBook's `/lock/saver-activation/enabled` was set to `false` and read back successfully. `/xfce4-power-manager/lock-screen-suspend-hibernate` remains `true`; display blanking at that stage was 15 minutes on AC and 10 minutes on battery, matching the Surface's inspected settings. The never-blank configuration below supersedes that AC timer. Anyone with physical access can resume the idle session. The subsequent never-blank test below closes the requested idle-setting changes; persistence after restart remains untested.

### Optional: Never blank the display while plugged in

The owner subsequently requested never-blank behavior on both computers. Follow the [shared never-blank procedure](01_xubuntu_windows_pc.md#optional-never-blank-the-display-while-plugged-in), including disabling the separate screensaver idle activation and clearing the current X11 screensaver timer. This supersedes the earlier 15-minute AC display timeout.

**Current verified settings:** MacBook AC blanking, display-sleep and display-off timers are all `0` (Never). Screensaver idle activation is `false`; this preference applies on both AC and battery. Battery display timers remain 10/15/30 minutes for blank/sleep/off. The live X11 DPMS timers were all zero, and its screensaver timer was cleared. Automatic screensaver locking remains disabled and locking on suspend/hibernate remains enabled. Whole-system suspend and lid behavior were not changed. The owner subsequently left both the MacBook and Surface idle for approximately 30 minutes and confirmed neither went to sleep. Configuration readback and this idle observation complete the requested never-blank change. Persistence after restart remains untested. See the linked procedure for readback and restoration commands.

**Future server checks:** This test does not establish whether the whole system suspended or networking remained available throughout idle. Lid-closed operation, uninterrupted services while idle, power-loss recovery, battery condition and SSD health remain unverified. Complete these checks when preparing the dedicated server. The [Windows PC guide's power discussion](01_xubuntu_windows_pc.md#screen-lock-and-power-behavior) explains the shared concerns; its Surface settings and results do not establish MacBook behavior.

## Next

**Xubuntu installation and basic hardware acceptance are complete on our tested MacBook**, with the Bluetooth app crash noted above. Continue with [remote administration](02_remote_access.md); server reliability and application setup are separate follow-up work.

The planned software is **Home Assistant Container**, a **SONOFF Zigbee coordinator**, **ZHA** initially, and **Alarmo through HACS**, with backups to the existing NAS. Zigbee2MQTT with an MQTT broker remains an alternative. Home Assistant Container does not include the Home Assistant OS add-on system. SSH access and Docker installation have since been verified in [remote administration](02_remote_access.md) and [Docker installation](03_docker.md). These planned application services, coordinator access and backup/recovery have not been verified on this MacBook; the Surface's manual Alarmo installation does not confirm the planned HACS path.

Record subsequent updates, battery and SSD health, server-readiness tests, working fixes and remaining limitations as they are verified. Keep exploratory dead ends in the [exploration log](../EXPLORATION_LOG.md).
