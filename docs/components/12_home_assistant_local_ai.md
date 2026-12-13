# 12. Integrate an existing local AI with Home Assistant — optional

## AI integration is optional

**Neither component 11 nor component 12 is required before expanding Home Assistant.** After Zigbee and Alarmo, you can skip both AI guides and continue with [component 13: Building out the Home Assistant system](13_building_out_home_assistant.md). Existing dashboard controls and automations do not depend on an AI connection.

We made these components optional because AI control of home automation—and especially alarm systems—is a controversial topic. AI capabilities and integrations are evolving quickly, and AI can misunderstand requests or make mistakes when selecting and executing actions. These guides offer an optional proof of concept, not a requirement to entrust household or alarm control to AI. You can continue building and using Home Assistant through its ordinary controls and automations without adopting AI control.

## Goal and scope

Connect a **previously created local AI system** to Home Assistant using ha-mcp. These are general guidelines: exact menus, transports, authentication, and chat activation depend on the existing AI application. Prefer a private connection where practical; the working Funnel endpoint from component 11 is an optional alternative. Follow this guide with your **Xubuntu laptop** hosting Home Assistant; the local AI can run on another computer. Do not assume the older Home Assistant computer also has capacity to run the model.

**This component is optional.** You can skip it and continue directly to [component 13: Building out the system](13_building_out_home_assistant.md). It is not a prerequisite for Zigbee, Alarmo, or the remaining project.

Creating, installing, or tuning a CPU- or GPU-based local AI system is **out of scope**. This document covers connecting an existing, working system and testing its Home Assistant tools, not building a model server or speech-recognition stack.

## Local AI versus cloud AI: ongoing costs and privacy

| Consideration | Local AI | Cloud AI |
| --- | --- | --- |
| Model processing | Runs on hardware you control when a local model is selected. | Runs on the provider's infrastructure. |
| Ongoing costs | Can avoid a model-provider subscription or per-request inference bill; electricity, hardware, maintenance, and any paid software still cost money. | Free tiers may suffice, but usage limits, subscriptions, or API charges can apply. |
| Privacy | Prompts and tool results can remain within your controlled systems if the complete application stack is local. | Relevant prompts and tool results are sent to the selected provider. |
| Responsibility | You maintain the model runtime, client, updates, and available computing capacity. | The provider operates the model infrastructure; you manage your account and connector. |
| Capabilities | Depend on the selected model and client, particularly reliable tool calling. | Depend on the provider, model, account, and current feature availability. |

Local inference is not automatically free or private in every respect. Check whether the client uses hosted models, telemetry, web search, cloud fallback, or external speech processing. A local chat interface can still call a cloud model. Existing conversations and tool logs may also contain private home information.

## How local AI connects and uses tools

The overall pattern resembles the cloud AI workflow:

1. **Add an MCP connection** in the local AI application. Reuse the existing ha-mcp server if installed; adding a client connection does not require another server instance.
2. **Enable its Home Assistant tools** for the selected model and conversation.
3. **Request a status read**, then test light control and verify the result.

Typing `@` is a feature of some chat applications, not an MCP requirement. Other clients use a tools menu, connection toggle, model preset, or configuration file. Check whether the selection applies to one chat or persists for future chats. Both the model and its application must support tool calling; a model runtime API alone does not provide MCP integration.

The application passes available tool definitions to the model, executes the requested calls, and returns results to it. ha-mcp translates Home Assistant tool operations into Home Assistant API calls. The route is **local AI application/model → ha-mcp → Home Assistant API → device**. The model does not need to construct a new API integration for each request.

