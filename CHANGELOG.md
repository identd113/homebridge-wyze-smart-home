# homebridge-wyze-smart-home

# Funding   [![Donate](https://img.shields.io/badge/Donate-PayPal-blue.svg?style=flat-square&maxAge=2592000)](https://www.paypal.com/paypalme/AllenFarmer) [![Donate](https://img.shields.io/badge/Donate-Venmo-blue.svg?style=flat-square&maxAge=2592000)](https://venmo.com/u/Allen-Farmer) [![Donate](https://img.shields.io/badge/Donate-Cash_App-blue.svg?style=flat-square&maxAge=2592000)](https://cash.app/$Jfamer08)

If you like what I have done here and want to help I would recommend that you firstly look into supporting Homebridge. None of this could happen without them.

After you have done that if you feel like my work has been valuable to you I welcome your support through Paypal or other means. 

## Releases

This plugin is built on the [wyze-api](https://github.com/wyze-smart-home/wyze-api) library. For API-level changes (login, 2FA, device commands), see the [wyze-api changelog](https://github.com/wyze-smart-home/wyze-api/blob/2.0.0/CHANGELOG.md).

### v2.0.0-beta.4

Everything since the last published beta, **2.0.0-beta.3**. An earlier `2.0.0-beta.4` was prepared but never published to npm; its number is reused for this release and its changes are in it. It pairs with `wyze-api` 2.0.0-beta.4, which npm installs for you. With an older `wyze-api` the features that need it switch themselves off, and the log says so.

**Before you upgrade**
- **Breaking: the Privacy switch is now on when the camera is off.** It used to be on when the camera was on, the opposite of its name. Turning Privacy on now powers the camera off, and turning it off powers it on. There is no setting to keep the old direction. Any scene, automation or Siri phrase that uses a camera's Privacy switch now does the opposite and needs to be changed: where it turned Privacy on to switch the camera on, it must turn Privacy off, and the other way round. After upgrading, check each such automation.
- **New HomeKit tiles appear by themselves.** A camera whose recent events show motion gets a Motion Sensor, one that shows sound gets a Sound Sensor, and one on a Wyze plan with AI detection gets Person, Vehicle, Pet and Package sensors. You can switch any of them off (see "A card for each camera" below).
- **Camera options moved.** The Cameras section is no longer in the settings form. Each camera's options (the extra switches and the sensors) are on that camera's card, under the form, and are saved with the card's own button. Your existing config keeps working and nothing in it changes.
- **The settings form is now plain sections** that open and close, with Account open, instead of a strip of tabs.
- **Homebridge 1.x must be 1.8.5 or newer.** `engines.homebridge` is now `^1.8.5 || ^2.0.0` (it said `^1.6.0`). This plugin needs Node 22, and Homebridge 1.x supports Node 22 only from 1.8.5 (Node 24 from 1.11.1; no 1.x supports Node 26). On an older Homebridge 1.x, update Homebridge first.
- **Rolling back:** `npm install homebridge-wyze-smart-home@2.0.0-beta.3`. Your config keeps working and the new settings are ignored. Cameras then have the old Privacy direction again.

**New**
- **Night vision switches** (`cameras[].nightVision`, off by default). Two HomeKit switches for a camera: Night Vision (always on) and Night Vision Auto; with both off, night vision is off. The Wyze cloud does not offer this setting, so the plugin asks the camera directly over your home network. Homebridge has to be on the same network as the camera, and only cameras that answer there work (the Cam v2, Cam v3 and Doorbell v2 are tested). A change takes a few seconds, and the Wyze app cannot watch that camera meanwhile.
- **A card for each camera on the settings page.** Everything about one camera in one place: its Cam Plus plan, the sensors it was found to have (click one to turn it on or off), a warning when its sound recording is off in Wyze, and checkboxes for its extra HomeKit switches (garage door opener, spotlight, floodlight, siren, notifications, motion detection, night vision). Sensors are labelled as sensors and the switches as switches, so "Motion sensor" (reports motion) is not confused with "Motion Detection on/off" (turns the camera's own detection off and on). A notice appears while a change on a card is not saved yet.
- **A camera test page** (optional, off by default). Set `advanced.webServerPort` to a port from 1024 up and restart Homebridge. The settings page then has an **Open camera test page** button. The page runs in Homebridge and is reached from another computer on your network by a link with a token that changes at every restart; it serves only your local network. It lists your cameras and tests each one directly, showing each step and what the camera answered, and it shows the sensors and the Advanced settings as the config file holds them (read-only: changes are made on the settings page).
- **Report a device that is not supported.** The test page's **Other devices** tab lists devices on your account that the plugin does not support yet. **Test and collect report** reads what Wyze knows about the device (read only, naming each endpoint it asks, with your MAC address, device name, IP address and Wi-Fi name removed), and **Report this device on GitHub** opens the add-a-device form with the model, type and findings filled in. Nothing is sent until you submit the form, and you can download the report to attach.
- **Motion and Sound sensors for cameras.** A Motion Sensor and a Sound Sensor are added to each camera that has the events. `motionSensor` and `soundSensor` per camera are `auto` (the default: added when the camera's last week of events shows events of that kind), `on` or `off`. A sensor reacts only to an event less than 30 seconds old, so reading older events again never switches it. With the Sound Sensor on, sound no longer switches that camera's Motion Sensor.
- **Person, Vehicle, Pet and Package sensors** for a camera whose events carry Wyze's AI labels (a Wyze plan with AI detection), with the same rules. `detections` per camera is empty (automatic), a list such as `["person", "pet", "face"]` for exactly those, or `["none"]`. Face is available only by naming it.
- **Sensors stay on for 2 minutes** (`advanced.sensorHoldSeconds`, 5 to 3600), counted from the time of the event on Wyze's clock. A newer event extends it.
- **The Cam Plus plan on each camera card, and in the log.** The plugin reads your account's plans once at startup and shows "Cam Plus: Annual Plan, until 2027-03-03", or "No Cam Plus plan" with the note that Wyze then lists about one event per 5 minutes. The log warns about a camera with no plan, a lapsed plan, or one that ends within 14 days.
- **A camera switched off with its Privacy switch shows a black picture with a crossed-out red dot** in the Home app, instead of its last picture (which looked live).
- **The Advanced options are on the settings screen:** Picture Refresh, Refresh the Picture on Motion, Sensor Stays On, Quick Live View and the Camera Test Page Port. The number options are plain number inputs, not sliders.
- **Fewer requests to Wyze.** The properties of all cameras and lights are read in one request per refresh, not one request each. A device that cannot be served that way reads its own, and the log says so once.
- **Unsupported devices are named in the log** when the model is known: the Duo Cam Doorbell, Window Cam, Battery Video Doorbell and Solar Cam Pan (`ME_WCO3`), with a link for helping to get them supported. All four are also in the new-device form's list, and the README's "Not Yet Supported" table adds the Solar Cam Pan and notes that the October 2026 Solar Cam has no model code yet.
- **Better GitHub forms.** The device form takes reports that a device works, partly works or does not work, lets you pick the device by name, and starts on "It is not supported yet". The bug form asks for the `wyze-api` version and points to the camera test page for one camera that will not connect. Pasted logs and configs are checked for credentials.

**Fixed**
- **Upgrading an older config keeps `snapshotOnMotion: false`.** The rewrite to the 2.x shape dropped every `false` in `advanced`, but this option is on unless set, so an explicit opt-out was lost and motion-triggered pictures came back (which wakes a battery camera on every event). Options that are off by default are still left out.
- **Upgrading an older config keeps `pluginLoggingEnabled: true`.** The legacy toggle was never read when the log level was worked out, so the plugin's verbose lines disappeared after the rewrite. It now gives `debug`, as `apiLogEnabled` does; an explicit log level still wins.
- **Upgrading an old config no longer drops the child bridge settings** (`_bridge`: its name, pin and port), which made every accessory need pairing again. The log note about the backup now says it holds your old password.
- **A failed lookup of a thermostat's room sensors no longer removes them** (and their HomeKit rooms and automations) from HomeKit.
- **Only one refresh runs at a time,** the refresh loops stop when Homebridge shuts down, and a camera that was removed no longer keeps being polled.
- **A secrets file that cannot be read leaves the plugin inactive with a message** instead of crashing Homebridge at start-up.
- **The siren, light, notification and motion detection switches no longer flip back for a moment** after you use them.
- **A live view that cannot be prepared fails at once with a log line** instead of spinning until HomeKit gives up.
- **A failed light, plug or lock command is always logged as an error,** whatever the log level; a Lock Bolt v2 that has not been read shows "unknown", not "secured".
- **A mesh light colour is sent once, with both hue and saturation,** even when HomeKit sends only one of them.
- **Smaller:** a picture download is limited to 5 MB, one camera's failure no longer stops the others getting their events, the process-wide error handlers are installed once, and a `deviceTypeOverrides` category named like an object property is ignored.
- **The Motion Sensor was not added to a camera that had no other switch configured.**
- **A Home Monitoring System (S1 Gateway) was never loaded with `hms.enabled` on.**
- **Rewriting an old flat config deleted** `irrigationZone`, the Ford and Olive keys and `appInfo`. They are kept now.
- **An empty device list from Wyze could remove every accessory.** It is now ignored until it has been empty three refreshes in a row.
- **A lock that had not been read reported "secured".** It reports unknown until it has been read.
- **A bulb that had not synced could be set to 1% brightness** and a bogus colour temperature. Placeholder values are skipped.
- **Logging in at start-up could happen twice,** which could fail a one-time 2FA code on the repeat. Requests now share one login.
- **A missing or broken ffmpeg no longer takes Homebridge down.** The live view fails with a reason in the log.
- **A live view is no longer cut off by Quick Live View.**
- **Requests to Wyze time out after 30 seconds,** so a stalled connection can no longer freeze login and every refresh that waits on it.
- **The Cam OG Telephoto 3x is recognised** (Wyze reports it as `GW_GC2`). Not tested on a real one.
- **Fewer libraries are installed:** `koffi` and `querystring` are no longer pulled in.

**Documentation**
- The README shows a minimum, a recommended and a maximum config, with a table of what each adds, and says when each advanced setting is worth changing.

**Fixed after review (for the merge into upstream `2.0.0`)**
- **The settings rewrite never deletes a setting.** Unknown keys, a camera row with no `mac`, and an exclude list kept while its switch was off are carried over (the list is parked in `_disabledExcludeMacs` / `_disabledExcludeTypes`). Every migration keeps a backup: the first is `config.json.pre-2.0.bak`, a later one gets a timestamp. A symlinked `config.json` stays a symlink and keeps its mode.
- **An old `wyze-api` gets the message that says what to install,** not a stack trace: the check runs before anything requires it.
- **The plugin no longer catches uncaught exceptions for the whole Homebridge process.** A real fatal error stops it, so that it restarts.
- **"Exclude by Device Type: Vacuum" works.** The vacuum's product type is its model code, so the entry matched nothing.
- **A poll with no `switch_state` is not Off** for plugs, lights and mesh lights. A mesh bulb's brightness sent as text no longer reads as 1%.
- **Cameras:** a camera that hangs or throws no longer stops the others (the picture queue gives up on a job after 90 s, the motion check after 60 s); nothing runs on a camera after it is stopped; night vision is not read from a camera that is offline, switched off or on a battery.
- **Vacuum:** a start or dock shows at once and is not flipped back by the next poll; a failed room list is asked for again after 5 minutes. **Sprinkler:** the countdown stops at shutdown; a zone that is not a whole number from 1 runs zone 1; zones are set on the settings screen (`irrigation.zones`).
- **Test page** started after shutdown leaves no link (#18); room sensors do not outlive their thermostat (#17).
- **Issue scripts:** secrets named `WYZE_PASSWORD=` and the like are found, `--password value` too, and a quoted password is removed whole; the title is scanned; headings are read in linear time; a maintainer's own labels are kept on an edit.

**Not changed, on purpose**
- The cloud picture is tried first for the Home app's snapshot (a choice made in 0a96e61).
- A camera test page link is only written while Homebridge is running.
- Comments on an issue are not scanned for credentials: that needs the workflows to run on `issue_comment`, a decision for the maintainers.

### v2.0.0-beta.3

Pairs with `wyze-api@2.0.0-beta.3` ([wyze-api changes](https://github.com/wyze-smart-home/wyze-api/blob/2.0.0/CHANGELOG.md)). Requires Node.js 22 or newer.

**Before you update**
- **Node.js 22 or newer is required** (`engines.node` is now `^22 || ^24 || ^26`; Node 18 and 20 are no longer supported). The upgraded `werift` (`^0.25.1`) needs it and fixes the known `ip`/`uuid` vulnerabilities. Homebridge 2.x already requires Node 22+; Homebridge 1.x users must be on Node 22 or newer.
- **New cameras can appear.** Cam Pan v4, Bulb Cam, Floodlight v2 and the Doorbell v2 are now recognized. If you own one, a new camera shows up in the Homebridge log with its own setup code and has to be paired in the Home app (cameras are separate HomeKit accessories). Nothing already paired changes. A `deviceTypeOverrides` entry you added for one of these is now redundant and is skipped.
- **Config upgrade keeps `securityRefreshInterval`** and the app-identity options when a flat config is converted.

**New devices**
- **Wyze Cam Doorbell v2 (`HL_DB2`)** as a HomeKit doorbell: a button press rings the Home app (read from Wyze's cloud event list every 5 seconds, one ring per press), plus snapshots and live video with audio (its stream is 640x480 at 15 fps, so it is advertised as 4:3 and the Home app no longer letterboxes it). It has no Privacy switch, because Wyze ignores power-off for this model. The doorbell-press event and the power and siren controls are not verified yet.
- **Wyze Cam Pan v4 (`HL_PAN4`)** and **Bulb Cam (`HL_BC`) light control**: power, siren, spotlight, notifications and state go through the right Wyze API for these models (ported from SecKatie/wyzeapy, via wyze-api). Not yet verified on real hardware.
- **Cameras on the newer devicemgmt API** (Floodlight Pro, Battery Cam Pro, OG, Pan v4) now report their light, siren, motion and power state, and Pan v4 and similar cameras with only the privacy switch configured read their power state from that API.
- **Floodlight v2 (`HL_CFL2`)** is recognized without a `deviceTypeOverrides` entry. Its light toggle ([#264](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/264)) is still unresolved.

**Camera switches and tiles**
- **A Floodlight switch appears by itself** on a camera with a Wyze floodlight accessory (a Cam v3 with the floodlight). No entry under `cameras` is needed. The `spotlight` and `floodlight` switches both follow the camera's light, including changes made in the Wyze app.
- **Switches are named for what they do**: Privacy, Spotlight, Floodlight, Siren, Notifications, Motion Detection and Garage Door, without the camera's name in front (the Home app adds the room). Switches you already have keep their names.
- **The thermostat has its humidity tile again**, as a separate Humidity Sensor, as in 0.5.x.

**Camera pictures and live view**
- **Pictures stay current.** Each camera's snapshot is refreshed every 30 seconds (the cameras take turns, evenly spaced, never at the same moment), and again as soon as Wyze's event list shows new motion. One shared request covers all the cameras every 10 seconds, or every 5 seconds when a doorbell is present, and the doorbell press check uses the same request. A motion picture goes ahead of the waiting refreshes and resets that camera's regular timer.
- **A picture is ready at startup.** A few seconds after Homebridge starts, each camera fetches one snapshot (one at a time, in the background), so the first time the Home app opens a tile it shows an image. Offline, switched-off and streaming cameras are skipped. A failure is logged and never stops startup.
- **Quick Live View** (`advanced.warmLiveView`, off by default). While the Home app is looking at a camera the plugin opens a connection ahead of time (about 45 seconds, renewed by each picture request), so a live view starts almost at once and pictures come from the open connection's latest keyframe. While it is open the Wyze app cannot watch that camera.
- **Faster live view start.** Preparing a stream fetches the camera's connection details straight away, and the stream start keeps the camera's first keyframe instead of asking for another. Each live stream logs a debug `timing:` line.
- **Battery cameras and many cameras.** Battery-powered cameras (Cam Outdoor, Cam Outdoor v2, Battery Cam Pro) are not refreshed on a timer by default and never get Quick Live View, since a connection wakes them. With more cameras than can be captured in time, each is refreshed less often (the log says how often) instead of the plugin capturing nonstop.
- **Fewer requests.** A picture capture no longer downloads the whole device list to find the camera's model, which removes about 6 `get_object_list` requests a minute with three cameras.
- **Live view and snapshots no longer fight over a camera.** A camera serves one WebRTC session at a time. Concurrent snapshot requests now share one capture, a snapshot shows the last picture while a live stream is running, and a stream waits for a capture already in flight.
- **Live streams close cleanly** when Homebridge shuts down or restarts, so a camera is not left holding the old viewer.
- Camera log lines carry the camera's name, and the camera refresh line says "camera power on/off" instead of "privacy on/off".

**Login and 2FA**
- **`totpSecret` option**: the authenticator-app secret, so the plugin generates a fresh 2FA code on every login (a typed `mfaCode` expires in 30 seconds). Optional; existing configs are unaffected.
- **2FA login restored** (authenticator apps only): `mfaCode` is back in the config schema and README. wyze-api had dropped it in Feb 2024. Not yet verified against a live 2FA account.
- Pasted 2FA values are cleaned and checked (spaces, newlines, dashes, quotes and `otpauth://` links are handled), and a malformed value gives a clear login error.
- **Fixed the stuck re-login loop**: a stale saved token no longer blocks logging in again (the "cannot find any devices" reports in #306 and #277). The refresh timer, which fired every ~2.9 minutes instead of every 48 hours, is fixed, and concurrent refreshes are combined.

**Fixes**
- **Wall switches and Palm Locks hold the state you just set.** A poll that arrived before Wyze had applied the change could flip the tile back and forth; they now wait 15 seconds like plugs and lights.
- **Device names are cleaned on every refresh**, not only when the accessory is created. Control characters and over-long names no longer reach the Home app or the log.
- **Accessories now persist after a camera is discovered on Homebridge 2.x** (#311). Cameras are external accessories, and saving their state made Homebridge fail to write the whole cache, so every device found afterwards was recreated on each restart. Thanks to the reporter for the diagnosis.
- **The log says which versions are loaded.** One line at startup shows the plugin and `wyze-api` versions, for example `[Wyze] homebridge-wyze-smart-home 2.0.0-beta.3, wyze-api 2.0.0-beta.3 (needs ^2.0.0-beta.3)`. The library can be newer than the one a release was built with, so this is the first thing to include in a report.
- **Fatal startup problems no longer crash or damage the bridge.** A missing `username`, or an installed wyze-api older than the declared minimum, logs one `[FATAL]` error and leaves the platform idle. Cached accessories are left alone, so nothing is removed from HomeKit.
- **The settings screen no longer shows "Config validation failed".** Password, API Key and the 2FA secret are masked, and whitespace pasted around the Key ID or API Key is trimmed. The picture refresh field has no default in the screen, so battery cameras stay off the timer unless you set it.
- A devicemgmt failure marks every camera service inactive, not only the privacy switch.
- Quieter default log: per-request lines from wyze-api are at `debug`.

**Reporting problems and new devices**
- **Issue forms** for bugs, feature requests, questions and new devices. The new-device form asks for the model code and the device information from the debug log, and a script labels each issue (`new device`, `model:<code>`, the kind of device), skips devices that cannot work in HomeKit (scales, headphones, chime boxes), asks for redaction when a device name, IP address, Wi-Fi name or MAC is left in, and counts repeat requests for the same model.
- Library problems (wyze-api) are reported in this repository too.
- The README configuration section now lists required and optional fields with their defaults and example values.

**Under the hood**
- The minimum wyze-api version is declared once, in `package.json` (`^2.0.0-beta.3`). The plugin checks the installed wyze-api against it at startup and logs a clear error instead of failing later. The publish workflows check that a published wyze-api satisfies it, and the stable workflow counts only stable versions.
- Removed the `src/wyze-api` git submodule. `wyze-api` is only an npm dependency now; for local development, clone it next to this repository and run `npm run dev-link`.
- New tests: the wyze-api version check, a guard that every wyze-api method the plugin calls exists, the camera light and name logic, config migration, the thermostat humidity tile, wall-switch grace and the issue triage.

### v2.0.0-beta.2

Merges `main`'s unreleased 0.5.x hardening work (24 commits since the branches last synced at `412b891`) into the 2.0.0 line. Manual reconciliation across 18 conflicting files, not a mechanical merge — `main` and `2.0.0` had independently built overlapping features (most notably two separate Lock Bolt V2/Palm Lock implementations and two separate Thermostat fan/emheat/hold/kidlock implementations) that needed combining rather than picking one side.

- **Optimistic non-blocking setters + command grace periods** ported to `WyzePlug`, `WyzeLight`, `WyzeMeshLight`, `WyzeSwitch`, `WyzeHMS`, `WyzeLock`, and `WyzeLockBoltV2` — previously only locks had this on the 2.0.0 line. A Set now updates HomeKit immediately and fires the API call in the background, with a grace window (differentiated 15s lock / 90s unlock) so a poll landing before Wyze's API propagates the change doesn't revert the optimistic state.
- `WyzeLockBoltV2` gained `main`'s `ChargingState`/firmware-version reporting and fast IoT3 `iot-device::iot-state` offline detection, layered onto 2.0.0's persistence/`StatusFault` architecture.
- `WyzeThermostat` gained `main`'s fan mode / emergency heat / hold / keypad-lock / scenario switches, rewritten against 2.0.0's delegated `wyze-api` conversion helpers instead of `main`'s local `colorsys`-era ones.
- `ModelNames` lookup table and standardized log prefixes across all accessories.
- Log-noise reduction and an accessory-routing fix (2.0.0's dispatch logic was already immune to the specific bug `main` fixed, so no functional change needed there — just confirmed).
- Several null-guard / bug fixes from `main`'s code-review passes.
- Bumped to `v2.0.0-beta.2`.

### v2.0.0-beta.1

First 2.0 beta. Available on npm via `npm install homebridge-wyze-smart-home@beta` (or homebridge-config-ui-x → "Install Beta Version"). Stable users on the default `latest` tag are unaffected. Pairs with `wyze-api@2.0.0-beta.1`.

This is a large release — 73 commits since the last stable. Expect breaking changes (auto-migrated where possible) and lots of new behavior.

#### 🎥 Live HomeKit camera streaming

Cameras now appear as proper camera tiles with live video + audio, snapshots, and HomeKit's standard streaming UI — not just on/off switches.

- **Full HAP `CameraController` + SRTP**, Opus audio at 16/24 kHz.
- **Snapshot caching** — cloud thumbnail tried first, falls back to live WebRTC frame capture via bundled ffmpeg. 10s per-MAC cache so the Home app's frequent thumbnail requests don't hammer Wyze.
- **No system ffmpeg required** — `ffmpeg-static` ships the bundled binary.
- **External accessory publish** — cameras don't count against the ~150 bridge cap; each pairs independently with its own setup code. Switching from bridged to external is automatic on first 2.0 launch ("Migrating … from bridged to external — re-pair in Home app" log line per camera).
- **Resilient connection** — exponential-backoff reconnection on transient blips.
- **Compatible cameras**: V3, V4, V2, Pan v1/v2/v3/Pro, Outdoor / Outdoor 2, Doorbell / Pro / Pro 2, Floodlight / Floodlight Pro, Battery Cam Pro, OG / OG Telephoto 3x.
- **Per-camera capability switches** — garage door opener, spotlight, floodlight, siren, notifications, motion detection. All exposed as separate HomeKit accessories on the same camera.

#### 🆕 New accessory classes

- **`WyzeRoomSensor`** — Wyze Thermostat CO_TH1 room sensors. Discovered automatically via the Earth API when `thermostat.exposeRoomSensors: true`. One Temperature + Humidity tile per sensor.
- **`WyzeIrrigation`** — Wyze Sprinkler Controller (`BS_WK1`). One `Service.Valve` per zone with `ValveType.IRRIGATION` and `SetDuration`. Schedule via standard HomeKit automations.
- **`WyzeVacuum`** — Wyze Robot Vacuum (`JA_RO2`). `Service.Fan` (start/stop + suction speed) + `Service.Battery` (level + charging state). Optional per-room sweep switches (see below).

#### ✨ HomeKit visibility overhaul

The "no response" banner used to flicker on every accessory whenever Wyze had a brief hiccup. Replaced across the board:

- **`StatusActive` + `StatusFault` characteristics** on every accessory class. The Home app shows a small "inactive" or warning-triangle indicator instead of replacing the whole tile with a "no response" banner.
- **Last-known state stays visible** when the Wyze API goes silent — much friendlier than "...".
- **Cameras and locks** specifically no longer push `noResponse`; they keep the last good state with a fault indicator.

#### 💾 Persist last-known state across reboots

Every stateful accessory (Lock, LockBoltV2, Camera, Vacuum, Thermostat, Switch, HMS, RoomSensor, ContactSensor, MotionSensor, LeakSensor, TemperatureHumidity, Light, MeshLight, Plug) now writes its current state to disk and restores on next homebridge boot. No more "loading..." or default values for the first 30 seconds after restart — your switches are at the right state from the moment HomeKit asks.

State is flushed to disk after every state change (`api.updatePlatformAccessories()`), so a power loss mid-cycle doesn't lose more than the most recent change.

#### 📋 Config 2.0 nested shape (auto-migrated)

**No manual config edits required.** On first launch the plugin detects a 1.x flat config in `homebridge/config.json`, atomically rewrites it to the 2.0 nested shape, and saves a backup at `config.json.pre-2.0.bak`.

```jsonc
{
  "auth":     { "username", "password", "keyId", "apiKey", "secretsFile?" },
  "polling":  { "refreshInterval", "lowBatteryPercentage" },
  "cameras":  [{ "mac", "name?", "garage", "spotlight", "floodlight", "siren", "notifications", "motionDetection" }],
  "thermostat": { "exposeRoomSensors", "mode": "auto|heat-only|cool-only" },
  "vacuum":   { "perRoomSwitches" },
  "hms":      { "enabled" },
  "excludes": { "macs": [], "types": [] },
  "logging":  { "level": "error|warn|info|debug", "disableRedaction" },
  "advanced": { "deviceTypeOverrides", "dangerouslyAllowCustomBaseUrls", "authBaseUrl", "apiBaseUrl" }
}
```

Sectioned UI replaces the single flat form gated on `showAdvancedOptions`. Cameras get a per-MAC table with capability checkboxes (was five parallel top-level MAC arrays).

#### 🎯 New per-accessory features

- **Per-camera Motion Detection switch** — toggles whether the camera looks for motion at all (distinct from Notifications). Lets users pause motion-driven HomeKit automation while keeping the camera powered on. (#231)
- **Per-room Robot Vacuum sweep switches** — opt-in via `vacuum.perRoomSwitches`. Adds one HomeKit Switch per room in the vacuum's current map. "Hey Siri, vacuum kitchen". (#274)
- **Thermostat heat-only / cool-only mode** — `thermostat.mode: "heat-only"` hides Cool + Auto in HomeKit; `"cool-only"` hides Heat + Auto. (#272)
- **Vacuum fault codes surfaced** — `fault_code: 514` ("Wheels stuck") etc. now show as `StatusFault.GENERAL_FAULT` (warning triangle) and log a warn line. Repeat-suppressed.
- **Vacuum suction speed** — exposed via `Service.Fan.RotationSpeed` (33/66/100 → STANDARD/STRONG/MAX).
- **`thermostat.exposeRoomSensors`** — opt-in CO_TH1 discovery via the Earth API; one extra call per thermostat per cycle.
- **`deviceTypeOverrides`** — route an unrecognized Wyze product code to an existing accessory class without waiting for a plugin release.

#### 🛡️ Security hardening

- **Log redaction**: bearer tokens, `access_token` / `refresh_token` / `password` / `apiKey` / GPS coordinates / street addresses / email addresses / MAC addresses are scrubbed from log output by default. Strips control chars and bounds line length.
- **Secrets file**: `auth.secretsFile` loads credentials from a mode-600 JSON file instead of `homebridge/config.json`. Refuses to load if file permissions are too open.
- **Base URL pinning**: refuses to use custom `authBaseUrl` / `apiBaseUrl` unless `dangerouslyAllowCustomBaseUrls: true`. Even then, only allowlisted Wyze hostnames are accepted.
- **Axios redirect guard**: any 3xx redirect to a non-Wyze host is refused. Prevents bearer-token leak via attacker-controlled redirect.
- **`logging.disableRedaction`** escape hatch — bypass scrubbing when capturing raw payloads for your own debugging. Off by default; never share resulting logs.

#### 🧹 Code cleanup

Every accessory class was refactored for consistency:
- Cleaner update flow (single `updateCharacteristics` per class), explicit per-PID mapping.
- Single update-line log per cycle (no more 5+ noisy lines per refresh).
- Error handling at the right boundary — async errors now surface to the caller instead of being silently swallowed.
- Dedupe of service-add boilerplate via `_getOrAddService` / `getBatteryService` helpers.
- API HomeKit conversion helpers used everywhere — bridge no longer reimplements converters from scratch (single source of truth in `wyze-api/src/shared/homekit.js`, kills the colorsys dep).

#### 🔧 Reliability fixes

- **HOOBS persist-dir `mkdir -p` fix** (#201, #236)
- **Refresh-token failure falls back to fresh login** (#258, #277)
- **Color-change crash loop fixed** (#251, #232)
- **Thermostat reboot-loop fixed** (#228)
- **Plugin-wide `unhandledRejection` + `uncaughtException` handlers** — a single bad accessory can no longer silently kill the homebridge child process.
- **Vacuum `lowBatteryPercentage`** — was hardcoded at `<20`; now honors the configured threshold.
- **Camera `device_params` guards** — `power_switch` and `privacySwitch` access no longer throws when `device_params` is missing.
- **Lock data guards** — protect against missing fields during initial connection.
- **HMS hub lookup hardened** — finds the first plan with a non-empty deviceList instead of indexing `[0]` blindly. Surfaces a clear error if no HMS subscription is active.
- **MeshLight subsection color** + **Light Strip Pro per-subsection colors** — closes long-standing color crash issues.

#### 🚀 Breaking changes

- **Cameras switch from bridged to external.** First 2.0 launch unregisters the bridged copy; re-pair each camera in the Home app to get the new external tile.
- **Config restructured** (auto-migrated; .bak saved).
- **`homebridge-config-ui-x` moved to `devDependencies`.** Was a runtime dep, which forced npm to compile `node-pty` during install — broke installs on Pi / arm64 / newer Node. End-user installs no longer touch node-pty. (#286, #281)
- **`engines.homebridge`** bumped to `^1.6.0 || ^2.0.0`. (#290)
- **`engines.node`** updated to `^18.20.4 || ^20.15.1 || ^22.0.0 || ^24`.
- **Logger format changed** to match Homebridge style (timestamp, cyan prefix, color-coded level tag). Legacy `apiLogEnabled` → maps to `debug`. New canonical control is `logging.level`.
- **Removed unused dependencies**: `aws-sdk`, `base64-js`, `colorsys`, `crypto-js`, `inherits`, `md5`, `moment`, `urllib`, `uuid` (the standalone one). Cleared two critical CVEs.
- **Comment-toggle requires removed.** `WyzeSmartHome.js` and `enums.js` no longer have "uncomment for release" gymnastics. Single canonical `require('wyze-api')` everywhere; dev mode uses `npm run dev-link` once after cloning.

#### 📦 Device support added / verified

Cameras (full live streaming + per-camera capability switches):
- Wyze Cam V4 (`HL_CAM4`) (#256)
- Wyze Battery Cam Pro (`AN_RSCW`) (#260)
- Wyze Cam Pan v3 (`HL_PAN3`) (#275)
- Wyze Cam Floodlight Pro (`LD_CFP`) (#276, #233)
- Wyze Cam OG (`GW_GC1`) + OG Telephoto 3x (`GW_GC`) (#278, #273)
- Plus the existing V3, V2, Pan v1/v2/Pro, Outdoor / Outdoor 2, Doorbell / Doorbell Pro / Doorbell Pro 2, Floodlight v1

Other:
- Palm Lock (`DX_PVLOC`) routed to the Lock Bolt V2 accessory class (#285)
- Robot Vacuum (`JA_RO2`) (#274)
- Sprinkler Controller (`BS_WK1`) (#282)
- Wyze Thermostat CO_TH1 Room Sensors

#### 🔍 Internal

- 178/178 wyze-api tests pass.
- Production npm audit: 13 → 4 issues. Both criticals cleared. Remaining 4 are the `werift` WebRTC chain.
- Two GitHub Actions workflows: `npm-publish-stable.yml` and `npm-publish-beta.yml`. Beta workflow auto-pins the `wyze-api` dep to the submodule version and verifies alignment.

### v0.5.61
Fixes for regressions and gaps found in code review of the 0.5.59/0.5.60 optimistic-update work:
- Fix WyzeLockBoltV2 lock/unlock commands treating a resolved-but-logically-failed IoT3 response (`result.code !== "1"`) as success — this check was dropped when the command path became fire-and-forget; it's now restored and clears the grace period on failure so HomeKit doesn't keep showing a command that never applied
- Fix `refreshLockDevices` reusing `securityRefreshInterval` as both the fast-poll's own cadence and the "skip right after a full refresh" threshold — any config where `refreshInterval` <= `securityRefreshInterval` silently disabled lock fast-polling almost entirely; the skip window is now a fixed 10s constant, decoupled from user-configured intervals
- Add the same optimistic-update grace period used by locks to WyzeHMS (security panel) and to the on/off setter in WyzePlug/WyzeLight/WyzeMeshLight — without it, a poll landing mid-command could revert the optimistic state back to a stale/transitional value, reproducing the exact flicker bug the grace period was built to fix for locks
- Add a shared `armCommandGrace`/`clearCommandGrace`/`inCommandGrace` helper on the `WyzeAccessory` base class instead of copy-pasting the grace-period pattern into each accessory
- On command failure (reject or logical failure), clear the grace period immediately across WyzeLock, WyzeLockBoltV2, WyzeHMS, WyzePlug, WyzeLight, and WyzeMeshLight so the next poll can correct the optimistic state right away instead of waiting out the full 15s/90s window
- Fix WyzePlug/WyzeLight/WyzeMeshLight command errors being swallowed with `.catch(() => {})` and zero logging — errors are now logged when `pluginLoggingEnabled` is set, consistent with every other accessory
- Known limitation (not changed): the grace period can still mask a genuine physical/keypad lock change or a third-party app change that happens to match the pre-command state, for the duration of the window — this is an inherent trade-off of optimistic updates and isn't fixable without the Wyze API surfacing a freshness/version signal
- Reviewed but not changed: WyzeSwitch's `handleOnSetWallSwitch` has no grace period, so a failed command already self-corrects on the next full refresh (unlike the accessories above); the only gap is the removed `throw`, which is intentional per v0.5.59 (avoids putting the tile in a HAP error state)
- Reviewed but not changed: `runLockFastPollLoop`'s pre-existing `securityRefreshInterval || DEFAULT_SECURITY_REFRESH_INTERVAL` treats an explicit `0` as unset; this predates this diff and is left as-is

### v0.5.60
- Differentiate command grace period by direction: locking still uses a 15s grace window, but unlocking now uses 90s to match how long the Wyze API actually takes to propagate an unlock, preventing the fast poll from reverting the optimistic "unlocked" tile back to "locked" for WyzeLock and WyzeLockBoltV2
- Fix WyzeLock/WyzeLockBoltV2 `setLockTargetState` not updating `LockTargetState` alongside `LockCurrentState` on optimistic command updates
- Gate new lock timing/command-ack debug logs behind `pluginLoggingEnabled`, consistent with the rest of the plugin

### v0.5.59
- Eliminate "waiting" tile state on lock/unlock commands: `setLockTargetState` now updates HomeKit optimistically and fires the API call in the background for both WyzeLockBoltV2 (Palm Lock, Lock Bolt V2) and WyzeLock (YD.LO1)
- Add 15s command grace period on both lock types: fast poll skips updating lock state from the API during the grace window, preventing stale reads from reverting the optimistic HomeKit state before the Wyze API propagates
- Skip fast poll when a full refresh ran within the last 10s — prevents redundant back-to-back API polls and double full refreshes after a fast-poll-detected change
- Fix WyzeLock `updateCharacteristics` not pushing `LockTargetState` on physical lock/unlock — previously only `LockCurrentState` was updated, leaving HomeKit stuck in "waiting" after panel or physical state changes
- Fix WyzeHMS security panel "waiting": `handleSecuritySystemTargetStateSet` now updates `SecuritySystemCurrentState` optimistically and fires `setHMSState` in the background
- Optimistic on/off updates for WyzePlug, WyzeLight, WyzeMeshLight, and WyzeSwitch: setters update local state immediately and fire API calls in the background, eliminating HAP blocking
- Add change detection to WyzePlug, WyzeLight, and WyzeMeshLight `updateCharacteristics`: on/off state is only pushed to HomeKit when it differs from local state, preventing 60s refresh from flickering tiles whose state was just set
- WyzeSwitch: remove `throw` from `handleOnSetWallSwitch` error path — re-throwing caused HAP to put the tile in an error state; errors are now logged only
- Add dev-only startup log line showing plugin version when running from a local git clone

### v0.5.58
- Fix original Wyze Lock (YD.LO1) failing with `PARAM_SIGN_INVALID` / `PARAM_TIMESTAMP_INVALID` — bumps `wyze-api` to `1.1.14`, which corrects Ford API payload signing: signature is now computed after `access_token`, `key`, and `timestamp` are injected, and `getLockInfo` now sends signed parameters on the GET request. Lock Bolt V2, Lock Bolt Pro, and Palm Lock (IoT3 path) are unaffected.
- Closes #300

### v0.5.57
- Add `ModelNames` lookup table for cleaner device identification across all accessories
- Standardize log prefixes across all accessories for consistent log formatting
- Update README device list and add CONTRIBUTORS.md

### v0.5.56
- Remove `homebridge-config-ui-x` from plugin dependencies — it was never imported and caused install failures on Node.js 22/24 due to `node-pty` native bindings. Closes #286
- Reduce log noise: apply change-detection to all accessories so HomeKit characteristics are only updated when values actually change, eliminating redundant `[Wyze]` log lines on every poll
- Fix accessory routing regression — accessories were dispatching to the wrong handler after the 0.5.55 refactor
- Normalize all `noResponse` log messages to a consistent format across all accessories
- Fix four bugs identified in code review (null guards, incorrect characteristic references)
- Homebridge 1.x and 2.x compatibility verified

### v0.5.55
- Fix continuous Homebridge restart loop introduced in 0.5.54 — closes #295
- Add null guards for API responses across WyzeCamera, WyzeLight, WyzeMeshLight, WyzeLock, WyzeHMS, and WyzeThermostat to prevent `TypeError` crashes on transient Wyze API errors
- Wrap all `updateCharacteristics()` calls with `Promise.resolve().catch()` to prevent unhandled rejections from terminating the Homebridge process on Node.js 15+
- Add `default` branch to HMS state conversion to prevent undefined return

### v0.5.54
- Add Node.js 22 and 24 to supported engines — closes #281
- Pin `eslint` to v8 to satisfy `eslint-config-standard@17` peer dependency
- Bump `@typescript-eslint` to v8 for ESLint 9 compatibility

### v0.5.53
- First npm-published release via automated workflow
- Add Wyze Lock Bolt v2 (`DX_LB2`) support via IoT3 API — closes #285
- Add Palm Lock (`DX_PVLOC`) support via IoT3 API
- Add security fast-poll loop (10s) for locks — lock state changes reflect in HomeKit within 10 seconds
- Add `ChargingState` characteristic and firmware revision reporting to Lock Bolt V2
- Add live connectivity detection via `iot-state` in Lock Bolt V2
- Add humidity sensor, fan mode switch, emergency heat switch, hold mode switch, and keypad lock switch to thermostat
- Fix thermostat sub-services resolving to the same cached service on restart
- Fix WyzeHMS crash on offline
- Update `wyze-api` to 1.1.12

### v0.5.48
- Add security fast-poll loop (10s) for locks — lock state changes now reflect in HomeKit within 10 seconds instead of 60
- Add `lastDevice` caching to `WyzeAccessory` base class to support fast-poll without a full device list refresh
- Fix `WyzeLock` first-poll spurious full refresh by initializing state vars to `null`
- Refactor `WyzeLockBoltV2` to delegate IoT3 calls to `wyze-api` client (removes inline axios/crypto code)
- Add `ChargingState` characteristic to `WyzeLockBoltV2` battery service (`battery::power-source` confirmed as integer: 1=battery, 2=USB)
- Add firmware revision reporting to `WyzeLockBoltV2` via `device-info::firmware-ver`
- Add live connectivity detection via `iot-device::iot-state` in `WyzeLockBoltV2` (faster offline detection than `conn_state`)
- Add humidity sensor service to thermostat (surfaces `humidity` prop as `HumiditySensor`)
- Add fan mode switch to thermostat (on = continuous fan, off = auto)
- Add emergency heat switch to thermostat
- Add hold mode switch to thermostat
- Add keypad lock switch to thermostat
- Add read-only current scenario indicator to thermostat (reflects active schedule, snaps back if toggled)
- Fix thermostat Switch services to use `getServiceById` — prevents all sub-services resolving to the same cached service on restart
- Fix WyzeHMS crash on offline — `this.getCharacteristic` corrected to `this.securityService.getCharacteristic`
- Update wyze-api to 1.1.12 — includes bug fixes, lazy-load camera streaming, and removed moment dependency; if upgrading manually, run `npm install` or reinstall via the Homebridge UI to ensure the package is updated
- Remove unused dependencies: `moment`, `inherits`, `md5`, `uuid`; revert `homebridge-config-ui-x` to `^4.56.4`

### v0.5.47
- Add Wyze Lock Bolt v2 (DX_LB2) support via IoT3 API
- Add Palm Lock (DX_PVLOC) support via IoT3 API
- Add WyzeCamV4 support
- Update axios to 1.7.4 for security improvements
- Fix color crashloop issue in camera v4

### v0.5.46
- Update thermostat structure to new format
- Update thermostat to have min/max thresholds closer to Wyze Thermostat thresholds -  https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/203
- Update thermostat to avoid constant reboot -  https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/228

### v0.5.45
- Increase Wyze-api Verison 1.0.7
- Update Logging

### v0.5.44
- Increase Wyze-api Version 1.0.5

### v0.5.43
- Increase Wyze-api Version 1.0.6

### v0.5.42
### v0.5.41
- Increase version of wyze-api 1.0.3

### v0.5.40
- Correct Outdoor Cam 2 model number

### v0.5.39
- Support for WyzeCamOutdoor2

### v0.5.38
- Resolve issues with API changes from Wyze (2024-02-01) by @hgoscenski in #3
- Format Code

### v0.5.37-alpha.7
- Remove Delay from MeshLight
- Format Code

### v0.5.37-alpha.6
- Correct Mesh Brightness
- Correct camera offline

### v0.5.37-alpha.5
- Code Clean up
- Add Switch to turn on/off Notifications
- Correct Wall Switch Status
- Adjust Logging

### v0.5.37-alpha.4
- Add HL_A19C2
- Code clean up

### v0.5.37-alpha.3
- Fix issue with Light

### v0.5.37-alpha.2
- Add check box for HMS Subscription
- Removed MFA Support
- Correct Door State for Garage Door
- Code clean up

### v0.5.37-alpha.1
- Support for Siren
- Support for Garage Door
- Support for Spotlight
- Support for Floodlight

### v0.5.36
- Add HL_Cam3p to Approved List
- Require API Key and KeyID
- Add Info Logging

### v0.5.35
- Add loging to sub models

### v0.5.34
- Allow all sub models.

### v0.5.33
- Updated Thermostat behavior for single mode usage (heat/cool) (Thanks https://github.com/carTloyal123) - https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/111

### v0.5.32
- Improve logging - https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/117

### v0.5.31
- Improve Camera support - https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/92

### v0.5.30
- HMS Code Clean up
- Update ReadME
- Update WyzeLeakSensor

### v0.5.29
- Support for API Key and Key ID
- Support for WYZECP1_JEF

### v0.5.28
- Correction for No-Response

### v0.5.26
- Release of Beta

### v0.5.25-beta.5
- Support for Thermostat
- Support for Wall Switch
- Support for HMS

### v0.5.25-dev.0
- Support for Thermostat
- Support for Wall Switch
- Support for HMS
### v0.5.25-beta.3
- Wall Switch Status update
- HMS
- Lock support is broken
### v0.5.25-beta.2
- Wall Switch was not status being followed
- Unable to turn Wall Switch On or Off.
- LOCK support is broken for this release
### v0.5.25-beta.1
- Wall Switch Support
- Lock changes - Reduce calls to wyze platform 
- Major Changes to SDK
- Initial support for Thermostat in SDK
- Initial support for HMS in SDK.

### v0.5.24
- Release

### v0.5.24-beta.1
- Filter Devices by Mac Address (Thanks https://github.com/kliu99)
- Filter Devices by Device Type
- Refresh refreshToken every 48 Hours
- Add Logging

### v0.5.24-beta.0
- Feature Support for ignoring devices
- Upate default refresh interval to 30 secounds
- Update grammer error

### v0.5.23
- Bug OutDoor Camera was not working with on/off
- Bug Wyze Doorbell does not support on/off

### v0.5.22
- Update NPM Version

### v0.5.21
- Battery Support for Locks
- Door Sensor from lock now being reported
- Update NPM Version
- Change Log Update

### v0.5.20
- Broke Offline Support

### v0.5.19
- Issue with Locks after adding Camera Support

### v0.5.18
- Initial Support for Camera on/off switch
- Code Clean up

### v0.5.17
- Initial Support for noResponse when device is offline. 
    ContactSensor v2
    LeakSensor v2
    Light Bulb
    Mesh Light Bulb
    Motion Sensor
    Plug
- Initial Support for Battery Level on Leak Sensor

### v0.5.15
- Bug Sensor can send a value greater then 100 for Battery Level
- v0.5.14 Initial Support for Battery level on Temperature Sensor
- v0.5.14 Initial Support for Battery level on v2 Contact Sensor
- v0.5.14 Initial Support for Battery level on v2 Motion Sensor
- v0.5.13 Fix issue with Temperature Sensor
- v0.5.12 Fix issue with Leak Sensor
- v0.5.11 Fix issue with Motion Sensor
- v0.5.10 Initial support for Wyze Temperature Sensor
- v0.5.10 Initial support for Wyze Leak Sensor
- v0.5.9 Initial support for Wyze Light Strips
- v0.5.9 Initial support for Wyze V2 Contact & Motion sensors
- v0.5.8 Fixed Bulbs not properly changing values when in a Scene with other Bulbs
- v0.5.8 Improved & streamlined logging (moved all status changes to Debug logs)
- v0.5.7 Initial support for the Wyze Lock
- v0.5.6 Initial support for new Wyze Color Bulbs
- v0.5.3 Improve logfile output for Bulb and Outdoor Plug
- v0.5.2 Added support for Wyze Outdoor Plug
- v0.5.1 Improve debug logging for Contact and Motion sensors.
- v0.5.0 Added support to Contact and Motion sensors
- v0.5.0 Added support to two factor authentication (2FA) via Authenticator app
- v0.4.1 Fix an issue that prevented the auto re-login from working
- v0.4.0 Add experimental support for the Wyze Bulb accessory
- v0.4.0 Set the homepage property
- v0.4.0 Improve logging to help diagnose occasional login issues
- v0.3.0 Add config schema for Homebridge Config UI X
- v0.2.0 Fix an issue caused by the Wyze API lagging behind updates
- v0.2.0 Fix description
- v0.2.0 Fix project link
- v0.1.0 Initial commit
