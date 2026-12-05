# Configuration reference

**Short answer:** most people only need the four required fields and never touch the rest. The easiest way to change anything is the plugin's settings screen in Homebridge. This page lists what is **new in 2.0**. Every other setting, with its default and when to change it, is in the README.

## Where the full reference is

The README is the complete reference and is kept up to date with the code:

- [Configuration](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#configuration): the three example configs ([minimum](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#minimum-config), [recommended](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#recommended-config) and [maximum](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#maximum-config)) and a [table of what each one adds](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#what-each-config-adds).
- [Required fields](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#required-fields) and [optional fields](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#optional-fields).
- [Advanced settings and when to use them](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#advanced-settings-and-when-to-use-them): each `advanced` setting, why you would change it and what to expect.
- [Older configs](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#older-configs): the flat 0.5.x format is still accepted and converted on first start.

## New in 2.0

Per camera (in the `cameras` list, or on the camera's card on the settings page), and two under `advanced`.

| Setting | Default | What it does |
|---|---|---|
| `cameras[].motionSensor` | `auto` | `auto` adds a Motion Sensor when the camera's events show motion; `on` always adds it; `off` never. |
| `cameras[].soundSensor` | `auto` | The same for the Sound Sensor. |
| `cameras[].detections` | empty (automatic) | A list such as `["person", "pet"]` for exactly those AI sensors; `["none"]` for none. Face is added only by name. Names the plugin does not know are kept and ignored. |
| `cameras[].garage`, `spotlight`, `floodlight`, `siren`, `notifications`, `motionDetection` | `false` | Extra HomeKit accessories for the camera (as in beta.3); now also ticked on the camera's card. |
| `cameras[].nightVision` | `false` | Two switches, Night Vision and Night Vision Auto, set on the camera over the home network. |
| `advanced.sensorHoldSeconds` | empty (120; allowed 5 to 3600) | How long a sensor stays on after the event, counted from the event's own time on Wyze's clock. |
| `advanced.webServerPort` | `0` (off) | A port from 1024 to 65535 starts the camera test page inside Homebridge. 1 to 1023 is refused. |

For what these do in practice, and what each needs, see [Cameras: sensors, night vision and the test page](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Cameras-Sensors-and-Night-Vision).

## Things worth knowing

- **Your existing config keeps working.** Moving a camera's options to its card on the settings page (under the form, saved with the card's own button) did not change any config keys.
- **`totpSecret` is deprecated** and no longer used. If Wyze asks for a code, add the current 6-digit code as `mfaCode` inside `auth`.
- **Do not set `dangerouslyAllowCustomBaseUrls`, `authBaseUrl` or `apiBaseUrl`** unless you control the server they point to. Your login and token go wherever they point.
- **`deviceTypeOverrides` is for troubleshooting only.** If Wyze has a new product code the plugin does not know, please also [report the new model](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki).