Examples of clients with documented MCP support include [LM Studio](https://lmstudio.ai/docs/integrations/mcp-remote) and [Open WebUI](https://docs.openwebui.com/features/extensibility/plugin/tools/). These are examples, not systems installed or verified by this component. Check current transport and model compatibility before choosing settings.

## Choose connectivity: private access or Funnel

| Connection | When it fits | Exposure and requirements |
| --- | --- | --- |
| Same computer, loopback | AI application and ha-mcp run on the same host | No public route needed. Loopback addresses refer to the connecting process's own network environment; containers may need separate networking configuration. |
| Home network (LAN) | AI runs on another computer at home | No public route needed. Configure an authenticated listener/proxy reachable only from intended devices and restrict it with firewall rules. |
| Private Tailscale VPN | AI runs on another enrolled device, locally or remotely | No public Funnel route needed. Restrict tailnet access and retain MCP authentication. |
| Existing Tailscale Funnel | Reusing component 11 or serving a client that needs a public endpoint | Reuses its restricted HTTPS proxy and secret path, but remains internet-facing and requires internet connectivity. |

**Prefer private reachability for an exclusively local AI connection.** Removing the public route reduces exposure; it does not remove the need for credentials, updates, permissions, or trustworthy clients. A compromised authorized device can still misuse available tools.

Component 09's direct MCP listener and proxy bind to loopback. Another computer cannot reach them merely by substituting a LAN or Tailscale IP address. A private deployment needs an intentionally configured listener/proxy, matching authentication, and firewall/access rules. Do not bind an unrestricted service to every interface or expose its settings page just to make the connection work. Exact private deployment commands depend on the existing server and client and must be prepared and checked for that installation.

If reusing Funnel, retain the exact-path proxy from [component 11](11_home_assistant_cloud_ai.md#1-tailscale-funnel--installation-and-testing). It exposes the restricted MCP endpoint, **not the complete Home Assistant dashboard**. The enabled tools can still have broad authority. Local inference through Funnel is not an exclusively private-network or offline design.

If cloud AI clients still use Funnel, leave their shared route in place while connecting local AI privately. Only disable it after intentionally retiring all clients that depend on it. A private local AI connection does not itself remove an existing public route.

### Can someone sniff the secret URL?

With correctly validated HTTPS, ordinary network sniffing generally cannot reveal the secret URL path: TLS encrypts the path, query, and request contents. Observers may still learn the destination hostname or IP address. A plain HTTP LAN connection does not provide that same protection; use a suitable encrypted connection or protected VPN transport for credentials.

The complete URL can instead leak through screenshots, chat messages, clipboard/browser history, configuration files, logs, or a compromised device/account. Clients holding the URL can read it, and a cloud provider receives it when configured as a remote connector. In the component 11 secret-path design, **the URL is a bearer credential**: anyone holding it can potentially invoke the enabled tools while the endpoint is reachable. HTTPS protects transit, not disclosure at either endpoint.

Keep secret URLs out of prompts and shared records, protect stored settings, and rotate the secret if disclosed. Update affected proxies and clients after rotation. Private LAN or Tailscale access adds a reachability barrier so that knowing the URL alone is insufficient from the public internet. Entity visibility filters and AI promises are not substitutes for enforced access controls.

## CPU-based versus GPU-based local AI

| Approach | What it means | Practical implications |
| --- | --- | --- |
| CPU-based | The general-purpose processor performs model inference, using system memory. | May reuse existing hardware; response times can be longer, especially with larger models or long tool descriptions. Sufficient RAM is still needed. |
| GPU-accelerated | A supported graphics processor accelerates model inference, using GPU memory or shared/unified memory depending on the hardware. | Often faster for suitable workloads, but requires compatible hardware, runtime support, and enough memory. A dedicated GPU is not mandatory on every platform. |
| Mixed CPU/GPU | The runtime divides model work between CPU and GPU resources. | Performance depends on how much fits in the available memory and the runtime's implementation. |

These are ways of running models, not guarantees of intelligence or tool reliability. Model choice, context capacity, memory, and the MCP client's implementation also matter. Check the existing runtime's hardware documentation; for example, [Ollama hardware support](https://docs.ollama.com/gpu) and its [CPU/GPU placement checks](https://docs.ollama.com/faq#how-can-i-tell-if-my-model-was-loaded-onto-the-gpu). This project does not install drivers, purchase hardware, download models, or benchmark a new AI host.

## Follow the guide with an AI assistant

Give the assistant this guide and identify the already working local AI application and runtime. For example:

> Connect my existing local AI system to Home Assistant through ha-mcp. Prefer a private LAN or Tailscale connection where practical; explain any listener/proxy changes needed before applying them. Reuse an existing MCP server, or use the protected Funnel endpoint from component 11 if that is the chosen route. Inspect its native MCP and tool-calling support, preserve its model configuration, and help test status and light control. Do not install a new model system. Give me single-line SSH commands if a target computer needs a password, and keep credentials out of chat.

The assistant checks the existing client's documentation and prepares the supported connection settings. The owner enters credentials privately and confirms physical light behavior. Manual users follow the same steps below. Because this component accepts an existing system rather than prescribing one AI product, exact client menus depend on that system.

## What you need

- Components 01–10 completed on the selected Home Assistant host.
- A working ha-mcp server and checked access controls. Reuse component 11's installation if present; a cloud AI account and public Funnel route are not prerequisites for a private deployment. If starting after 01–10, follow the applicable MCP installation and protection guidance in component 11, adapting and verifying private reachability without enabling Funnel.
- A previously working local model runtime and chat/agent client. Record the model, runtime, client, and versions.
- A model/client combination that supports tool calling and an MCP client that can connect to ha-mcp's actual HTTP transport and authentication.
- A verified route from the AI application to MCP: loopback, protected LAN, private Tailscale, or optional Funnel. Internet access is needed for Funnel and any other online dependencies; do not assume every private setup works offline.

A model API URL alone is not an MCP client. A working local chatbot without tool support is not yet sufficient; selecting or building the missing infrastructure is outside this component's scope.

## Review AI permissions

Follow the shared [Choose AI access and permissions](11_home_assistant_cloud_ai.md#choose-ai-access-and-permissions) guidance before enabling tools. Local inference does not change Home Assistant permissions or automatically exclude Alarmo. Reuse and verify the same policy when sharing the MCP server; do not duplicate an independent rule set unnecessarily.

## Step 1: Verify the existing AI system

1. Start the existing local AI and send a simple text request. Confirm it responds before making Home Assistant changes.
2. Confirm which model is selected and that inference really runs locally. Check any cloud fallback or external services.
3. Consult the client's current documentation for remote MCP support, authentication, and tool calling. If these are missing, stop this optional integration and continue with the rest of the project.
4. Confirm the client has sufficient context capacity for the enabled tools. Begin with a small relevant tool set; do not assume the cloud client's working configuration suits the local model.

## Step 2: Configure and activate the MCP connection

1. Open the local AI client's MCP/tools connection settings and add a connection named **Home Assistant**.
2. Select the connectivity option above and verify its listener/proxy and access restrictions. Enter the actual MCP endpoint, preserving its required private path. For Funnel, use the exact HTTPS URL verified in component 11. Do not enter the model runtime's API URL here.
3. Supply credentials using the client's supported protected fields and select the transport required by ha-mcp. Never paste secrets into a prompt or commit them to this repository.
4. Refresh/discover tools and enable the connection for the chosen local model's conversation using the client's tool controls. Use `@` only if that client supports it; otherwise use its selector, toggle, preset, or configuration. If configuration is file-based, follow that client's documentation and protect the file appropriately.
5. Begin with read-only tools and verify a fresh status read. Enable only the write capability needed for the light test when ready, and review any approval prompt. If using a shared server-wide Read Only Mode setting, coordinate changes with its other clients. Do not claim a light-only security boundary unless it is actually enforced. Review AI access again when adding later components. Do not enable broader write tools just because inference is local.
6. Confirm tool discovery succeeds before testing device actions. Reuse the existing ha-mcp server; do not create a second instance for the local AI.

The route is **local AI client and model → chosen private connection or optional Funnel → ha-mcp → Home Assistant**. The local AI computer does not have to be the Xubuntu Home Assistant host. The M5 or phone interface works only if the previously built local AI system already provides that interface; this guide does not create mobile access to the model server.

## Step 3: Test status and light control

1. Ask: **“Use Home Assistant to report the current state of [light name]. Do not change it.”** Check that an actual tool call returns the correct entity and state.
2. Ask: **“Turn on [light name] using Home Assistant.”** Review any confirmation and verify both the physical bulb and dashboard.
3. Repeat for off, then request a fresh status readback. Do not accept a plausible answer without tool execution.
4. Confirm the standard dashboard controls, existing chimes, and Piper announcements still work.
5. Optionally test brightness, color temperature, or colors according to the bulb's capabilities.
6. Record response time, tool-selection errors, and any retries. Repeated incorrect calls mean the model/client combination has not passed this test, even if one request succeeds.

## Step 4: Optional speech input

If the existing AI client already supports speech-to-text, dictate the same on/off requests into a connected chat, review their transcription, send them, and repeat the physical checks. Record whether transcription runs locally or in the cloud; local model inference does not establish local audio processing. Live voice tool use must be tested separately if offered. Installing speech services or wake words remains out of scope.

## Step 5: Test recovery and independence

1. Restart the local AI client and repeat status and on/off tests.
2. Restart Home Assistant and confirm ha-mcp and the chosen listener/proxy route recover, then repeat the tests.
3. Stop the AI application and verify ordinary Home Assistant dashboard and automation operation continues.
4. If testing an internet interruption, expect Funnel-based calls to fail. A private setup may continue only if its model, networking, tools, and speech services have no online dependencies. Check that failures are reported rather than claiming the light changed. Restore connectivity and retest.
5. Confirm that skipping or disconnecting this optional local AI does not prevent proceeding to the next component.

## Troubleshooting and maintenance

- **Chat works but tools are absent:** inspect the client's MCP connection and the model's tool-calling support separately.
- **Tools are discovered but used incorrectly:** check model suitability and context capacity; reduce enabled tools and repeat the read-only test before further actions.
- **Connection fails:** check the selected route, actual listening address, firewall/tailnet permissions, transport, and authentication before altering the model runtime. For Funnel, repeat component 11's proxy and public endpoint checks.
- **Responses are slow:** consult the existing system's resource monitoring; this guide does not promise real-time response on older CPUs or prescribe a hardware upgrade.
- **Privacy differs from expectations:** inspect the actual inference, speech, logging, fallback, and connection paths rather than relying on the label “local.”

After client, model, or ha-mcp updates, refresh the tools and repeat the functional tests. Keep private home data and credentials outside shared records.

## Status and next

This procedure has not yet been verified with a specific local AI system in this project. Record the existing system's details and observed results when performed; do not describe it as installed or tested until then.

Continue to [component 13: Building out the Home Assistant system](13_building_out_home_assistant.md). Local AI is optional.
