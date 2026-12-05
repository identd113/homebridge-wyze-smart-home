# homebridge-wyze-smart-home wiki

A [Homebridge](https://homebridge.io) plugin that brings Wyze devices into Apple's Home app. Wyze does not support HomeKit on its own, so this is how cameras, locks, plugs, lights, thermostats and sensors get there.

> **2.0 is in beta.** Install it with `npm install homebridge-wyze-smart-home@beta`. A plain install still gives the stable 0.5.x line. We want to release 2.0 soon and need help from users to get there: try it, and tell us what works and what does not.

## New here?

- **[Getting started](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Getting-Started)**: what you need, how to install it, and the four settings to fill in.
- **[Upgrading to 2.0](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Upgrading-to-2.0)**: read this before moving from 0.5.x or an earlier beta. A camera's Privacy switch now means the opposite.
- **[Cameras: sensors, night vision and the test page](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Cameras-Sensors-and-Night-Vision)**: what a camera gets in HomeKit and how to tune it.
- **[Configuration reference](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/wiki/Configuration-Reference)**: the new 2.0 settings and where the rest are documented.

## Something is wrong? Start here

Each page gives the short answer first and links to the detail.

- **[Report a new device](Report-a-New-Device)**: turn on the camera test page, read your device, and send us what we need, step by step.
- **[My device is not showing up](https://github.com/wyze-smart-home/wyze-api/wiki/Device-Not-Showing-Up)**: checks, then how to send us what we need to add it.
- **[Report a problem](https://github.com/wyze-smart-home/wyze-api/wiki/Report-a-Problem)**: the camera test page does most of the work.
- **[Troubleshooting](https://github.com/wyze-smart-home/wyze-api/wiki/Troubleshooting)**: common errors and fixes, including login errors 2001 and 2002.
- **[Camera test page and local camera settings](https://github.com/wyze-smart-home/wyze-api/wiki/Camera-Local-and-Test-Page)**: night vision, the camera test page and the device report.

These pages live in the wiki of [`wyze-api`](https://github.com/wyze-smart-home/wyze-api/wiki), the library the plugin uses, because most of the detail is about how it talks to Wyze.

## In the README

- [Supported devices](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#supported-devices) and [not yet supported](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#not-yet-supported)
- [Configuration](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#configuration): every setting and its default
- [Cameras and doorbells](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#cameras-and-doorbells)
- [Upgrading](https://github.com/wyze-smart-home/homebridge-wyze-smart-home#upgrading)

## Help us test

- Report what works, what partly works and what does not on your devices: the [Report a new device](Report-a-New-Device) page walks through it, or use the [device form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=new-device.yml&origin=wiki). It takes the details we need without your private information.
- Found a bug? Use the [bug form](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/issues/new?template=bug-report.yml&origin=wiki).
- Questions and ideas: [Discussions](https://github.com/wyze-smart-home/homebridge-wyze-smart-home/discussions) or the [Homebridge Discord](https://discord.gg/Mjkpq2x9).
