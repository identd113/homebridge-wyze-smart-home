# Cameras: sensors, night vision and the test page

**Short answer:** in 2.0 each camera can show Motion, Sound and (with a Wyze plan that has AI detection) Person, Vehicle, Pet and Package tiles in HomeKit, with no setup. You can also add Night Vision switches, and turn on a test page that shows what your cameras answer over your home network. This page says how each works, what it needs, and what has not been checked on real hardware yet.

## Basics that did not change

- **Cameras are paired by hand.** Each is a separate HomeKit accessory; add it with the setup code in the Homebridge log.
- **Live view, snapshots and audio come from Wyze over WebRTC.** A Wyze camera serves **one viewer at a time**, so opening the same camera in the Wyze app, or in a second Home app view, may interrupt the stream. Audio only arrives if the camera's microphone is switched on in the Wyze app.
- **Battery cameras** (Cam Outdoor, Cam Outdoor v2, Battery Cam Pro) are woken by every connection, so their picture is taken at startup and when motion is reported, not on a timer, and they never get Quick Live View.
- **The Privacy switch is on when the camera is off** (new in 2.0, see [Upgrading to 2.0](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Upgrading-to-2.0)). A camera that is switched off shows a black picture with a crossed-out red dot in the Home app.

More detail on doorbells, many cameras and plan limits is in the README's [Cameras and doorbells](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#cameras-and-doorbells) section.

## Motion, Sound and AI sensors

**What you get:** HomeKit tiles you can use in automations, such as turning on a light when a person is seen.

- **Motion Sensor and Sound Sensor** are added to a camera whose last week of events shows events of that kind.
- **Person, Vehicle, Pet and Package sensors** are added when the camera's events carry Wyze's AI labels, which needs a Wyze plan with AI detection. **Face** is added only if you ask for it by name.
- **They appear by themselves.** The plugin looks again every 30 minutes while a Motion or Sound sensor is missing, and every 6 hours otherwise.
- **They react to new events only.** A sensor reacts to an event that is 30 seconds old or less, and stays on for the hold time. A newer event extends it.

**Settings** (per camera, on its card on the settings page or in the `cameras` list):

| Setting | Default | What it does |
|---|---|---|
| `motionSensor` | `auto` | `auto` adds a Motion Sensor when the camera's events show motion; `on` always adds it; `off` never. |
| `soundSensor` | `auto` | The same for the Sound Sensor. |
| `detections` | empty (automatic) | A list such as `["person", "pet"]` for exactly those AI sensors, or `["none"]` for none. Face is added only by name. Names the plugin does not know are kept and ignored. |

**How long a tile stays on:** `advanced.sensorHoldSeconds`, 120 seconds unless you change it (5 to 3600), counted from the time of the event on Wyze's clock. Raise it for cameras without a Wyze plan, which report only about one event every 5 minutes, so the tile stays on between events. Lower it if you want a quick "motion stopped" signal.

**Delays to expect:** Wyze lists events late. In the maintainers' test a sound at one camera was seen by the plugin about 8 seconds after Wyze listed it.

## Wyze Cam Plus plans

Motion and doorbell events come from Wyze's cloud event list, and what that list holds depends on your plan.

- **No plan:** a camera records at most one motion event about every 5 minutes, and gets no person or vehicle tags. A doorbell without a plan may also miss a press that lands inside that cooldown. Live view and snapshots are not affected.
- **The plugin reads your account's plans once at startup** (and tries again after 10 minutes if that failed). Each camera's card on the settings page shows its plan, such as "Cam Plus: Annual Plan, until 2027-03-03", or "No Cam Plus plan".
- **The log warns** about a camera with no plan, a lapsed plan, or one that ends within 14 days.

## Night vision switches

**What you get:** two HomeKit switches per camera, **Night Vision** (always on) and **Night Vision Auto**. With both off, night vision is off. The Wyze cloud does not offer this setting, so the plugin asks the camera directly over your home network.

**Turn it on:** set `nightVision` for the camera (off by default), or tick it on the camera's card.

**What it needs**
- Homebridge must be **on the same network as the camera**.
- Only cameras that report the `dtls` flag, an IP address and keys in the Wyze device list work.
- A camera serves a few sessions, so reading or changing night vision can interrupt someone watching in the Wyze app.
- It needs `wyze-api` 2.0.0-beta.4. With an older copy the log says to update, once, and the switches switch themselves off.

**How it behaves:** the plugin reads the camera's night vision state once about 20 seconds after start, then every 30 minutes, and again after every change. A change that the camera does not confirm is shown as an error and the switches go back. Turning one switch off sets night vision to off only when the camera is in that switch's mode, so a scene that turns everything off cannot switch night vision off from the other mode.

## The camera test page (optional)

**What it is:** a page that runs inside Homebridge and tests each camera directly over your home network. It can also list the devices on your account that the plugin does not support yet, collect a read-only report for one of them, and open the add-a-device form on GitHub with the report filled in. It can also change a camera's night vision.

**Turn it on:**
1. In the plugin's settings, open **Advanced** and set **Camera Test Page Port** (`advanced.webServerPort`) to a port from 1024 to 65535. A port from 1 to 1023 is refused, and the default is off.
2. Restart Homebridge.
3. Find the link that ends in `?token=...` in the Homebridge log, or use the **Open camera test page** button on the settings page, and open it from a computer on your home network.

**Know before you turn it on:** the token changes at every restart. Anyone with the link can test your cameras and change night vision. The page is local network only and plain HTTP. It does not write your plugin config; changes go through the settings page and Homebridge's own screens.

More about the page, the device report and night vision over the local network is in the `wyze-api` wiki: [Camera test page and local camera settings](https://github.com/wyze-smart-home/wyze-api/wiki/Camera-Local-and-Test-Page).

## What has and has not been checked on hardware

From the 2.0.0-beta.4 release notes. The maintainers' test bridge has a Cam v2, two Cam v3 and a doorbell.

**Checked on real cameras**
- The Motion, Sound and AI label discovery, and the Cam Plus plan lines in the log.
- The Privacy switch: setting it powers the camera off or on at Wyze, and the owner confirmed the reversed direction in the Home app.
- The camera test page serving the cameras and the other-devices list. A report for an unsupported device returned its details with no MAC or IP address in it.
- Night vision over the local connection: read and set on a Doorbell v2 and a Cam v2 earlier in development, and reads on both Cam v3 cameras.

**Not yet verified on hardware**
- The HomeKit night vision switches end to end (the switches in the Home app, a scene, the 30 minute read).
- The camera test page in browsers other than the author's, and the settings page's Open button in every browser.
- The camera-off picture in the Home app after the last fix.
- Sensors firing from real motion after discovery was changed to repeat, and Face and other rare AI labels with real data.
- How a camera on a Wyze plan chains events during long motion.

If you try any of these, please tell us how it went with the [device form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki) (it takes works, partly works and does not work reports) or the [bug form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=bug-report.yml&origin=wiki).
