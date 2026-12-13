# 5. Create a custom Home Assistant dashboard

## Goal and why we chose this setup

A custom dashboard is a control screen you arrange yourself: choose the devices, labels and controls that matter to your household. The default Home Assistant dashboard, accessible from **Overview** in our installations, is useful for exploring everything Home Assistant discovers. A smaller custom screen can make daily use easier by putting frequently used controls in one predictable place, with less navigation. It takes some initial setup, and you maintain its contents as the system grows.

We will create **Home controls**, with a large clock, a local weather panel, one working light control and tabs for future additions. Use four tabs in this order: **Home → Lights → Weather → Alarms**. Home begins with an expandable unlabeled quick-button row containing one WiZ light, followed by the clock, local weather and detailed light controls. The other three screens start as placeholders. In Home Assistant, a tab is called a **view**, and an individual control or text panel is a **card**. This guide uses built-in cards and the visual editor; the assistant also used the supported raw configuration editor to enter the initial layout in one operation. The saved cards and views remain editable visually. For this setup, HACS, custom frontend packages and programming are not required. See the official [dashboard introduction](https://www.home-assistant.io/dashboards/).

These steps work for either an old PC/Surface or an old Intel MacBook running Xubuntu and Home Assistant Container. Choose one target; you do not need both computers or two bulbs. The screen size and input method may differ, but the dashboard configuration approach is the same. A dashboard belongs to its Home Assistant instance and is not automatically copied to another installation.

**Current status:** Home controls was created on the Surface on November 28, 2026 using standard Home Assistant cards and views. Browser verification confirmed the clock, local weather and forecast, WiZ entity-state response, the three placeholder views and persistence after a browser reload. Physical observation and touch usability on the Surface remain for the owner to confirm. The same dashboard was subsequently created on the Intel MacBook; its browser checks passed as recorded below, with local physical/usability checks awaiting owner confirmation. The Surface bulb supports full color, while the Intel MacBook test uses a white-temperature ST19 Filament bulb. Show only controls supported by the selected bulb.

## Choose how to build it

Both paths below create the same **Home controls** dashboard using standard Home Assistant features. Choose **A** to describe the design in chat and have a tool-capable AI assistant create and refine it for you. Choose **B** to build it yourself entirely through the visual editor and drag-and-drop controls, without writing YAML. You can switch between the approaches later; an AI-created dashboard remains visually editable.

**Verified editor availability:** The Surface runs **Home Assistant Core 2026.11.2**, Frontend **20261028.6**, with the Container installation method. It already supports the Sections visual editor and drag-and-drop layout. No upgrade or HACS installation is needed for this guide. The editor is opened from the dashboard's upper-right pencil, rather than a separate drag-and-drop item in Settings.

## What you need

- A working [Home Assistant installation and tested WiZ bulb](04_home_assistant.md).
- An administrator account for creating and editing dashboards.
- A browser on the Xubuntu target or a development computer on the same trusted network.
- The intended light's actual entity, selected from Home Assistant rather than guessed.
- The correct local time zone and a working weather entity for the intended location. Online weather requires internet access; it does not require a physical weather station.
- No additional hardware for the placeholder tabs. Add real controls only after their components are installed and tested.

## Additional video guides

Search YouTube for [Home Assistant custom dashboard visual editor and Sections views](https://www.youtube.com/results?search_query=Home+Assistant+custom+dashboard+visual+editor+Sections). Check the demonstrated Home Assistant version; older videos may use different menus or require custom cards that this guide does not use. Official references are linked in the steps below. Documentation checked November 28, 2026; actual screen labels may vary.

## A. Have an AI assistant create the dashboard through chat

### A1. Describe the result and authorize the work

Give the assistant this guide, [component 04](04_home_assistant.md) and, optionally, the [configuration guide persona](../../prompts/05_configuration_guide.md). Tell it which Xubuntu computer to use and ask it to build the dashboard there. For example:

> Please create Home controls on my Surface's Home Assistant. Use standard built-in cards, with no HACS. Use tabs in the order Home, Lights, Weather, Alarms. On Home, put an unlabeled quick-button row with my working WiZ light directly below the tabs, then a large clock, local weather and detailed light controls. Make the other three tabs clearly labeled future screens. Keep Overview available. Inspect the actual light and weather entities, build it for me, verify the saved result, and update the project documentation. Ask me to sign in privately when needed.

Substitute an Intel MacBook or another PC for the Surface as appropriate. Give the desired weather locality and time zone; do not assume every reader uses our location or bulb.

### A2. Give the assistant access while keeping credentials private

1. The assistant checks the intended Home Assistant instance and available browser tools. It needs an authorized signed-in browser session to operate Home Assistant; SSH access alone does not provide that session.
2. Open the target instance in the supported browser, or let the assistant open it. Sign in yourself when asked and reply **Logged in**. Enter credentials only in the browser.
3. The assistant checks for an existing dashboard before creating one, identifies the real light entity, and reuses a suitable weather integration or helps configure one for the agreed location. Discuss which location the weather provider will receive before setting it up.
4. If local browser access requires an SSH tunnel, the assistant can help establish it. If a password-requiring system step is needed, it supplies one line for the development computer's Terminal, using the [component 04 handoff](04_home_assistant.md#our-assisted-workflow-and-password-handoff). The dashboard itself normally needs no Docker restart or system password command.

An assistant without browser-control tools can guide your clicks, but cannot create the dashboard directly. In that case follow path B with its guidance. Never provide Home Assistant passwords or authentication tokens in chat.

### A3. Let the assistant build, then refine it conversationally

The assistant creates the separate dashboard, adds standard cards and independent Sections views, checks navigation and saves the result. It may operate the visual editor or use Home Assistant's supported raw configuration editor to enter the layout efficiently. **That is the assistant's implementation choice; you do not need to learn or edit YAML.** Direct modification of internal `.storage` files is not part of this workflow.

Review the actual screen and request concrete refinements in chat. Our examples included: “Reduce the tabs to Home, Lights, Weather and Alarms,” “Add a one-light quick-button row,” “Remove the Favorites label,” and “Use Redwood Estates for weather.” The assistant applies the authorized change, checks the saved screen, and records the final arrangement. The light name in chat should identify the actual physical bulb; it need not match our example name.

### A4. Verify together and record the result

1. Have the assistant check the clock, weather, card/entity states, tab order and persistence after a browser reload.
2. On the Xubuntu target, confirm the physical light turns off and on and that the screen is readable and usable by touch or trackpad/mouse. Optional brightness, white-temperature and full-color tests depend on the bulb.
3. Report observations in chat. Have the assistant distinguish browser state checks from physical results you confirmed, and update the working record below. After the layout is accepted, ask the assistant to make **Home controls** the intended default and collapse the sidebar to icons, then verify startup on the actual target browser using B6 below. Record restart recovery separately if tested.

The Surface working record below documents what we actually built this way. The following manual path reaches the same design without an AI assistant.

## B. Create the same dashboard manually with drag and drop

All steps in this section use Home Assistant's visual controls. A **view** is a tab, a **section** groups cards, and a **card** displays a control, clock, weather or placeholder text. There is no need to open the raw configuration editor or write YAML. Menu labels can vary with the installed version.

### B1. Open the intended instance and identify the light

1. On the Xubuntu target, open Firefox at `http://localhost:8123`. From another computer, use `http://HOST_ADDRESS:8123`, substituting the target's current address. Sign in privately.
2. Open **Overview → Lights** and confirm the intended bulb responds to off and on.
3. Open **Settings → Devices & services → WiZ**, select the bulb and find its light entity. Open its entity settings if needed to see the entity ID. Record the ID privately for card selection; do not rename it just to match this guide.

**Basic check:** You know which physical bulb and light entity the new dashboard should control. If several bulbs are present, check the selected bulb before proceeding.

### B2. Create Home controls

1. Open **Settings → Dashboards → Add dashboard**.
2. Choose **New dashboard from scratch** when offered. Name it **Home controls**, select a suitable home icon and enable its sidebar listing. Choose administrator-only access only if that suits the intended users; this first editing session uses an administrator account.
3. Select **Create**, then open **Home controls** from the sidebar.
4. Enter edit mode using the pencil/**Edit dashboard** control, or its menu equivalent. If the new dashboard offers automatic area selection, use its **Take control** option to edit this new dashboard manually. Check that the title is **Home controls** before doing so.

Home Assistant recommends creating a separate custom dashboard while retaining Overview. See [creating and editing dashboards](https://www.home-assistant.io/dashboards/dashboards/). We will keep Overview available as a familiar route during testing.

**Basic check:** Home controls opens and is available for editing. Its exact URL should be copied from the browser rather than assumed.

### B3. Add the first working screen

1. In edit mode, edit the initial view, or use the **+** in the view bar to create it. Set its title to **Home**, path to `home`, and layout to **Sections**. Keep it a normal view, with **Subview** off, so it can appear as a tab. Set **Max number of sections wide** to **2** for our desktop layout; the cards can stack on narrower displays.
2. Create a section called **Lights** if one is needed. Within it, select **Add card** and choose **Tile**.
3. Select the actual light entity identified in B1 and use a recognizable display name. Keep its state visible. Save the card.
4. A Tile card normally toggles the light when you tap its icon and opens detailed controls when you tap the card body. Check the configured tap actions and make them predictable. See [Tile card controls](https://www.home-assistant.io/dashboards/tile/).
5. Optionally add supported brightness or white-temperature features through the card editor. You can also leave the tile simple and use its detail dialog for brightness, warm-to-cool white and full color where supported.
6. Save/finish editing and test off, then on, while watching the physical bulb. Make sure the state shown agrees with the bulb.

#### Add an expandable quick-button row

1. In Home edit mode, select **Create section → Manual section**. Remove its automatically added heading card through that card's menu so the quick row has no label. Open the section settings and set its width to span two section columns where offered. Move it to the top using the drag-and-drop instructions below.
2. Add one built-in **Tile** card for the tested light. Use a compact horizontal layout, show its name and state, and omit sliders from this quick control. In the card's **Layout** controls, choose a compact width and height; our quick tile uses six grid columns and one row. Set the card tap and icon tap actions to **Toggle**; optionally set hold to **More info**.
3. Save and test off/on. The quick tile and detailed light card use the same entity and should report the same state. They control one physical light, not two different lights.
4. When building out the system later, add more compact tiles to this same section, select the real entities and arrange them in a row. Let them wrap on narrow screens. Remove an unused quick tile through its card editor; this does not remove the device or integration. New buttons require no HACS or custom navigation code.

#### Add the large clock and local weather panel

1. In the **Home** view's edit mode, add a section near the top called **Time and weather**. Arrange it above the light controls so the time and weather are easy to glance at.
2. Select **Add card → Clock**. Choose a digital style, set the clock size to **Large**, and choose the preferred 12- or 24-hour format. Confirm its time zone matches the intended home location; our project uses `America/Los_Angeles`. Save it and adjust its layout size for clear reading on the target screen. These options are available in the built-in [Clock card](https://www.home-assistant.io/dashboards/clock/).
3. Check **Settings → Devices & services** for an existing weather integration and its `weather` entity. Confirm its location before reusing it. If none is configured, choose **Add integration → Meteorologisk institutt (Met.no)** and follow the location prompts. This built-in service uses the Home Assistant home location by default and requires no API key; see [Met.no setup](https://www.home-assistant.io/integrations/met/). Enter location information in Home Assistant, not in the project notes.
4. Return to **Home controls → Home**, enter edit mode, and select **Add card → Weather forecast**. Select the actual weather entity from the picker rather than guessing its ID. Name the panel **Local weather**, show current conditions, and enable a daily or hourly forecast supported by the provider. See [Weather forecast card](https://www.home-assistant.io/dashboards/weather-forecast/).
5. Save the layout. Compare the clock with the iPhone's local time and confirm it advances. Check weather location, temperature units, current conditions and forecast. This panel displays provider data for the location, not a measurement from a sensor at the house. Forecast updates depend on the provider and internet connection.

**Basic check:** Home controls → Home shows a readable large local clock and working local weather panel, and operates the correct physical light. Brightness, white temperature and different colors are optional tests dependent on bulb type.

#### Arrange and resize the screen visually

1. Open **Home controls → Home** and click the **pencil at the upper right** to enter edit mode. The dashed section outlines, card controls and **+** buttons appear.
2. To move a whole section, press and hold its **move handle** near the section's upper edge, drag it to the desired position, then release. Place the unlabeled quick-control section first, with **Time and weather** and **Lights** below it. These two lower sections sit side by side when there is room.
3. To move a card, press and hold it in edit mode, drag it to the desired slot in its section or another section, and release. Put the Clock above the Weather forecast card. Move only the card or section intended; dragging is a layout operation, not the same as using the light controls outside edit mode.
4. To change a card's size, open its pencil/**Edit card** control and use the **Layout** settings or resize controls offered by that card. Use the Clock's own **Large** setting for its time display. Save card settings before returning to the layout.
5. Use the section's **+ / Add card** control to add another quick tile later. Choose the actual entity and arrange it alongside the first tile. The row can wrap on a narrow screen; do not add dummy device buttons just to fill space.
6. Select **Done** to leave edit mode, then check the arrangement at normal viewing size. Re-enter edit mode to refine it. On a touchscreen, use a deliberate press-and-hold before dragging; a mouse or trackpad can be easier for initial placement.

See the official [Sections visual-editor and rearranging guide](https://www.home-assistant.io/dashboards/sections/). This is the standard drag-and-drop editor demonstrated in modern Home Assistant tutorials. The raw configuration editor is an optional alternative, not a prerequisite.

### B4. Add tabs for future screens

1. Re-enter edit mode. Use **+** in the view bar to create each view in the table below. Choose **Sections**, enter its title and path, leave **Subview** off, and save it.
2. Keep text titles visible. If you add icons, enable **Show icon and title** where available so the tabs remain easy to recognize.
3. In each future view, add a section if required, then add a built-in **Markdown** card containing the proposed placeholder text. These text cards require no device entity and do not operate anything.
4. Finish editing and select each tab. On a narrow display, check the tab bar for horizontal scrolling or overflow.

Home Assistant documents views as dashboard tabs and describes their layout and visibility options in [Dashboard views](https://www.home-assistant.io/dashboards/views/).

| View/tab, in display order | Suggested path | Initial contents | Later work |
| --- | --- | --- | --- |
| Home | `home` | One-light quick-button row, large clock, local weather and detailed light controls | Expand quick controls as tested devices are added |
| Lights | `lights` | Text: “Planned: room-by-room lighting controls. Use Home for the currently tested light.” | Expand lighting after testing each device |
| Weather | `weather` | Text: “Planned: detailed local weather and forecasts. The basic local weather panel is on Home.” | Add forecast details and any future station readings |
| Alarms | `alarms` | Text: “Planned: door status and Alarmo controls. No alarm controls are configured on this tab yet.” | [Zigbee](09_zigbee_network.md), then [Alarmo](10_alarmo.md) |

These placeholders mark where later work will go; they do not demonstrate working sensors, alarms, cameras, voice services or automations. Use the later guides to install and test each feature before replacing its placeholder with a live card.

#### Extend, reorder or remove tabs later

Use one independent, normal Home Assistant view per category. Each view has a stable descriptive path, its own sections and its own cards. Built-in view tabs provide navigation, so there is no fixed set of custom navigation buttons to rebuild when categories change. The category names and count are a starting plan, not a permanent limit.

- **Add:** Open **Home controls → Edit dashboard**, use **+** in the view bar, enter a unique title and path, choose **Sections**, and leave **Subview** off. Add a Markdown placeholder first or tested device cards when ready. Save and check that the new tab opens.
- **Reorder:** In dashboard edit mode, use the view-order controls available in the installed version to move a view to the desired position. Save and check the complete order on the target display. Keep Home first unless the owner chooses another landing screen.
- **Rename:** Edit the view title. Retain its existing path when practical so saved links keep working; if the path changes, update bookmarks and any navigation cards that link to it.
- **Remove:** First preserve any cards you want to keep in another view or a saved configuration copy. Open that view's settings in dashboard edit mode and use its delete option, checking the selected title before confirming. Remove any links to the deleted view. Deleting a view removes its dashboard layout, not the underlying devices or integrations.
- **Temporarily hide:** Use view visibility settings if a category should return later. Hiding a tab does not restrict access to its URL or replace user permissions.
- **Build out:** Replace each placeholder's text with tested controls when its component is ready. Keep unfinished sections clearly marked. Update the table and working record after changes, then repeat navigation, readability and browser-reload checks.

The current four tabs keep navigation compact. Add further independent views only when needed during system build-out; there is no fixed tab-count limit imposed by this design. Check scrolling or overflow if the tab list grows, and keep labels readable on the target display.

### B5. Test usability and choose how to open it

1. From **Home controls → Home**, test the physical bulb off and on using the quick light button; confirm the detailed light card agrees with its state. Optionally check brightness, white temperature/color balance and full color according to bulb capabilities.
2. Verify the clock shows the correct local time and advances; confirm the local weather panel has the intended location, units and forecast. Select **Lights → Weather → Alarms**, then return to **Home**. Confirm that this is their displayed order after Home. Confirm the correct content appears and all unfinished tabs clearly say they are planned.
3. Check readability and control size on the actual target. On a touchscreen Surface, verify touch taps and scrolling. On the Intel MacBook, verify trackpad/mouse clicks and scrolling. Resize sections if controls are cramped.
4. Reload the page and reopen the dashboard from the sidebar. Confirm the saved layout remains and still controls the intended bulb. Check that Overview is still accessible.
5. Follow **B6** to make Home controls the startup dashboard and reduce the sidebar to icons.
6. Check access with the account that will actually use the screen. Hiding a tab is a presentation setting, not an authorization boundary. A restricted everyday/dashboard account and later alarm access should be configured and tested separately; creating this screen alone does not establish those protections.

**Completion:** This component's basic proof of concept passes when Home controls reopens, displays the correct advancing local time and local weather/forecast, operates the correct physical bulb off/on, and all placeholder tabs can be navigated and are clearly labeled as future work. Optional bulb controls depend on the bulb. Record persistence after a Home Assistant restart separately if tested; a browser reload does not prove restart recovery.

### B6. Make Home controls the default, use dark mode and collapse the sidebar

Apply these steps in the **Xubuntu target's browser**, using the account intended for everyday dashboard use. Repeat on another browser/profile if necessary; a sidebar choice in the development Mac's browser does not establish the Surface's startup behavior.

1. Select your **user name/avatar** at the bottom of the sidebar, then open **Appearance**.
2. Under **Default dashboard** (sometimes labeled **Dashboard**), choose **Home controls**. This controls where that user goes when opening Home Assistant without a specific dashboard URL. See [Home Assistant user preferences](https://www.home-assistant.io/docs/configuration/user-configuration/).
3. If you also want Home controls to be the installation's initial default for other users, an administrator can open **Settings → Dashboards**, find **Home controls**, open its menu and select **Set as default**. Existing personal dashboard choices may override this initial default. For a dedicated display with different preferences from your other devices, use a separate Home Assistant user and test it. See [default dashboard settings](https://www.home-assistant.io/dashboards/dashboards/#setting-a-default-dashboard).
4. Return to **Home controls** and select the **sidebar toggle at the upper left**. On a desktop-width screen this collapses the labeled sidebar into a narrow vertical row of icons. Select it again to expand. We observed this icon-only appearance in the development browser; confirm it on the actual Surface or Intel MacBook.
5. For the icon-only rail, leave **Always hide the sidebar** off. That profile option hides the sidebar rather than requesting the compact icon rail; narrow/mobile layouts may hide it behind the menu anyway. Sidebar appearance is a browser/display preference, not part of the dashboard's cards.
6. If Firefox is configured to start with an explicit Overview URL, change **Firefox → Settings → Home** to the actual Home controls address. On our Xubuntu target this is `http://localhost:8123/home-controls/home`. An explicit old Overview bookmark or restored tab can still open Overview even after changing the default. Review Firefox's restore-previous-tabs setting if it keeps reopening the old page.
7. Close and reopen Firefox. Confirm **Home controls** opens, the sidebar stays in the desired compact state, and the light button and tabs work. If the sidebar expands, collapse it again in that browser and retest; do not claim startup persistence from a toggle in a different browser. Repeat after a target restart to verify the full startup path separately. This does not itself configure Firefox to launch automatically when Xubuntu logs in.

**Dark appearance:** Open your user avatar/profile. On the profile's main page, under **Theme → Theme mode**, choose **Dark** instead of **Auto** or **Light**. Auto follows the device's appearance and can therefore look dark on the development Mac but light on the Surface. Reload the target browser and confirm dark mode. On November 28, 2026, the assistant selected **Dark** for the signed-in OEM profile through development-Mac Chrome and verified the selection remained after reload; appearance in Surface Firefox still needs the owner's confirmation. If that browser remains light, select Dark there as well.

**Firefox controls:** Home Assistant's Dark mode changes the page, while Firefox's theme separately controls its tabs, address bar and toolbar. To make those dark too, open **Firefox menu → Add-ons and themes → Themes**, find the built-in **Dark** theme and enable it. Confirm both the dashboard and browser controls are dark. These are separate settings; neither requires HACS.

**Surface result — owner confirmed:** Home Assistant's Dark mode made the Home controls page dark. The owner also set Firefox's theme to Dark, which made the browser controls at the top dark. Both appearance changes are now confirmed on the Surface.

**AI-assisted equivalent:** Ask the assistant to perform the default-dashboard setting through its authorized browser, and help you apply and verify the compact sidebar in the target's browser. If it can only control the development browser, you perform the local Surface/Intel MacBook sidebar and Firefox steps and report the result. No HACS or YAML is needed for either preference.

**Current verification — November 28, 2026:** The assistant set **OEM → Appearance → Dashboard** from **Auto (use system settings)** to **Home controls**. The screen states that Appearance preferences persist across sessions and devices for the account. Opening the instance root URL in the development browser redirected to `/home-controls/home`; its narrow icon sidebar also remained after navigation/reload. The system-wide initial default was not changed. Test `http://localhost:8123/` in Firefox on the Surface while signed in as OEM. If its sidebar is expanded, use the upper-left toggle there once and verify persistence locally. The assistant cannot establish the Surface Firefox browser's local sidebar state through a toggle in development-Mac Chrome.

## Working record — Surface setup, November 28, 2026

The assistant verified the Surface over SSH and opened its Home Assistant through a local SSH tunnel because Chrome could not reach the LAN address directly. The owner signed in privately. In **Settings → Dashboards**, the assistant created a new dashboard from scratch, with title **Home controls**, URL path `home-controls`, and a sidebar entry. Overview was retained and the default dashboard was not changed.

The assistant selected the real WiZ bulb through the entity picker, then used **Edit dashboard → Open dashboard menu → Raw configuration editor** to enter and save the standard Sections layout and independent views. This is Home Assistant's supported editor, not direct editing of internal storage. Readers can create the same cards through the manual visual steps above. The initial layout uses two columns when space permits: time/weather on the left and the WiZ light on the right; narrower displays can stack sections.

No weather service was configured beforehand. With the owner's authorization, the assistant resolved the supplied location through the U.S. Census geocoder, obtained elevation from USGS, and configured **Meteorologisk institutt (Met.no)** using those coordinates and elevation. The device was named **Local weather**. The dashboard shows the provider's current conditions and a daily forecast in Fahrenheit. The street address and exact coordinates are deliberately omitted from this guide; configure your own location privately. Searching **Meteorologisk** located the integration in this installation; searching **Met.no** alone returned no result.

| Item | Observed result |
| --- | --- |
| Target | Surface, `oem-Surface-Pro`; Core **2026.11.2**, Frontend **20261028.6**, Container installation, verified on the About screen |
| Dashboard | **Home controls**, sidebar entry present |
| On-Surface URL | `http://localhost:8123/home-controls/home` |
| Direct LAN URL | `http://192.168.1.52:8123/home-controls/home` at the observed Surface address |
| Development-Mac session | Local SSH tunnel at `http://127.0.0.1:18123/home-controls/home`; requires the tunnel to remain open |
| Light entity | `light.wiz_bulb`, shown as **WiZ Bulb** |
| Toggle check | Browser reported **Off**, then returned to **100%** after toggling back on; owner physical observation still needed |
| Optional light controls | Brightness, white-temperature and hue sliders rendered; their physical changes were not exercised in this session |
| Clock | Standard digital Clock card, Large, 12-hour format, `America/Los_Angeles`; observed advancing across minutes |
| Weather | `weather.local_weather_2`; standard Weather forecast card rendered Redwood Estates current conditions and daily forecast |
| Current tab order | **Home → Lights → Weather → Alarms** |
| Quick-button row | One compact WiZ tile above clock/weather; tile body tested Off then back to 100%, with the detailed card agreeing |
| Navigation | Each placeholder tab opened its named future screen; all tabs visible at the development browser's tested width |
| Browser reload | Clock, weather, light card and ordered tabs persisted after reload |
| Extend/reorder controls | Standard Add view and Move view left/right controls were observed in edit mode; no custom navigation dependency |
| Remaining verification | On-Surface touchscreen readability/taps, owner observation of physical bulb, restart recovery and restricted everyday account |
| Intel MacBook dashboard | Subsequently created; see repeat-test record below |

### Simplified tabs and quick controls — November 28, 2026

At the owner's request, the assistant reduced the dashboard to **Home, Lights, Weather, Alarms**, in that order. The removed category screens contained only placeholder text. They can be recreated later through **Add view** using the extension procedure above.

The assistant added a full-width quick-control section at the top of Home with one compact WiZ toggle tile. At the owner's subsequent request, its Favorites heading was removed so the light button sits directly below the tabs. The clock, Redwood Estates weather panel and detailed light controls remain below it. Clicking the quick tile changed Home Assistant's reported light state to **Off**; clicking again restored **100%**, and the detailed light card agreed. A browser reload retained the four tabs, quick-button row and restored light state. Physical observation on the Surface remains for the owner to confirm.

### Weather location refinement — November 28, 2026

The owner requested **Redwood Estates, CA** as the nearby mountain-area forecast location. The assistant changed Met.no's location to the community reference point (approximately 37.156335, -121.986626) and elevation to approximately **496 m**, using [Redwood Estates geographic reference information](https://topoquest.com/place/california/populated-place/redwood-estates/1659488). The original forecast had used the supplied address's resolved coordinates and elevation, not downtown Los Gatos.

Changing the coordinates created a new active entity, `weather.local_weather_2`, while the old `weather.local_weather` became unavailable. The assistant updated the dashboard card to the new entity and verified current conditions and a daily forecast displayed again. The panel remains named **Local weather**. This is a forecast for the selected community, not an on-site measurement of the owner's ridge microclimate.

## Intel MacBook repeat test — November 28, 2026

The owner asked the assistant to apply this guide to the Xubuntu Intel MacBook. The assistant opened a separate local SSH tunnel on development-Mac port **18124** to target `192.168.1.38:8123`, and the owner signed in privately to that instance. No Home controls dashboard existed there. The assistant created it from scratch using the same standard Sections layout, with the unlabeled one-light quick row, clock, local weather and detailed light controls, and **Home → Lights → Weather → Alarms** tabs.

**Bulb availability:** Porch Light initially reported unavailable. The owner confirmed the fixture's physical switch was off and turned it on. The entity then became available. Clicking the new quick tile changed its reported state to Off, then back to 100%; the detailed tile agreed. This verifies browser/entity response, while physical observation of the new dashboard's commands remains for the owner.

**Weather:** Met.no was already installed, unlike on the Surface at the start of its dashboard setup. The assistant changed its previously configured location to the same Redwood Estates reference point and approximately 496 m elevation. As on the Surface, changing location created a new active weather entity and left the previous entity unavailable. The new dashboard references the active entity; current conditions and daily forecast were verified.

| Item | Surface | Intel MacBook |
| --- | --- | --- |
| Installed version observed | Core 2026.11.2; Frontend 20261028.6 | Core 2026.11.3; Frontend 20261028.8 |
| Dashboard procedure | Standard Sections, built-in cards; supported raw editor used by assistant | Same procedure worked; no hardware-specific layout change required |
| Dashboard address on target | `http://localhost:8123/home-controls/home` | Same local URL, on the MacBook itself |
| Light entity | `light.wiz_bulb` | `light.porch_light` |
| Light features shown | Brightness, white temperature and full-color hue | Brightness and warm-to-cool white temperature; hue omitted to match bulb |
| Weather preparation | Added Met.no | Reused existing Met.no and changed location |
| Active weather entity | `weather.local_weather_2` | `weather.met_no_37_156335_121_986626` |
| Quick-button on/off | Browser reported Off then 100% | Browser reported Off then 100% after fixture power restored |
| Placeholder navigation | All current tabs verified | Lights, Weather and Alarms opened their future screens |
| Default dashboard | Home controls selected for OEM | Home controls selected for this instance's independent OEM account; opening root URL redirected correctly |
| Home Assistant appearance | Dark selected; owner confirmed on Surface | Dark selected; owner confirmed Home controls looks good locally |
| Sidebar | Compact icon rail verified in development browser; local browser preference | Compact icon rail verified after reload in development browser; MacBook Firefox preference still needs local check |
| Browser reload | Layout persisted | Layout, weather and light state persisted; clock observed advancing |

**Owner confirmation:** The owner reported that Home controls looks good on the Xubuntu MacBook. As on the Surface, Firefox required its own **Dark** theme to darken the browser controls. The owner also set Firefox to a **custom home page using the Home Assistant URL**. The exact URL entered was not supplied. These are separate from Home Assistant's default-dashboard and theme settings; include both Firefox adjustments when following this guide on either target. Physical bulb response from the new custom screen, sidebar persistence and startup/restart recovery have not been explicitly confirmed by this report.

**Remaining local verification:** On the Xubuntu MacBook, open Firefox at `http://localhost:8123/` while signed in as its OEM user. Confirm it opens Home controls, the clock/weather are readable, all four tabs work and the physical Porch Light responds. Optionally test brightness and warm-to-cool controls. If needed, collapse the sidebar in that Firefox session, select Dark in Home Assistant's profile, and separately enable Firefox's Dark theme for its toolbar. These browser-local checks cannot be established by operating Chrome on the development Mac. Firefox's home page and theme were subsequently set by the owner as recorded above. Automatic launch was not configured in this test. Restart recovery and backup/restore remain untested.

## Troubleshooting and maintenance

If editing controls are missing, check the signed-in account and that you opened the newly created dashboard. If a card reports an unavailable or missing entity, verify that entity in the WiZ integration and test it from Overview before changing the layout. If the icon and card body behave differently, review their individual tap actions. If a tab is missing, check whether it was made a subview, hidden for the current user, or moved into narrow-screen overflow.

If the clock shows the wrong time, check its time-zone setting and the user profile time zone. If weather is missing, check the selected weather entity, integration location and internet access; confirm the provider supports the chosen forecast type.

Keep controls and names understandable. Review the screen after adding or replacing devices; a manually arranged dashboard needs maintenance. Save an export or copy of its configuration through the supported dashboard editor when available, keep it with private Home Assistant backups, and verify restoration separately. Do not publish private dashboard data or alarm codes.

## Next

Continue to [Home Assistant phone app](06_home_assistant_phone_app.md), then optional [local chime and MPD](07_home_assistant_chime.md), [text to speech with Piper](08_home_assistant_text_to_speech.md), followed by [Zigbee controller and network](09_zigbee_network.md), [Alarmo](10_alarmo.md), and optional [cloud AI](11_home_assistant_cloud_ai.md) and [local AI](12_home_assistant_local_ai.md). As later components are installed, return here to replace the relevant placeholders and repeat the dashboard checks. Link observed outcomes to the [test results](../04_test_results.md) and [acceptance checklist](../02_acceptance_checklist.md) when applicable.
