# Getting started

**Short answer:** install the plugin, fill in four settings (your Wyze email and password, plus a Key ID and API key from Wyze's developer portal), restart Homebridge, and your devices appear in the Home app. Cameras need one extra step: each one is paired by hand with a setup code from the Homebridge log.

## What you need

- **Node.js 22, 24 or 26.** Homebridge 2.x already requires it. On Homebridge 1.x, update Node first.
- **Homebridge 1.8.5 or newer on the 1.x line, or Homebridge 2.x.** Homebridge 1.x supports Node 22 only from 1.8.5 (Node 24 from 1.11.1, and no 1.x release supports Node 26), so an older 1.x cannot run this plugin.
- **A Wyze account**, and an API key for it (below).

Release notes say the tests ran against Homebridge 2.1.0 and that Homebridge 1.x was not run by the maintainers.

## Install

The 2.0 beta:

```
npm install homebridge-wyze-smart-home@beta
```

A plain `npm install homebridge-wyze-smart-home` still gives the stable 0.5.x line, so nobody is moved to 2.0 by accident. The plugin installs the matching `wyze-api` library by itself and checks its version at startup.

Coming from an older version? Read [Upgrading to 2.0](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Upgrading-to-2.0) first.

## Get a Key ID and API key

1. Sign in to the [Wyze developer portal](https://developer-api-console.wyze.com/) with the same account you use in the Wyze app.
2. Choose **Create an API key**. Wyze emails you to say a key was created.
3. Use **view** to see the full key.

## The minimum config

The easiest way is the plugin's settings screen in Homebridge. You can also edit the `platforms` section of `config.json`:

```json
{
  "platforms": [
    {
      "platform": "WyzeSmartHome",
      "name": "Wyze",
      "auth": {
        "username": "YOUR_EMAIL",
        "password": "YOUR_PASSWORD",
        "keyId": "YOUR_KEY_ID",
        "apiKey": "YOUR_API_KEY"
      }
    }
  ]
}
```

The API key is all most accounts need, including accounts with an authenticator app for 2-factor authentication. If Wyze does ask for a code, add the current 6-digit code as `"mfaCode"` inside `auth`. `totpSecret` is deprecated and no longer used.

## Restart and look at the log

- Your devices are found and added to Homebridge automatically.
- **Cameras are separate HomeKit accessories.** The Homebridge log prints a setup code for each ("Please add [Camera name] manually in the Home app"). Add each camera in the Home app with that code.
- If the `wyze-api` version is wrong, or no Wyze `username` is set, the log shows one `[FATAL]` line and the plugin stays idle. It does not remove your already-paired accessories.

## When something does not work

- **A device is missing:** [My device is not showing up](https://github.com/wyze-smart-home/wyze-api/wiki/Device-Not-Showing-Up).
- **Login errors, or anything in the log you do not understand:** [Troubleshooting](https://github.com/wyze-smart-home/wyze-api/wiki/Troubleshooting).
- **Want to tune a camera?** [Cameras: sensors, night vision and the test page](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Cameras-Sensors-and-Night-Vision).
- **The full settings list:** the [README's Configuration section](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#configuration), and the [Configuration reference](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Configuration-Reference) here for what is new in 2.0.
