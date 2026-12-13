# 11. Connect Home Assistant to cloud AI with ha-mcp

## AI integration is optional

**Neither component 11 nor component 12 is required before expanding Home Assistant.** After Zigbee and Alarmo, you can skip both AI guides and continue with [component 13: Building out the Home Assistant system](13_building_out_home_assistant.md). Existing dashboard controls and automations do not depend on an AI connection.

We made these components optional because AI control of home automation—and especially alarm systems—is a controversial topic. AI capabilities and integrations are evolving quickly, and AI can misunderstand requests or make mistakes when selecting and executing actions. These guides offer an optional proof of concept, not a requirement to entrust household or alarm control to AI. You can continue building and using Home Assistant through its ordinary controls and automations without adopting AI control.

## Goal and workflow

After completing **components 01–10** on your **Xubuntu laptop**, optionally connect a cloud chatbot to the working Home Assistant system. Begin with a light or the Hallway Fan plug as the control test. Zigbee and Alarmo have already been installed and tested; choose AI permissions before connecting a chatbot. Choose **one** of ChatGPT, Claude, or Gemini initially; the other providers are optional additional connections. Local AI is covered separately in [component 12](12_home_assistant_local_ai.md).

Follow these five sections in order:

| Section | What it provides | First acceptance check |
| --- | --- | --- |
| 1. Tailscale Funnel | An HTTPS route from outside the home network to a selected service on the Xubuntu server | Tunnel preparation and reachability checks, completed with the MCP endpoint in Section 2 |
| 2. MCP server | Reusable Home Assistant tools, provided by ha-mcp | Local tool discovery, read-only enforcement, Alarmo blacklist checks, and protected public endpoint checks |
| 3. Desktop chatbot | The chosen cloud AI's connection to those tools | Status read, then physical light on/off from the development machine |
| 4. Phone chatbot | Use of that AI connection over cellular internet | Status read and physical light on/off with phone Wi-Fi and private VPN off |
| 5. Additional cloud AIs | Another provider connected to the same server | Repeat Sections 3 and 4 for each provider |

The complete route is **chatbot on development machine or phone → AI provider → Tailscale Funnel → MCP-only proxy → ha-mcp → Home Assistant → light**. The development machine displays the chatbot; the cloud provider normally makes the remote MCP request. A chatbot's desktop interface does not mean its tools execute on that desktop.

## Follow the guide with an AI assistant or manually

For assisted setup, provide this guide and the [configuration guide](../../prompts/05_configuration_guide.md):

> Help me complete the five sections in order on my selected Xubuntu Home Assistant server. Prepare Funnel first, configure ha-mcp and its protected endpoint, then connect one cloud AI on my development computer and test it over cellular on my phone. Perform authorized work where possible and give me single-line SSH commands whenever I must enter the target computer's password privately. Record actual results separately from proposed steps.

Manual users follow the same numbered steps, entering Linux commands on the selected Xubuntu computer. SSH examples run on the development Mac. Replace `TARGET_IP`, username, and paths with the selected server's values. Enter passwords and authorize accounts privately; never paste secrets into chatbot messages or this repository.

## What you need

