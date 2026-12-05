# Upgrading to 2.0

**Short answer:** your config keeps working, but **a camera's Privacy switch now does the opposite of before.** Check every scene, automation and Siri phrase that uses it. Everything else is new tiles appearing, a few settings moving, and a Node and Homebridge version floor.

This page covers 2.0.0-beta.4, the current beta. It lists everything since 2.0.0-beta.3, the last published beta.

## Before you upgrade (read these)

1. **Breaking: the Privacy switch is now on when the camera is off.** It used to be on when the camera was on, the opposite of its name. Turning Privacy **on** now powers the camera **off**, and turning it off powers it on. There is no setting to keep the old direction. Any scene, automation or Siri phrase that uses a camera's Privacy switch now does the opposite and must be changed.
2. **New HomeKit tiles appear by themselves.** A camera whose last week of events shows motion gets a Motion Sensor, one that shows sound gets a Sound Sensor, and one whose events carry Wyze's AI labels gets Person, Vehicle, Pet and Package sensors. You can turn any of them off per camera on the plugin's settings page. HomeKit may start notifying you for them. See [Cameras: sensors, night vision and the test page](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Cameras-Sensors-and-Night-Vision).
3. **The Cameras section is gone from the settings form.** A camera's options (its extra switches and its sensors) are on its card on the settings page, under the form, and are saved with the card's own button. The config keys are unchanged. The form's sections open and close instead of being tabs.
4. **It needs `wyze-api` 2.0.0-beta.4.** The plugin's dependency range makes npm install it. With an older copy, the bulk property read is skipped (one warning), the Cam Plus plan lines are left out, and the night vision switches and the camera test page switch themselves off with a message in the log.
5. **Homebridge 1.x must be 1.8.5 or newer.** The plugin needs Node 22 (24 or 26 also work), and Homebridge 1.x accepts Node 22 only from 1.8.5. On an older 1.x, update Homebridge first. The maintainers have not run it on a Homebridge 1.x; their tests ran against Homebridge 2.1.0.
6. **Newly recognised cameras need pairing once.** A camera that is newly recognised after an update (Cam Pan v4, Bulb Cam, Floodlight v2, Doorbell v2) shows up as a new HomeKit accessory, and you add it with the setup code in the Homebridge log. Nothing already paired changes.

## Where you are coming from

- **From 2.0.0-beta.3:** nothing in your config needs to change. The Privacy switch is reversed (above), and a camera's options are on its card on the settings page. Newly added sensors appear by themselves.
- **From 2.0.0-beta.2:** nothing in your config needs to change. Update Node.js to 22 or newer first. Newly recognised cameras need pairing.
- **From 0.5.x or 1.x:** your flat config is converted to the new format on first start, and a copy of your old file is kept next to it as `config.json.pre-2.0.bak`. Update Node.js to 22 or newer first. The plugin's log note says the copy holds your old password, so keep it private.
- **If the installed `wyze-api` is older than the plugin needs,** the log shows one `[FATAL]` line and the plugin stays inactive without removing your paired accessories.

## Going back

```
npm install homebridge-wyze-smart-home@2.0.0-beta.3
```

Your config keeps working, and the new per-camera settings are ignored by beta.3. Cameras then have the old Privacy direction again, so any scene you changed for the new direction needs changing back.

## After you upgrade

1. Restart Homebridge and read the log for `[FATAL]`, errors or warnings.
2. Try your Privacy scenes and automations once.
3. Look at the new sensor tiles in the Home app, and switch off any you do not want.
4. Tell us what you found: the [bug form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=bug-report.yml&origin=wiki) or the [device form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki).

For the full list of changes, see the [change log](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/blob/2.0.0/CHANGELOG.md).
