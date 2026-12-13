# 6. Set up the Home Assistant phone app

## Goal and why we chose this setup

Home Assistant's **web interface** opens in a browser. The official **Home Assistant Companion App** is an installed phone app that displays your dashboards and adds phone integration, including push notifications and optional location and sensor reporting. It connects to your existing Home Assistant server; it does not create another server. It is separate from the WiZ app and Apple's Home app.

This guide works with **Home Assistant Container on an older PC or Intel MacBook running Xubuntu**. We call either machine the **Home Assistant computer**. The phone setup is the same for both; use your computer's own address and Home Assistant account. The numbered phone instructions use an iPhone; Android users can follow the same test sequence with their platform's permission and settings screens.

At home, the app connects over your home network. Away from home, a VPN or Home Assistant Cloud provides access to dashboards and device controls. **Ordinary push notifications can arrive over cellular without either VPN or Home Assistant Cloud**, provided the computer and phone have internet connectivity and notifications are configured. Receiving a message does not establish a remote dashboard connection. See the official [notification details](https://companion.home-assistant.io/docs/notifications/notification-details/) and [remote-access guide](https://www.home-assistant.io/docs/configuration/remote/).

The proof of concept needs only the **one working light from component 04**. Install the app, test locally, test cellular notification delivery, then set up and test remote control. No additional sensors or hardware are required.

## Follow the guide with an AI assistant

Use this guide with the [configuration guide persona](../../prompts/05_configuration_guide.md). For example:

> Help me connect the Home Assistant Companion App to my Xubuntu PC or Intel MacBook. Guide me one screen at a time. Test the single light and a manual push notification on home Wi-Fi, then test cellular notifications without VPN. Next help me configure VPN access and test remote light control. Create a reusable test-notification script. Keep passwords private and record each test separately.

1. Tell the assistant which computer hosts Home Assistant and its local address. If several installations appear, identify the intended one before signing in.
2. Install the phone apps yourself and enter credentials and permission choices privately. Share screen descriptions or screenshots with sensitive information removed when needed.
3. The assistant can help configure the notification script and find the correct phone notification action through authorized access to Home Assistant. You confirm actual message delivery and physical light behavior.
4. Follow the numbered installation and test steps below together. The assistant should not mark a phone test as passed without your confirmation.
5. If administrator access is needed on Xubuntu, use the single-line SSH/password handoff in [component 04](04_home_assistant.md#our-assisted-workflow-and-password-handoff). Enter passwords in Terminal or the relevant app, never in chat.

For a manual installation, follow the same steps directly. The Home Assistant configuration below uses its visual editors and requires no YAML.

## Additional guides

Use the current official [Companion App setup guide](https://companion.home-assistant.io/docs/getting_started/), [basic notification guide](https://companion.home-assistant.io/docs/notifications/notifications-basic/), and [Tailscale installation guides](https://tailscale.com/docs/install). Screen labels can change between releases.

## What you need

- A running [Home Assistant installation](04_home_assistant.md) on the Xubuntu PC or Intel MacBook, with one working light. Keep its fixture switch powered on.
- Your Home Assistant account and the computer's current local address, such as `http://192.168.1.50:8123`. This example is a placeholder; substitute your actual address.
- The [Home controls dashboard](05_Custom_Dashboards.md) if created. The default Overview dashboard also works for the light test.
- A supported phone, its app store account, home Wi-Fi, and cellular data for off-network testing.
- Internet access on the Home Assistant computer for ordinary push notifications and VPN setup.
- An administrator account in Home Assistant for creating users and the test script, and Xubuntu administrator access for installing VPN software.

The phone need not use the bulb's 2.4 GHz Wi-Fi band. It needs a home network that can reach the Home Assistant computer; an isolated guest network may prevent this.

## Step 1: Install and connect the Companion App

1. Connect the phone to home Wi-Fi.
2. Open the App Store, find the official **Home Assistant** app through the [official setup guide](https://companion.home-assistant.io/docs/getting_started/), and install it. Check current phone/OS compatibility in the listing.
3. Open the app and choose **Connect to my Home Assistant**, or the equivalent welcome option. Allow **Local Network** access when requested.
4. Select your discovered Home Assistant instance. If it does not appear, enter the computer's verified URL manually: `http://YOUR_COMPUTER_IP:8123`.
5. Sign in with an account on this Home Assistant installation. This is different from the Xubuntu login, WiZ account, and Apple ID. Do not use `localhost` or a development computer's SSH-tunnel address on the phone: those addresses refer to a different device.
6. Give the phone a recognizable, unique registration name, such as **Alex iPhone**. Each phone will have its own notification destination.
7. Follow the connection-security prompts. For local HTTP, configure your trusted home network as described in the [connection-security guide](https://companion.home-assistant.io/docs/getting_started/connection-security-level/). On iOS, Wi-Fi network recognition may need location permissions; location/presence reporting and notification permission are separate choices.
8. Allow **Notifications**. Under **iPhone Settings → Notifications → Home Assistant**, enable **Lock Screen**, **Notification Center**, **Banners**, and the desired sound options. Select **Banner Style → Persistent** to keep Home Assistant banners from automatically disappearing after a few seconds while the phone is unlocked. Critical Alerts are not needed for this basic test.
9. In Home Assistant, confirm the phone appears under **Settings → Devices & services → Mobile App**.

**Check:** The phone displays the intended Home Assistant installation over home Wi-Fi.

## Step 2: Create and test a reusable notification

Use a manually run script as a small maintenance tool. It sends a harmless message without needing an event or additional hardware. This test sends **from Home Assistant to the phone**.

1. On the Home Assistant computer or another connected browser, open **Settings → Automations & scenes → Scripts**.
2. Select **Create script → Create new script** (wording may vary).
3. Select **Add action**, search for your phone's notification action, and choose **Send a notification via mobile_app_…** for the phone registered in Step 1. Select the actual registered action; do not guess its name. See the [official notification instructions](https://companion.home-assistant.io/docs/notifications/notifications-basic/).
4. Set **message** to **Home Assistant maintenance notification test**. If a title field is available, use **Maintenance test**. Leave other optional fields at their defaults.
5. Save the script as **Send test notification — Alex iPhone**, substituting the phone's name.
6. Run the script from its menu or script page. Confirm the message arrives on the phone.
7. With the phone unlocked, run the script again and confirm the banner stays visible long enough to read; dismiss it when finished. If it disappears too quickly, check **iPhone Settings → Notifications → Home Assistant → Banner Style → Persistent**. This controls banner display, not notification delivery or bypassing Focus/Silent mode. See [Apple’s notification settings guide](https://support.apple.com/guide/iphone/change-notification-settings-iph7c3d96bab/ios).
8. Lock the phone and run the script again from the computer. Confirm lock-screen display and sound according to the phone's settings. Focus modes and preview settings can change what appears.

**Check:** The intended phone receives the message over Wi-Fi, including the locked-phone test. Record display and sound results separately.

For a one-time test instead, open **Developer tools → Actions** (or **Settings → Tools → Actions**), select the same phone notification action, enter the message, and choose **Perform action**. A persistent notification within the Home Assistant web interface is a different feature and does not test phone push delivery.

### Optional: Add a Maintenance tab

To keep the test easy to find, use the visual dashboard editor from [component 05](05_Custom_Dashboards.md) to add a **Maintenance** view/tab. Add a **Button** card, select the saved script, label it **Send test notification**, and set its tap action to **Perform action** with **Script: Turn on** targeting that script. Save and press the button once to verify it. Keep this separate from the light's quick button; adding the tab is optional.

## Step 3: Test the light over home Wi-Fi

1. On the phone, open **Home controls**, or find the light in Overview.
2. Turn the light off, observe the physical bulb, then turn it on and observe it again.
3. Optionally test brightness, warm-to-cool color temperature, and different colors **only where supported by the bulb**. A white-temperature bulb does not provide full-color controls.
4. If desired, choose Home controls under **user profile → Appearance → Dashboard**. Reopen the app to check the starting screen. Cards may stack differently on the phone.

**Check:** The physical light responds in both directions over Wi-Fi. Restore its desired state.

## Step 4: Test notifications over cellular without VPN

1. On the iPhone, turn Wi-Fi off in **Settings → Wi-Fi**. Control Center only temporarily disconnects Wi-Fi; use Settings for this test. You do not need to move out of range or leave the house.
2. Disconnect any active VPN on the phone.
3. Confirm cellular data works, for example by loading a fresh web page. Do not use Airplane Mode for this test.
4. Lock the phone. From the Home Assistant computer or a browser still connected to home Wi-Fi, run the saved **Send test notification** script.
5. Confirm the message arrives and record any noticeable delay, lock-screen display and sound.

**Check:** Push notification delivery works over cellular with no VPN. The dashboard may be unreachable at this stage; remote control is tested after VPN setup.

## Step 5: Choose a VPN setup

A VPN creates a private connection from the phone to your home system. Choose the method before installing anything. For this guide, the recommended choice is **Tailscale installed directly on the Xubuntu computer and on each phone that needs remote control**. The same approach works on an older PC and an Intel MacBook.

| Option | What you install | Considerations |
| --- | --- | --- |
| **Tailscale — recommended for this guide** | Tailscale on the Xubuntu host and each remote phone | Account-based device enrollment; direct access to the host without configuring a subnet router or exit node. Review current plan limits and terms. |
| Existing home-router VPN | The router's supported VPN server and its compatible phone client | Useful if already configured; requires a route to the Home Assistant computer and depends on the router's capabilities. Follow the router manufacturer's guide. |
| Manually configured WireGuard | A VPN endpoint on suitable home equipment and WireGuard on the phone | More manual management of keys, peers, routes and endpoint reachability. Best suited to someone comfortable maintaining networking. |

Home Assistant lists Tailscale as a remote-access option in its [official remote-access guide](https://www.home-assistant.io/docs/configuration/remote/). See also [Tailscale device connections](https://tailscale.com/docs/how-to/connect-to-devices) and the [WireGuard quick start](https://www.wireguard.com/quickstart/).

### Selected setup for this guide: Tailscale

We choose Tailscale for the documented installation path because it provides a consistent procedure across both Xubuntu hardware options, with phone apps and account-based enrollment. Install it on **Xubuntu itself, alongside Docker**. This Home Assistant Container setup needs neither a Home Assistant OS add-on nor HACS. The Home Assistant Tailscale integration monitors devices; it does not install the VPN client.

The connection will be:

**Phone on cellular → Tailscale private connection → Xubuntu computer → Home Assistant → light.**

Only devices enrolled and permitted in your private Tailscale network can use that connection. This is a VPN for reaching your own equipment, rather than a commercial browsing VPN whose main purpose is sending internet traffic through another location. Ordinary phone push notifications still do not require this VPN.

### Using the free Tailscale Personal plan

**The free Personal plan is sufficient for this home proof of concept.** As checked on November 28, 2026, it supports **up to 6 users and unlimited user devices** for personal, non-commercial use. Check the [current Tailscale pricing and terms](https://tailscale.com/pricing) before enrollment because plan limits can change.

A **user** is a person/account, not a device. Your Xubuntu PC, Xubuntu Intel MacBook, configuration computer, and phone can all belong to your one user account. Another household member with their own account counts as another user; adding another phone to your own account does not.

The remote light-control and notification tests in this guide do not require a paid Tailscale plan or a Home Assistant Cloud subscription. Push notifications do not require Tailscale at all; the VPN provides remote dashboard access and device control.

During enrollment, check the account's **Plans** page and select **Personal** if necessary. If the account starts with a trial of paid features, choose Personal rather than relying on those temporary features. Do not select a paid subscription for this procedure. See Tailscale's [free-plan documentation](https://tailscale.com/docs/account/manage-plans/free-plans-discounts).

Before proceeding:

1. Review Tailscale's current account and [plan terms](https://tailscale.com/pricing) for your household.
2. Decide who will own/administer the private network and which phones need remote control.
3. Identify the Xubuntu computer hosting Home Assistant. Install on that computer, not just the configuration machine.
4. If a working router VPN already provides the required access, you can retain it and skip the Tailscale installation. Use its reachable Home Assistant address in the remote-control test.

**Home Assistant Cloud** is an alternative managed remote-access service, rather than a VPN. It can replace the VPN path if preferred; it is not required in addition. The following installation steps use Tailscale. Documenting this choice does not mean it has already been installed or tested.

## Step 6: Install and configure the selected VPN

### Install on the Xubuntu computer

1. Open a Terminal on the **Home Assistant computer**, or connect to it using the SSH workflow in [component 02](02_remote_access.md).
2. Follow the current [official Tailscale Linux installation instructions](https://tailscale.com/docs/install/linux). The documented installer command is:

   ```bash
   curl -fsSL https://tailscale.com/install.sh | sh
   ```

   This downloads and runs Tailscale's installer and may request administrator permission. The official guide also links to package-repository installation instructions if you prefer that method.
3. Start device enrollment:

   ```bash
   sudo tailscale up
   ```

4. Open the displayed sign-in link privately, sign in to your Tailscale account, and authorize this computer.
5. Display its VPN address:

   ```bash
   tailscale ip -4
   ```

6. Record the returned address privately. The Home Assistant VPN URL will be `http://YOUR_TAILSCALE_IP:8123`.

If working through chat, ask the assistant to substitute your verified Xubuntu username/address and provide the installer and enrollment steps as single-line SSH commands for your configuration computer. Each command must run on the Home Assistant computer. Complete passwords and browser sign-in privately.

### Install on the phone and configure the connection

1. Follow the [official Tailscale iPhone instructions](https://tailscale.com/docs/install/ios): install Tailscale from the App Store, sign in to your private Tailscale network, and allow the requested VPN configuration.
2. Confirm both devices appear in the same Tailscale network and the phone is connected. For another household member, invite their own account to the private network with appropriate access rather than sharing your account password.
3. In the Companion App, open **Settings → Companion app → your server** and its connection settings. Keep the verified home LAN URL as the internal URL and enter `http://YOUR_TAILSCALE_IP:8123` as the external URL. Labels vary by release.
4. For an HTTP URL, configure the app's trusted-network/security settings deliberately. Current iOS apps support **VPN connected** as a home-network option; follow the [official connection-security instructions](https://companion.home-assistant.io/docs/getting_started/connection-security-level/). Treat that trust as applying to VPN connections generally, not proof of which VPN is active. Use only trusted VPNs for this configuration, or configure valid HTTPS for stronger endpoint protection. Tailscale encrypts the VPN transport even though the Home Assistant URL shown here begins with HTTP.
5. Leave the computer running and awake. No exit node, subnet router, or public router port forwarding is needed for the direct computer-to-phone setup described here. Existing host firewalls and Tailscale access rules must permit the phone to reach the computer on TCP port 8123.

**Check:** Both devices are enrolled and the phone has the correct server connection settings. Step 7 verifies actual off-network access.

## Step 7: Test remote light control over cellular and VPN

1. Keep phone Wi-Fi off in Settings and verify cellular data is available.
2. Connect Tailscale on the phone. Open the Companion App and select the intended server.
3. Confirm a current light state loads. Turn the light off and on, checking the physical bulb yourself or with a trusted observer. A cached dashboard alone does not prove connectivity.
4. Run the saved notification script from the app. Confirm receipt; this also checks that the remote script control works.
5. Disconnect VPN. Confirm the private dashboard connection no longer works after a fresh connection attempt. A previously displayed screen can remain visible. Run the notification script from the home computer and confirm push can still arrive without VPN.
6. Reconnect VPN and confirm remote control returns. Restore Wi-Fi and the desired light state after testing.
7. At a convenient time, restart the Xubuntu computer. Check Home Assistant and Tailscale return, then repeat the cellular/VPN light test. Address any login, service startup, sleep or device-authorization issues before relying on remote access.

**Check:** Remote light control works through VPN, and push delivery also works independently of VPN.

## Adding Additional Phones

In a household with multiple phones, install and configure the **Home Assistant Companion App on each phone** so each person can control the home and receive their own notifications. For the remote-control setup used in this guide, also install and configure **Tailscale on each phone** so it can securely reach Home Assistant away from home. Tailscale is the VPN app; it is separate from the Companion App.

All phones connect to **one Home Assistant computer: either your Xubuntu PC or your Xubuntu Intel MacBook**. Use that computer's LAN and Tailscale addresses throughout. You do not need another computer, another bulb, or a separate WiZ setup for each phone. Tailscale is not required for local Wi-Fi control or ordinary cellular push notifications; it is needed here for remote dashboard access and control.

### 1. Prepare the account and second phone

1. Connect the additional iPhone to your trusted home Wi-Fi. Leave VPN disconnected for the first tests.
2. If the phone belongs to another person, use Home Assistant on the computer to open **Settings → People**, add the person, and enable login/create their user account. Give them their own credentials. Enable **Administrator** only if they should also manage integrations, dashboards, automations, users and system settings. Leave **Local access only off** to permit both home-network access and remote access through Tailscale. Enter passwords privately. A second phone belonging to the same person can use that person's existing Home Assistant account.
3. Have the computer's local URL, its Tailscale URL, and the new user's login ready. Use the addresses for your one installation; do not copy another household's example addresses.

### 2. Install and connect Home Assistant

1. On the additional iPhone, install the official **Home Assistant** Companion App from the App Store and open it.
2. Choose to connect to Home Assistant. Select the discovered home server or enter your computer's local URL, then sign in with this person's Home Assistant account.
3. Give the phone a unique registration name, such as **Jamie iPhone**, so its notification destination can be identified separately from the first phone.
4. Follow the onboarding prompts described in Step 1. Allow Local Network access and Notifications. Choose location and sensor sharing according to that person's preferences; they are not required for the basic light and notification tests. Critical Alerts are optional and separate from ordinary notifications. On each additional iPhone, also set **Settings → Notifications → Home Assistant → Banner Style → Persistent** so banners do not disappear after a few seconds; this preference is configured separately on each phone.
5. Choose the recommended connection-security setting and identify the trusted home Wi-Fi when prompted.
6. Open Home controls or Overview and turn the physical test light off and on. Optionally test brightness and other supported bulb controls.
7. On the additional phone, open the sidebar and tap the household member's **name/profile at the bottom → Appearance**. Under **Dashboard**, select **Home controls** if created in component 05. Under **Theme**, set **Mode → Dark** if desired. A new user's settings may initially open Overview in light mode; do not assume the first phone's preferences apply to another account.
8. Close and reopen the Companion App. Confirm it starts on **Home controls** and displays in dark mode. These preferences can be changed later from the same profile screen.
9. On the computer, confirm this phone has its own entry under **Settings → Devices & services → Mobile App**.

### 3. Test notifications to the additional phone

1. On the computer, follow Step 2 to create a separate script named **Send test notification — Jamie iPhone**, selecting this new phone's actual notification action. Do not replace the first phone's notification target.
2. Add the new script to the **Maintenance** tab using a Tile–Button card, or a Button card configured to run the script. Label it clearly with the recipient's name.
3. Run the script and confirm it reaches the intended phone. Repeat with that phone locked; check display and sound according to its settings.
4. Turn Wi-Fi off in the additional phone's **Settings → Wi-Fi**, leave VPN disconnected, and verify cellular data works.
5. Lock the phone and run its script from the home computer. Confirm cellular notification display and sound. Keep the first phone's test separate so you know which recipient passed.
6. To send one maintenance message to all household phones, create an additional script with one notification action per phone and test every recipient. Adding a phone does not automatically add it to existing notification scripts.

### 4. Invite the household member and configure Tailscale

For an additional phone belonging to the same person, use that person's existing Tailscale account and skip the invitation steps. For another household member:

1. On the configuration computer, open the [Tailscale admin console Users page](https://console.tailscale.com/admin/users) and sign in as the existing network owner.
2. Select **Invite external users**. Leave the role as **Member**; Tailscale network administration is separate from Home Assistant administrator privileges.
3. Select **Copy invite link** and share the complete link privately with the household member. They open it on their phone and sign in with **their own account**. Alternatively, use **Invite via email**. Keep invitation links out of public documents and chat.
4. If the phone displays **User approval required**, refresh **Users** on the owner's computer. Verify the pending account belongs to the intended person, then use its **Actions → Approve** option. Refresh the invitation page on the phone.
5. At **Join your network**, select **Download Tailscale**, install the official app, and open it. Follow **Get Started**, review the privacy notice, and choose whether to allow Tailscale status notifications.
6. At **Add VPN Configuration**, tap **Install**, approve the iOS VPN configuration, and enter the phone's unlock passcode privately if requested.
7. At **Not Connected**, tap **Connect** and sign in with the household member's approved account.
8. If **Select a tailnet** lists both the household member's account and the owner's network, select the **existing owner's network containing the Home Assistant computer**, then **Connect**. The member keeps their own login; this selects the shared network rather than their separate personal network.
9. Confirm Tailscale shows **Connected** and the intended computer is reachable. Do not reinstall Tailscale on the home computer; its existing installation serves each permitted phone.
10. In Home Assistant **Settings → Companion app → your server**, tap **+ Add** under **External URL** and enter the computer's Tailscale URL in the form `http://YOUR_TAILSCALE_IP:8123`. Keep the LAN URL as the **Internal URL**. Check that a **colon** separates the address from port `8123`; extra dots or spaces will prevent connection. Use your computer's actual address.
11. Save the connection settings. Follow Step 6's connection-security instructions if prompted.

**If an invitation opens a 404 page:** Copy a fresh invitation link from the owner’s Users page and share it without editing or retyping. If that fails, try **Invite via email**. Do not assume a 404 means the member was approved or successfully joined.

### 5. Test remote access and finish

1. With the additional phone's Wi-Fi off and Tailscale connected, open Home Assistant and turn the physical light off and on.
2. Disconnect Tailscale. Confirm a fresh dashboard connection fails, then send a notification from the home computer and confirm it still arrives.
3. Reconnect Tailscale, retry the dashboard, and confirm light control returns.
4. Restore the desired Wi-Fi/VPN settings and bulb state. Repeat this section for each additional phone and record results separately.
5. When removing or replacing a phone, remove its unused Mobile App registration and notification targets, revoke its VPN device access, and retest the remaining phones. If a person leaves the household, also review their Home Assistant login and Tailscale membership.

Home Assistant account permissions and VPN access are separate controls. Removing one does not automatically remove the other.

## Installation and test checklist

Complete this checklist for your installation; these are tests to perform, not claims of previous results.

| Test | Expected result | Your result/date |
| --- | --- | --- |
| App registration | Correct server and uniquely named phone appear | |
| Home Wi-Fi notification | Intended phone receives manual script message | |
| Locked-phone notification | Display/sound match selected phone settings | |
| Home Wi-Fi light control | Physical light turns off and on | |
| Cellular notification, VPN disconnected | Message arrives without dashboard access | |
| Cellular light control, VPN connected | Fresh state loads and physical light responds | |
| VPN disconnect/reconnect | Remote connection stops/returns as expected | |
| Computer restart | Home Assistant and VPN return; remote test passes | |
| Additional phones | Each phone passes its own applicable tests | |

## Troubleshooting and maintenance

- **Cannot connect at home:** Check the computer is awake, Home Assistant is running, the URL is correct, Local Network permission is enabled, and the phone is not on an isolated guest network. Consider a router DHCP reservation to keep the LAN address stable.
- **Notification action missing:** Confirm notification permission and Mobile App registration. Reopen the app; if necessary, restart Home Assistant after registration and check again. Select the actual phone-specific action rather than a browser-only persistent notification.
- **Message does not arrive:** Check the chosen phone target, notification permissions, Focus settings, internet access, and the script's error/trace information. Compare Wi-Fi and cellular results separately.
- **VPN connected but Companion App disconnected:** With phone Wi-Fi off, open the exact Tailscale Home Assistant URL in Safari. A Home Assistant login screen proves the VPN can reach the server; you do not need to sign in there for this check. If Safari works, compare the Companion App's External URL character by character, including the colon before `8123`, then review its connection-security settings. Turn Wi-Fi back on temporarily to reach app settings if needed. If Safari also fails, check the selected Tailscale network, user approval, computer availability and access rules first.
- **Message arrives but dashboard will not open:** Check VPN connection, server URL, app connection-security settings, firewall/access rules, and whether the computer is awake. Receiving push does not prove remote control works.
- **Light is unavailable:** Check fixture power, bulb Wi-Fi and local communication settings from [component 04](04_home_assistant.md). Test from the computer's browser to separate a light problem from a phone connection problem.
- **Access stops later:** Check for address changes, VPN device/key expiration, revoked membership, app re-registration, or services failing to start after reboot. Keep account recovery details private and record maintenance in the [operations guide](../06_operations_and_maintenance.md).

## Next

Continue to [local chime and MPD](07_home_assistant_chime.md), then [text to speech with Piper](08_home_assistant_text_to_speech.md), followed by [Zigbee controller and network](09_zigbee_network.md) and [Alarmo](10_alarmo.md). Optional cloud and local AI come afterward in components 11 and 12. Keep the test-notification script available for future maintenance, and record results in [test results](../04_test_results.md).