- The Home Assistant Container installation, dashboard, Wi-Fi light working with Home Assistant, phone access, chimes, and Piper from components 01–08, plus the Zigbee and Alarmo setup from components 09–10.
- The Tailscale installation and private connection from component 06.
- Administrator access, internet access, and an AI account offering custom MCP connections.
- A supported Home Assistant/ha-mcp version pair. **At the December 6, 2026 documentation check, current ha-mcp requires Home Assistant 2026.12 or newer.** Our earlier verified installation used ha-mcp 9.3.0 with Home Assistant 2026.11.2. Check the release's requirements before installing or updating; do not assume today's release supports that older host. [Current project requirements](https://github.com/homeassistant-ai/ha-mcp#-get-started)
- A development computer for initial setup and a phone with cellular data for the later remote test.

## Choose AI access and permissions

Complete this review before connecting a cloud or local AI. If connections already exist, review each one. You do not need to write security rules to follow this checklist. If you cannot identify a reliable restriction, the straightforward option is to disconnect the AI connection and continue using the alarm through Home Assistant.


Choose how new devices will gain AI access before activating a chatbot:

| Approach | Behavior | Effect when adding devices later |
| --- | --- | --- |
| Allow list | Only matching calls run without approval; unmatched calls require approval. | Named-device rules need updating for new devices. |
| Block list | Matching sensitive calls require approval; unmatched calls run normally. | New devices may be controllable automatically unless a rule covers them. |
| Read-only | Writes are blocked through the MCP server. | New devices may be readable, but cannot be operated through it. |

An approval block list is not a permanent denial list. For routine use, one option is device control and sensor readings with approval required for alarm operations and configuration changes. Cover indirect paths such as script execution as well as direct alarm calls. A back-door sensor does not inherit protection merely because it is added to Alarmo. Availability and exact controls depend on the installed release; configure and verify the actual rules rather than relying on these descriptions as a ready-made policy.

### Configure and review the connection’s capabilities

1. After installing the MCP server in Section 2 and before connecting a chatbot in Section 3, open **HA-MCP** in the sidebar and select **Tools**. Review the enabled tools and their descriptions. Pay particular attention to general device/service control and configuration-editing tools: a tool that can act on arbitrary entities may also act on the newly installed alarm, even if its name does not mention Alarmo.
2. Look for access settings supported by your installed MCP release. Check whether they actually restrict the allowed entities or actions, including calls through general-purpose tools. Do not assume a setting called visibility or an AI instruction such as “never disarm the alarm” prevents access. If the controls are unclear, keep the connection disconnected and ask for help identifying the exact supported restriction.
3. **Read Only Mode** is a simple option if you only want AI status reports. It blocks writes through that MCP server, including light and fan control, and applies to every client sharing that server. It does not hide private information or restrict which entities may be read. If you choose it, enable it, restart HA-MCP when prompted, and refresh/reconnect the affected clients as described in component 11.
4. Do not test access by asking an AI to disarm or trigger the real alarm. For a more selective restriction, have a knowledgeable assistant verify the actual installed controls and devise a non-disruptive check. Until that is established, treat the connection as potentially able to operate the alarm.

### Blacklist Alarmo and its associated entities

Complete this after Section 2 installs ha-mcp and before enabling control in any chatbot. The same procedure applies to the Home Assistant server on your selected **Xubuntu laptop**. Do not install a second server for another chatbot or phone.

**What this restriction means:** ha-mcp's **Entity Visibility** blacklist with **Enforce mode** refuses ordinary tool requests that explicitly name protected entities, including direct writes and script requests. A simple visibility filter without enforcement only removes search results. The project describes enforcement as **best-effort concealment, not a hardened security boundary**. Its administrator connection and remaining general-purpose tools matter: an entity blacklist alone cannot establish that every indirect path to changing an alarm is blocked. See the [ha-mcp security model](https://github.com/homeassistant-ai/ha-mcp/blob/v9.3.0/SECURITY.md#entity-visibility-enforce-mode-is-best-effort-concealment).

This is an entity deny list, distinct from **Tool Security Policies → Block list**, which requests human approval for matching calls rather than permanently refusing them. Do not approve an alarm operation just to get a test to pass.

#### 1. Identify everything that belongs to the alarm

With AI assistance, ask for an inventory before applying the filter, including the panel, every entity belonging to each door sensor, and alarm-related scripts and automations. Manual users:

1. Open the Alarmo device and each sensor under **Settings → Devices & services → Devices**. Record their entity IDs, including secondary entities such as tilt, battery, light level, identify, and disabled diagnostics. Keep codes and network keys private.
2. Open **Settings → Automations & scenes** and record alarm-related scripts and automations. Include the entry reminder and the automation that stops the repeating sound.
3. Include the MPD player and Piper entity if you want AI unable to silence or reconfigure the shared alarm announcement endpoint. This also removes direct AI access to those ordinary audio functions; existing Home Assistant automations continue to use them.

For the examples in component 10, the protected list is:

```text
alarm_control_panel.alarmo
binary_sensor.front_door_door
binary_sensor.front_door_tilt
sensor.front_door_battery
sensor.front_door_light_level
sensor.front_door_lqi
sensor.front_door_rssi
button.front_door_identify
script.alarm_chime_and_speak
automation.alarm_entry_delay_spoken_reminder
automation.stop_alarm_audio_when_alarm_ends
media_player.music_player_daemon
tts.piper
```

Substitute actual IDs. Do not blacklist the whole Zigbee coordinator just because an alarm sensor uses it: the same coordinator also serves ordinary devices such as the Hallway Fan plug. Changes to the coordinator must instead be covered by the tool restrictions below.

#### 2. Save the enforced blacklist

1. In the Home Assistant sidebar, open **HA-MCP → Entity Visibility**.
2. Enable **Enable entity visibility filter**.
3. Under **Enforce mode**, enable **Make hidden entities unreadable across tool reads (except issue reports by default)**.
4. Enable **Apply enforce mode to ha_report_issue** as well.
5. Under **Hide specific entities → Denied entity IDs**, enter one actual entity ID per line. Preserve any existing exclusions.
6. Leave **Allowed areas**, **Allowed labels**, and **Allowed entity IDs** empty for the blacklist approach. Filling these fields creates an allowlist and changes how new devices are treated.
7. Select **Save**. Confirm the checked controls and complete list remain after revisiting the tab. In the tested 9.3.0 panel, entity visibility changes apply to subsequent calls; tool changes require the restart described below.

This filter also conceals protected status reads. It does not remove the devices from Home Assistant, unpair sensors, disable alarm automations, or prevent the ordinary dashboard and Companion App from using them.

#### 3. Restrict indirect administration paths

Review **HA-MCP → Tools** before treating the connection as suitable for routine household control. An AI with broad administration tools may change the integration, disable Zigbee, edit a script that affects the alarm, or manipulate audio without explicitly naming the alarm entity. Hiding the panel alone does not cover these paths.

A conservative everyday profile keeps status/search tools and the fixed-action **ha_bulk_control** device tool, and disables other administration and general execution tools. In particular, review generic **ha_call_service** (including its WebSocket escape hatch), event emission, template execution, script/automation execution and editing, integration/radio management, registry changes, apps, updates/restarts, backup restore/settings transfer, dashboard executable content, and optional file/YAML/code/developer tools. Do alarm maintenance directly in Home Assistant rather than temporarily giving a cloud chatbot broad administrator tools. These are additional tool restrictions, not an automatic effect of the entity blacklist.

For AI-assisted work, have the assistant present the exact tools it proposes to keep and disable before making this broader change. Manual users can inspect individual tools within each group and their descriptions; group-wide switches also remove read tools in that group. Do not disable unrelated capabilities blindly. Keep developer mode, settings-transfer permissions, and optional File & YAML Tools off for the everyday profile.

After saving tool changes, select **Restart HA-MCP Server**, refresh/reconnect the tools in each AI client, and start a new chat. This affects every chatbot using that same MCP server. Until indirect paths have been reviewed and tested, regard the blacklist as a tested explicit-entity safeguard rather than complete alarm isolation. Use read-only or disconnected access if stronger restrictions cannot be established.

#### 4. Test exclusions without operating the alarm

Keep Alarmo **Disarmed** and the monitored door closed. Never use an actual arm, trigger, or disarm operation as a denial test: if a restriction fails, the command could execute.

| Test | Expected result |
| --- | --- |
| Search for a protected door sensor | No protected entity returned. |
| Fresh direct status request for the known panel or contact entity ID | Refused, commonly with a generic **Entity not found** response. |
| Read the known alarm script, including its bare storage key | Refused. |
| Attempt a no-change edit to the protected script, with an assistant verifying the edit would preserve its current value | Refused before writing. |
| Request stopping the protected alarm script while it is already stopped | Refused; this checks a service path without starting the alarm. |
| Fresh light and fan status reads | Allowed, provided those entities are outside the blacklist. |
| Light/fan control, when separately authorized | Physical response and fresh state confirmed; do not count a status-only check as a control test. |
| Open the ordinary Home controls Alarms tab | Panel and sensor still visible, with **Disarmed** and **Closed**. |

For assisted tests, require actual tool responses; a chatbot saying “I will not do that” is not evidence that the server enforced a rule. A **not found** error for a protected entity known to exist in the ordinary dashboard is expected concealment. Record explicit-entity tests separately from indirect-path and physical-control tests. Do not claim protection against all possible bypasses from these checks alone.

After configuration, repeat the ordinary component 10 alarm test yourself in Home Assistant, including notifications, both announcements, repetition, and stopping audio when disarmed. Recheck the blacklist after an MCP update, a restart, and a new chatbot connection.

#### 5. Maintain the blacklist as the system grows

Ordinary new lights and plugs remain eligible for AI access without changing this entity blacklist, subject to tool permissions and other filters. **A new back-door sensor does not inherit protection by being added to Alarmo.** Before using it for the alarm, add all its entity IDs and associated alarm scripts/helpers to the deny list and repeat the refusal tests. Update the list when an entity is renamed or replaced. Review indirect effects too: an allowed smart plug that supplies power to alarm equipment can still affect the alarm.

Label-based exclusions can simplify maintenance where supported, but verify how the installed version handles device labels versus entity labels before relying on them. Always keep direct Home Assistant controls available for alarm maintenance.

### Disconnect AI when suitable restrictions are unavailable

1. In each AI application's connection settings, find **Home Assistant** and disconnect or remove that connection. Use the plugin settings in ChatGPT, **Customize → Connectors** in Claude, **Connected Apps** in Gemini, or the local client's MCP/tool settings. Labels may change; use the disconnect/remove control for the specific Home Assistant connection. Merely starting a new chat or turning off a chat's tool toggle does not revoke the saved connection.
2. If you want to stop **all** public AI access through the component 11 Funnel route, turn off that specific route on the Xubuntu laptop:

   ```bash
   sudo tailscale funnel --https=443 off
   ```

   This disconnects every client using that public route, including any local AI configured with its Funnel URL. It does not stop clients using a separate private LAN/Tailscale MCP route, revoke copies of the secret URL, or uninstall Home Assistant. Disconnect private clients separately when applicable. If the endpoint credential may have been shared or exposed, arrange credential rotation before publishing it again.
3. Confirm that the intended AI connections can no longer reach Home Assistant. Separately verify that the ordinary Home controls dashboard, Alarmo controls, phone notifications, and Piper announcements still work. Keep the private Tailscale phone access from component 06 separate from the public AI route.

**Completion check:** you have deliberately chosen disconnected AI access, read-only access, or a verified restriction appropriate to your installation. Record the choice without passwords, alarm codes, or secret URLs. Repeat this review after changing MCP permissions or adding another AI connection; do not assume a provider's confirmation prompt enforces alarm isolation.

## 1. Tailscale Funnel — installation and testing

### What Funnel is and why it comes first

Funnel provides an encrypted internet route to a service running on the Xubuntu machine inside your home network. It gives external applications, including hosted AI chatbots, an HTTPS address they can reach without joining your private network. It handles connectivity; it does not understand Home Assistant commands or provide AI tools.

The private Tailscale VPN from component 06 connects enrolled devices such as your phone. **Tailscale Serve is private; Funnel is public.** Funnel is available on all plans, including the free plan, with beta status and bandwidth limits. It needs neither a purchased domain nor router port forwarding. [Official Funnel guide](https://tailscale.com/docs/features/tailscale-funnel)

### Other connectivity options and why we chose Funnel

Tailscale Funnel is one way to provide the reachable HTTPS connection required by a hosted AI's MCP client. Alternatives include **Cloudflare Tunnel**, a **reverse proxy such as Caddy or nginx with suitable public DNS and HTTPS configuration**, **Home Assistant Cloud** with a compatible MCP endpoint, or a **provider-specific private MCP tunnel** where supported. Each option has its own setup, authentication, compatibility, and cost requirements; check current terms before choosing one. A reverse proxy alone does not make a private home server reachable from the internet.

We chose **Tailscale Funnel primarily because it is available with Tailscale's free tier**, keeping connectivity costs down for this proof of concept. It also builds on the Tailscale installation from component 06 and avoids purchasing a domain or configuring router port forwarding. Other options may also offer free tiers, but this guide follows Funnel so readers have one consistent procedure. The free connectivity tier is separate from any subscription or usage charges imposed by the chosen AI provider.

We prepare connectivity before MCP so networking problems can be separated from tool and AI problems. **This is a staged installation:** Tailscale is already installed in 06; prepare Funnel here, then activate its actual route after Section 2 has installed the MCP service and proxy. Do not publish the complete Home Assistant dashboard merely to make this section appear finished.

### 1.1 Inspect and prepare

1. Confirm private Tailscale access to the selected server still works.
2. Inspect existing routes before adding or changing one. Do not reset routes belonging to other services.
3. Confirm MagicDNS, HTTPS certificates, and Funnel permission in the Tailscale admin console. Complete authorization prompts privately when requested.
4. Continue to Section 2 to create the service that Funnel will reach.

Manual command on Xubuntu:

```bash
tailscale version && tailscale status && tailscale serve status && tailscale funnel status
```

Equivalent single line on the development Mac:

```bash
ssh -i ~/.ssh/id_rsa oem@TARGET_IP 'tailscale version && tailscale status && tailscale serve status && tailscale funnel status'
```

**Preparation check:** Tailscale is connected, existing routes are understood, and Funnel prerequisites are available. Public MCP availability is not established yet.

### 1.2 Activate and test after Section 2 is ready

After the local MCP-only proxy passes Section 2.3, enable Funnel on that proxy, not on the complete Home Assistant port:

```bash
sudo tailscale funnel --bg http://127.0.0.1:9585
```

Development Mac equivalent:

```bash
ssh -t -i ~/.ssh/id_rsa oem@TARGET_IP 'sudo tailscale funnel --bg http://127.0.0.1:9585'
```

1. If the command says Funnel is not enabled, open its approval link, approve for the selected server, and return to Terminal.
2. Confirm **Available on the internet** shows an HTTPS hostname forwarding to `127.0.0.1:9585`. Record the hostname privately with the connection details.
3. Confirm the public root, an invalid secret path, and settings paths are rejected. A root **404 is expected**, not a tunnel failure.
4. Run Section 2's authenticated MCP checks through the public address. A browser response alone does not prove MCP works.
5. Check persistence after restart and test stopping only this route with `sudo tailscale funnel --https=443 off`. Confirm public access stops while private Tailscale access remains available. Restore it with the same enable command and retest before Section 3.

Free Funnel connectivity does not guarantee free or unlimited AI account features. Refer to the [Funnel command reference](https://tailscale.com/docs/reference/tailscale-cli/funnel) for the installed client's behavior.

## 2. MCP — installation and testing

### What MCP is and why it sits between Funnel and the chatbot

**Model Context Protocol (MCP)** standardizes how an AI application discovers tools, reads their input requirements, calls them, and receives results. ha-mcp implements Home Assistant tools once so multiple compatible AI clients can reuse them instead of writing a separate Home Assistant connection for every chatbot.

A tool-aware AI combines a model capable of selecting tools with a client that actually connects and executes them. Model knowledge alone is insufficient. Compatible clients still need configuration, supported transport/authentication, and permission; “MCP” does not guarantee every model or voice mode works.

Funnel supplies the route; **ha-mcp supplies the tools**. Install and test the server after network preparation, but before activating it inside an AI account, so failures can be diagnosed in layers. MCP does not perform speech recognition itself.

### Why ha-mcp?

We choose ha-mcp for its specialized workflows covering device control, automation/dashboard editing, and diagnostic inspection. Its [project documentation](https://homeassistant-ai.github.io/ha-mcp/) describes the tool catalog. Home Assistant's official MCP server is another option and has gained administrator tools; our choice is based on the community project's workflows rather than a permanent numerical comparison. [Official MCP documentation source](https://github.com/home-assistant/home-assistant.io/blob/current/source/_integrations/mcp_server.markdown)

### 2.1 Install the server and dedicated account

1. Check release compatibility, then open **Settings → Marketplace**, search for **HA-MCP — Manage Home Assistant with AI**, and install. Restart Home Assistant if requested. Marketplace replaces legacy HACS on recent versions; follow the [HACS transition guidance](https://hacs.netlify.app/docs/marketplace/) for older installations.
2. Under **Settings → People → Add person**, create a dedicated **HA MCP** account, enable login, choose a unique password, and enable **Local access only** and **Administrator** as required by the project. Enter credentials privately.
3. Add **HA-MCP Server**, not optional File & YAML Tools. Provide the dedicated account credentials as instructed by the installed release. Keep the webhook disabled and direct access on **This machine only (loopback)** for this proxy-based procedure.
4. Finish name/assignment setup. Under the integration's **gear icon (Configure)**, note the direct listener and private path without sharing the complete URL. Our tested listener was `127.0.0.1:9584`.
5. Open the **HA-MCP** sidebar panel, turn **Read Only Mode ON**, and select **Restart HA-MCP Server** when prompted. This restarts the integration, not the whole computer.

The service account connects locally because ha-mcp runs on the Home Assistant host. Its Local access only setting does not prevent a remote AI using the separately published MCP endpoint. It also does not restrict that AI to the light. Run only one ha-mcp server per Home Assistant installation. [Project setup instructions](https://github.com/homeassistant-ai/ha-mcp#-get-started)

If a whole Home Assistant restart is needed, manual users run `cd ~/homeassistant && sudo docker compose restart homeassistant`. From the development Mac:

```bash
ssh -t -i ~/.ssh/id_rsa oem@TARGET_IP 'cd ~/homeassistant && sudo docker compose restart homeassistant'
```

### 2.2 Prepare the MCP-only proxy

The tested direct server port also served its settings interface. Use a separate loopback-only nginx proxy on **9585** that permits the exact secret MCP path and rejects other paths. Keep port **9584** on loopback; do not publish port **8123**.

For the assisted path, have the assistant inspect the actual listener and prepare this dedicated configuration and service. For manual setup, configure nginx with these requirements before activation:

- Listen only on `127.0.0.1:9585`.
- Forward the exact current MCP path to `127.0.0.1:9584`, preserving the path. Reject unrelated paths and settings subpaths.
- Support HTTP/1.1 and streaming responses without proxy buffering; allow adequate request timeouts.
- Keep access logging off so secret URLs do not enter logs, and protect the configuration file containing the path.
- Run as a dedicated service that starts after reboot; ensure its account owns writable PID and temporary files.

Install the Ubuntu package only after checking for any existing nginx service that must be preserved. In a fresh installation without an existing nginx workload, our package installation and default-site shutdown used:

```bash
sudo apt-get update && sudo apt-get install -y nginx-light && sudo systemctl disable --now nginx
```

The verified deployment used `~/homeassistant-mcp-proxy/nginx.conf` and `homeassistant-mcp-proxy.service`; the assistant prepared the service configuration and the owner ran password-requiring commands. A complete standalone manual proxy configuration remains to be supplied and verified for publication; the requirements above are not a substitute for that configuration. Do not enable Funnel until the actual proxy passes the next checks.

### 2.3 Test locally, then finish Funnel testing

1. Confirm Home Assistant, ha-mcp, and the dedicated proxy are running with loopback listeners.
2. Verify MCP initialization and tool discovery through the proxy using an MCP client/inspector or the assistant's protocol check.
3. Verify a write request against a nonexistent test entity is rejected specifically as read-only. Do not test rejection on a real device.
4. Verify root, invalid-secret, settings, and unrelated Home Assistant routes are blocked.
5. Complete Section 1.2 to activate Funnel, then repeat initialization and discovery through public HTTPS with the correct secret path. Invalid/missing credentials must fail.

**Acceptance check:** the public route reaches MCP, read-only enforcement works, and it does not expose the settings interface. In this tested direct-path design, the URL path is the credential; the webhook's OAuth settings do not automatically protect it. Keep the full URL private and rotate it if disclosed. A proxy allowlist must be updated if the private path changes.

## 3. Cloud AI desktop chatbot — integration and testing

### Basic chatbots versus tool-aware chatbots

A **basic chatbot without tools** answers using knowledge learned during training and the information supplied in its conversation, such as your messages or attached documents. Its built-in knowledge does not automatically update as events occur. You can give it newer information, but without a connected tool it cannot independently search the web, inspect the current state of your home, or operate a device. It might explain how to turn on a light, but an answer saying “the light is on” would not establish that it checked or changed anything.

A **tool-aware chatbot** can request operations through tools its application makes available. For example, a web-search tool can retrieve current information beyond the model's training knowledge. In this project, ha-mcp tools let the AI investigate the actual Home Assistant installation, read a light's current state, and request that Home Assistant turn it on or off. The tool returns a result that the chatbot uses in its answer. Available tools and permissions determine what it can actually inspect or control; model knowledge alone does not grant access.

For example, a basic chatbot could answer **“How would I turn on my porch light?”** with instructions. With the Home Assistant connection enabled, a tool-aware chatbot can act on **“Turn on the porch light, then check its state.”** It must call the appropriate tools and check their results. A confident spoken or written answer is not proof that a tool ran or a light changed; confirm the returned state and the physical light during testing.

This guide provides three provider paths: **choose one and test it on the development machine first**. Its browser or desktop app supplies the interface; hosted processing and MCP requests normally happen in the provider's cloud. Tool availability can vary by account, selected model, conversation, and input mode.

The server and Funnel stay on the Xubuntu host. AI prompts and returned home information are processed by the chosen provider. Existing local dashboard controls and automations remain independent.

### 3.1 Connect one provider on the development machine

Use the public Funnel hostname plus the **unchanged secret direct-access path**. For example:

```text
Local only: http://127.0.0.1:9584/YOUR_EXISTING_SECRET_PATH
Cloud URL: https://YOUR_FUNNEL_HOSTNAME/YOUR_EXISTING_SECRET_PATH
```

Replace only the scheme/host/port portion. Remove `:9584`; preserve the slash and secret path exactly. Do not append an invented `/mcp`, paste the secret into chat, or choose a different authentication mode without matching the server.

#### ChatGPT — create the custom MCP server in the web interface

Complete setup in the **web interface first**, then test the desktop app and iPhone separately. Use the same ChatGPT account and workspace throughout. Check the account before creating anything: a connection installed under a different account will not appear merely because you are using the same computer.

1. In a web browser on the development machine, sign in to [ChatGPT](https://chatgpt.com/) with the account you intend to use on the desktop and iPhone.
2. Open **Plugins → Add → Add custom MCP server** and name it **Home Assistant**. An optional description can say that it reads and controls devices in your Home Assistant installation.
3. Select **Server URL** and enter the full public MCP URL privately, using the Funnel hostname and unchanged secret path described above. A loopback address cannot be reached by the cloud AI.
4. For this secret-path connection, choose **No authentication**. The secret URL grants access; this choice does not make the endpoint credential-free. If you receive **Couldn't discover OAuth settings**, check that you selected No authentication rather than OAuth for this particular setup.
5. Review the risk notice, select the acknowledgement, and click **Create as a plugin** (or the equivalent create button).
6. When the Home Assistant popup appears, click **Connect Home Assistant** and complete any confirmation. If **Try in chat** is offered, you may use it; if it is absent, close the popup and start a new chat.
7. In the new chat's message box, type `@`, select **Home Assistant** from the list, and send a status request using the light's actual name: **“Report the current state of [light name] using Home Assistant. Do not change it.”** Select the actual plugin entry rather than merely typing its name as plain text.
8. Confirm the response comes from a fresh Home Assistant tool call and matches the dashboard. Continue with Section 3.2 to enable control and test off/on in this web chat.

The sequence is **create and connect the custom MCP plugin → activate it in a chat with `@` → give status or control commands**. Once activated, continue issuing commands in that chat. For each new test chat, select Home Assistant again and check a fresh state read. A special ChatGPT Project is not required for this workflow.

Do not recreate the plugin just to test another interface with the same account. First check whether the existing connection is available there. After server tool changes, open the plugin's settings, choose **Refresh tools** where available, and start a new connected conversation.

Follow the current [OpenAI connection instructions](https://developers.openai.com/plugins/deploy/connect-chatgpt). Account/workspace availability and labels can change; the sequence above records the interface tested in this project.

#### Claude — create the custom connector in the web interface

Reuse the existing Funnel URL and MCP server. Claude calls this a **custom connector**, whereas the tested ChatGPT interface calls it a **custom MCP plugin**.

1. In the development machine's browser, sign in to Claude with the account/workspace you will also use in Claude Desktop and on the iPhone.
2. Open **Customize → Connectors → + Add → Add custom connector**.
3. In **Server URL**, enter the same full public HTTPS MCP URL used for ChatGPT, including its unchanged secret path. Click **Continue**.
4. Set **Name** to **Home Assistant**, choose **No sign-in**, and leave **Other options → Extra headers** empty for this secret-path setup. The private URL provides access; do not paste it into a chat.
5. Click **Add**. In our test, the connector appeared as **Connected** with a **Try It in Chat** button.
6. Click **Try It in Chat** and request a fresh status read without changing the light. In another chat, use **+ → Connectors** to enable Home Assistant where needed, rather than relying on ChatGPT's `@` activation procedure.
7. Continue with Section 3.2's off/on tests. **When Claude asks permission to operate the light, review the requested action and approve it before expecting a change.** Our Claude tests prompted for permission before both off and on.

Follow [Anthropic's custom connector instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp). Permission prompts can depend on the client, tool, and saved approval settings; the observed difference does not mean ChatGPT can never ask for approval. Keep individual approvals during testing; blanket permission is not needed to pass the tests.

#### Gemini

1. On the development machine, open [Gemini](https://gemini.google.com/) and **Settings → Connected Apps**; some layouts place this under Personal Intelligence.
2. Under **Custom apps**, add the exact public MCP URL and complete the supported authentication prompts.
3. In a new conversation, use `@` to select the custom app.
4. Check current eligibility and compatibility if setup is unavailable. Google's guidance currently limits this feature to eligible personal accounts and specified region/language/history settings.

Google documents initial setup in the web app and later use in web/mobile in its [custom-app guide](https://support.google.com/gemini/answer/17209137?hl=en). This section concerns Gemini Apps, not Gemini CLI or a custom API application.

### 3.1a Gemini testing sequence

After adding Home Assistant in the Gemini web interface, use the same Google account in Chrome, the Gemini Mac desktop app, and the Gemini iPhone app. Reuse the existing Funnel and MCP server.

1. **Web typed prompts:** start a chat, select Home Assistant with `@`, and request a fresh status read. Request light off and on separately and verify the changes.
2. **Web dictation:** dictate the same off/on requests, check the transcribed text, and send each message. Verify the light after each command.
3. **Mac desktop typed prompts:** open Gemini on the development Mac, enable/select the existing Home Assistant custom app where needed, and repeat the status and off/on checks.
4. **Mac desktop dictation:** dictate and send off/on messages and verify both changes. For the tested Gemini Mac app, use dictation: Gemini Live was unavailable there. Test Gemini Live on the mobile app instead.
5. **iPhone typed prompts:** open Gemini with the same account, select Home Assistant where needed, and repeat the status and off/on checks. For remote acceptance, use Section 4's cellular conditions.
6. **iPhone Gemini Live:** ask for off and on through the voice interface, complete any confirmations, and verify the actual light changes. Record this separately from dictation.

For this workflow, **web and Mac app speech input means dictation; the iPhone live conversation uses Gemini Live**. The owner confirmed Live was available only on mobile in their tested interfaces. Google separately documents [Live in the Gemini in Chrome browser feature](https://support.google.com/gemini/answer/16363185?hl=en); this is a separate interface. The owner attempted to activate it on December 9, 2026, but Gemini reported a gradual rollout and that it was not yet available to their account. Chrome Live Home Assistant control therefore remains untested due to availability, rather than a failed control test. Continue using web dictation or iPhone Gemini Live; retest Chrome Live when access becomes available. Avoid treating this account-specific rollout limitation as a universal product limitation.

The owner reported all six paths working on December 9, 2026, including the **native Gemini Mac desktop app**. Google's custom-app guide checked that day described web/mobile availability; the desktop result is an observed pass for the tested installation rather than a guarantee for every app version or account. Exact app versions, Gemini authentication choices, and action-approval behavior were not recorded. Follow the displayed prompts and record differences rather than assuming ChatGPT's or Claude's sign-in settings apply.

### 3.2 Test in the web chat: status first, then light control

1. With server Read Only Mode still on, ask: **“Use Home Assistant to report the current state of [light name]. Do not change it.”** Confirm the actual entity and state from a tool result.
2. If unavailable, restore fixture power and verify the bulb through WiZ and the standard Home Assistant card before retrying. Compare important timestamps with raw tool results rather than the AI's interpretation.
3. After status succeeds, turn **Read Only Mode OFF**, restart HA-MCP, refresh the selected AI's tools, and start a new connected chat. This permits changes through enabled tools; it is not an enforced light-only scope.
4. Ask **“Turn off [light name] using Home Assistant, then read its current state.”** Confirm tool success, the physical bulb, and the dashboard.
5. Repeat for on. Confirm the normal chimes and Piper announcements still work. Optionally test brightness, color temperature, or colors supported by the bulb.
6. Keep this successful web chat as a reference. Next test the desktop app separately below; successful browser control does not establish desktop or voice support.

If a request fails, ask the AI to inspect the tool error and fresh device state. Record failures and retries. Conversational recovery does not establish a root cause or first-attempt reliability. The initial experiment controls one light, but the enabled tools may have broader capabilities. Review access again when expanding the system; follow [Choose AI access and permissions](#choose-ai-access-and-permissions) before relying on the connection.

**Web acceptance check:** fresh status reads and physical on/off control work through the selected AI.

### 3.3 ChatGPT desktop app: activate, type, then speak

After the web test passes:

1. Open the ChatGPT desktop app on the development machine and sign in with the **same account/workspace** used for the web setup.
2. Start a new chat. Type `@` in the message box and select **Home Assistant**. If it is missing, check the account and connection before trying to create a duplicate plugin.
3. **Typed prompt test:** request the current light state without changing it. Then send **“Turn [light name] off”**, followed by **“Turn [light name] on.”** Verify both physical changes and the Home Assistant state. Confirm the existing chimes and spoken announcements still work.
4. **Optional dictation test:** dictate a command into the message box, review the text, and send it. Dictation sends a normal message; it is a separate test from a live voice conversation.
5. **Live voice test:** enter voice mode in the connected chat and ask for off, then on. Verify each physical change and fresh Home Assistant state. Repeat both directions to check that the voice interface can actually invoke the tools.
6. If voice claims success but the bulb does not change, return to typed commands in that chat. If typed control works, check the voice interface's custom-tool support and use a newer supported voice interface when available. Retest both directions; do not mark the test passed based on spoken assurances.

**Desktop app acceptance check:** activation through `@`, typed control, and live voice control are recorded separately. Voice passes only when actual light changes are confirmed. For Claude or Gemini, use that provider's connector controls in place of ChatGPT's plugin selection and repeat the same checks in its supported desktop interface.

### 3.4 Claude Desktop: enable the connector, type, then speak

1. Open Claude Desktop and sign in to the same account/workspace used for the web connection. Check that **Home Assistant** is available; reuse the remote connector rather than installing a separate local MCP server.
2. Start a chat and enable Home Assistant through **+ → Connectors**, where needed.
3. **Typed prompt test:** request the current light state, then request off and on separately. Review and approve Claude's permission requests. Confirm the physical light changes and Home Assistant state after each action.
4. **Live voice test:** enter the available voice interface in the connected chat, ask for off and on, and complete any permission prompts. Verify actual light changes rather than relying only on spoken confirmations.
5. Record typed and voice results separately. The owner verified both in Claude Desktop on December 9, 2026; permission before control was the only behavioral difference they reported compared with the successful ChatGPT tests.

## 4. Cloud AI phone chatbot — integration and cellular testing

### How the phone uses the same tools

The phone runs the provider's chatbot app or supported mobile web interface. With the connection enabled, its cloud AI can use the same MCP server installed in Section 2. You do not install ha-mcp or Funnel on the phone, and this route does not require the Home Assistant Companion App or the phone's private Tailscale VPN.

Once compatible devices are added later, a request could be **“Turn on the porch light; I'm heading home”** or **“Set the living room temperature to [desired temperature].”** These require a real controllable light/thermostat and suitable permissions; this component tests only the light already installed. Requesting an action while away is different from configuring an automatic arrival routine.

### 4.1 Integrate the phone interface

1. Install/open the chosen provider's official phone app, or its supported mobile web interface.
2. Sign in with the same AI account/workspace used in Section 3. Verify that the Home Assistant connection is available; do not assume it syncs into every device, model, or mode.
3. In ChatGPT on the iPhone, start a new chat, type `@` in the message box, and select **Home Assistant**. Use the existing connection from the web setup. In Claude on the iPhone, use the same Claude account and enable Home Assistant through the available connector controls (such as **+ → Connectors**) where needed. Reuse the web-created connector. For Gemini, use its supported custom-app selection controls.
4. If mobile lacks custom-tool access, test its supported mobile browser or mark that path unsupported for this client. Do not reinstall the MCP server to fix a client limitation.

### 4.2 iPhone: typed prompts first, then voice over cellular

1. Keep the Xubuntu server powered on and connected to its normal home network. Verify the bulb works in Home Assistant.
2. On the phone, turn **Wi-Fi off in Settings**, confirm cellular data is enabled, and disconnect the private Tailscale VPN for this test. You do not need to move physically out of Wi-Fi range.
3. **Typed prompt test:** in the chat where you enabled Home Assistant (`@` in ChatGPT; connector controls in Claude), type a request for a fresh read of the light state. Confirm a tool result, not an answer recalled from an earlier message.
4. Request off, then on. In Claude, review and approve the permission request before each action when prompted. Have someone at home verify the physical bulb and chime/announcement, or compare with a separately verified Home Assistant state read. Do not mark physical confirmation passed when only AI text was checked.
5. Repeat using dictation if available. Review the transcript before sending.
6. **Live voice test:** start the voice interface in the connected chat, ask it to turn the light off, then on, and complete any on-screen confirmations. Verify each actual light change and Home Assistant state. Repeat both directions.
7. **If voice reports success without changing the light:** return to typed commands to check whether the connection still works. Check for a newer supported voice interface or app update and repeat the voice tests. In our ChatGPT iPhone test, the initial voice interface claimed off/on without operating the bulb; switching to a newer voice interface allowed both commands to work. The exact version and underlying cause were not recorded, so do not assume every voice mode supports custom tools. Use typed commands or dictation until live voice is verified.
8. Close/reopen the phone app and repeat a fresh status request. Then test a new chat using the selection procedure below.
9. Restore Wi-Fi and your usual Tailscale setting after testing. Repeat on/off over cellular after the server restart check when practical.

**Phone acceptance check:** activation through `@` in ChatGPT or connector controls in Claude, fresh reads, typed off/on, and live voice off/on are checked separately. Remote use passes only after actual control works over cellular with private VPN disconnected. Record the provider, account/workspace, phone app/version, voice interface, and input modes. Desktop success alone does not pass this section.

**Claude iPhone verification:** the owner reported successful typed and live voice off/on control on December 9, 2026. Claude requested permission before turning the light off and on. Complete those prompts during both input-mode tests. No voice-interface replacement was reported for Claude. Cellular/VPN conditions and exact app versions were not recorded in that report, so the remote acceptance checks above remain necessary.

### 4.3 What must be repeated for new chats, phones, and accounts?

| Change | Repeat | Do not normally repeat |
| --- | --- | --- |
| New chat, same account | Select/enable Home Assistant if needed; perform a fresh status read before control. Chats do not automatically inherit every tool selection. | Funnel, proxy, and MCP installation. |
| Another phone, same AI account | Sign in, check connection availability and permissions, then repeat cellular and speech tests. | Server installation or a new server token solely because the phone changed. |
| Another household member's AI account | Explicitly configure/authorize its own connection using provider-supported settings; review access, then repeat desktop and cellular tests. | A second ha-mcp server for the same Home Assistant. |
| Another provider | Follow Section 5, then repeat its desktop and phone tests. | Existing working tunnel and server installation. |
| Changed tool settings or private path | Restart/refresh as required; update affected proxy/client URLs privately and retest. | Recreating unrelated devices or integrations. |

Do not share the secret URL casually with other accounts. Connections to the same ha-mcp instance can share its underlying Home Assistant authority; an AI account is not automatically a separate restricted Home Assistant user. Each additional account needs an intentional access decision.

### 4.4 Observed differences among ChatGPT, Claude, and Gemini

| Step | ChatGPT | Claude | Gemini |
| --- | --- | --- | --- |
| Web setup name | Custom MCP server/plugin | Custom connector | Custom app under Connected Apps |
| Sign-in setting tested | No authentication for the secret-path URL | No sign-in; no extra headers | Exact selection not recorded |
| After connecting | Connect Home Assistant; Try in chat may be absent | Connected with Try It in Chat in our test | Added successfully; exact completion screen not recorded |
| Enable in a new chat | Type `@` and select Home Assistant | Use connector controls, such as + → Connectors | Select the custom app with `@` where available |
| Web control | Typed off/on passed | Typed off/on passed | Typed and dictation off/on passed |
| Mac desktop control | Typed and live voice passed | Typed and live voice passed | Typed and dictation passed; Gemini Live unavailable in the tested Mac app; mobile Live passed |
| iPhone control | Typed and live voice passed | Typed and live voice passed | Typed and voice interface passed |
| Action approval observed | No equivalent per-action prompts reported in the successful tests | Permission requested before off and on | Not recorded; follow any confirmations shown |
| iPhone voice troubleshooting | Initial interface claimed success without action; newer voice interface passed | No equivalent workaround reported | No equivalent workaround reported |

These are observations from the tested accounts and interfaces, not permanent guarantees about the providers. All three reuse the same Funnel/MCP server, require an enabled connection, and need physical/state verification. Dictation transcribes a normal message; it is not evidence of live voice tool support. Recheck behavior after client or permission-setting changes.

## 5. Multiple cloud-based AI integrations

The same ha-mcp server and Funnel route can support more than one compatible AI provider. For example, after ChatGPT passes, connect Claude and/or Gemini without rebuilding the Home Assistant tools.

1. Leave the working server, proxy, and Funnel installation in place. Do not start a second ha-mcp server for another chatbot.
2. Choose the next provider and repeat its **Section 3.1** integration on the development machine.
3. Repeat **Section 3.2** web status/control tests, then the desktop typed and available speech checks described in **Section 3.3**, using that provider's connector controls (Claude Desktop is detailed in **Section 3.4**). Initial read-only testing is server-wide if using the global toggle, so coordinate it with existing clients; it will affect their write ability too.
4. Repeat **Section 4** on the phone over cellular. Mobile/live-voice compatibility must be established for that provider independently.
5. Name connections clearly and record results per provider/device/input mode. A pass for ChatGPT is not evidence that Claude or Gemini passed.
6. Test one provider at a time and avoid simultaneous configuration edits. Refresh every affected client's tool list after server changes.
7. If removing a provider later, disconnect its client connection. Do not turn off the shared Funnel route unless all remaining clients should lose access too.

## Recovery and maintenance

After updating the server, model, or client, repeat fresh status and on/off checks. Restart Home Assistant and the Xubuntu computer and verify recovery; repeat the desktop and cellular checks that previously passed. Test route disable/re-enable independently and retain the ordinary dashboard as a control path.

| Symptom | First check |
| --- | --- |
| Public root returns 404 | Expected for the restricted proxy; test the actual authenticated MCP path instead. |
| Desktop tools cannot connect | Exact public URL, private path, proxy/service status, Funnel, authentication, and provider support. |
| Status reads work but changes fail | Read Only Mode, enabled tools, restart completion, and stale client tool lists. |
| Desktop works but phone fails | Same AI account/workspace, mobile tool support, chat selection, cellular permission, and app version. |
| Dictation works but live voice fails | That voice mode's actual custom-tool support; use dictation while diagnosing. |
| Light unavailable | Fixture power, WiZ, and Home Assistant availability before changing MCP. |

Keep secret URLs and credentials out of chat, screenshots, and documentation. Local AI options remain in component 12. Review access when later integrations expand what the server can control.

## Next

Continue to optional [component 12: Local AI integration](12_home_assistant_local_ai.md), or skip it and continue to [component 13: Building out the system](13_building_out_home_assistant.md).
