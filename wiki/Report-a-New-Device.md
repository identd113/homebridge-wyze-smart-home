# Report a new device

**Short answer:** turn on the camera test page, let it read your device, and press one button to open a GitHub form with the details already filled in. Nothing is sent until you press submit. It takes about five minutes, and it is usually enough for us to add the device.

This page is for a Wyze device the plugin does not support yet, or one it supports but that is not behaving. If your device is simply missing from the Home app, try the [quick checks](https://github.com/wyze-smart-home/wyze-api/wiki/Device-Not-Showing-Up) first.

## Before you start

- You are on plugin **2.0** (the test page is new in 2.0; see [Getting started](Getting-Started) for the beta install).
- The device shows up in the **Wyze app** with the same login the plugin uses. The plugin only sees what that account sees.
- You can open a web page from a computer on the **same home network** as Homebridge.

## Step by step

### 1. Turn the test page on

In Homebridge, open the plugin's settings, go to **Advanced**, and set **Camera Test Page Port** (`advanced.webServerPort`) to a number from 1024 up, for example `8585`. Save, then **restart Homebridge**.

It is off by default (`0`). A port below 1024 is refused.

### 2. Open it

Either press **Open camera test page** on the plugin's settings screen, or find the link in the Homebridge log that ends in `?token=…` and open it from a computer on your home network.

The token changes every time Homebridge restarts, and anyone with the link can use the page, so do not post it anywhere. If a link stops working after a restart, use the new one from the log.

### 3. Find your device

- **A camera or doorbell** has its own card under the **Cameras** tab.
- **Anything else the plugin does not support yet** (a lock, a thermostat, a sensor, an appliance) is under the **Other devices** tab, listed with its model code.

If there is no **Other devices** tab, the plugin supports everything on your account, or it could not read the device list. See "If something does not work" below.

### 4. Read the device

- **For a camera:** press **Test** on its card. The page shows each step and what the camera answered. **What may it support?** reads more about it, read only.
- **For another device:** press **Test and collect report**. If you want a fresh read, **Scan again** asks Wyze again; a scan is otherwise kept for ten minutes.

These only **read**. They do not change anything on the device. The page names what it is asking for as it goes.

### 5. Open the report

- For another device, press **Report this device on GitHub**.
- For a camera, use the **Report this camera on GitHub** link on its card.

A GitHub issue form opens in a new tab with the model, the plugin and `wyze-api` versions, and what the test found already filled in.

### 6. Read it, add a sentence, submit

Read what is in the form before you send it. Add what you know: what the device is called in the Wyze app, what it does, and what you would like it to do in Home. Then press **Submit new issue**. **Nothing is sent until you do.**

## What we get, and what we do not

- **We get:** the device model, firmware, which parts of Wyze's services answered, and the shape of the answers.
- **Removed before it reaches the form:** your MAC address, the device's name, IP address, Wi-Fi name, serial and ids.
- **Never included:** your Wyze password, your API key or your tokens.

It is still worth a look before you submit, especially if you add logs by hand.

## What happens next

Your report is labelled automatically (the device kind and where you came from), and a maintainer reads it. We compare it with what is already supported and with other reports of the same model. If more information would help, we ask in the issue. We cannot promise a date, but a good report is the thing that gets a device added.

If you can, tell us whether the device works in the Wyze app, and whether you are willing to test a build. That helps a lot.

## If something does not work

- **The page will not open.** Check the port, that you restarted Homebridge, and that you are on the same network. Use the newest link from the log.
- **There is no Other devices tab, or your device is not listed.** Restart Homebridge, then read the log for the device's name and model code; devices the plugin does not know are listed there too. Check the device is in the Wyze app with the same login.
- **The form opens empty or half filled.** Open the [new device form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki) directly and type the model and what you see.
- **You cannot run the page at all.** Use the [form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki) by hand, or ask in the [Homebridge Discord](https://discord.gg/Mjkpq2x9).

## Going deeper

- **The same scan from the command line**, with extra options to ask a camera directly: the [device report](https://github.com/wyze-smart-home/wyze-api/wiki/Camera-Local-and-Test-Page#the-device-report) in the `wyze-api` wiki. It needs a checkout of the `wyze-api` repository, so most people should use the test page.
- **What the page can do besides reporting** (night vision, the camera cards): [Cameras: sensors, night vision and the test page](Cameras-Sensors-and-Night-Vision).
- **Other problems:** [Report a problem](https://github.com/wyze-smart-home/wyze-api/wiki/Report-a-Problem) and [Troubleshooting](https://github.com/wyze-smart-home/wyze-api/wiki/Troubleshooting).
