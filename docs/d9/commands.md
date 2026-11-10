---
id: commands
title: D9 dashcam commands and remote controls
sidebar_label: "Commands and manual operations"
description: What you can do with the D9 dashcam from the Traqcam Connect app over Wi-Fi, and which remote commands Traqcare sends over 4G, such as live video, playback, remote photo, intercom and firmware updates.
sidebar_position: 7
keywords: [D9 commands, dashcam remote commands, Traqcam Connect settings, dashcam remote photo, dashcam intercom, dashcam live video, JT808 8108 upgrade, Send GPRS Command]
---

# D9 dashcam commands and remote controls

You can control the D9 in two ways:

1. With the **Traqcam Connect** app, while your phone is on the D9's Wi-Fi.
2. From **Traqcare**, over 4G, once the D9 is online.

## 1. In the Traqcam Connect app

Connect your phone to the D9's Wi-Fi (the network name is the D9's IMEI / Device ID, the password is `12345678`). The app's main screen then has these sections:

| Section | What it's for |
|---------|---------------|
| Status Info | The D9's current state: firmware, GPS, 4G and storage |
| AI | ADAS and DMS overlays, the sensitivity of each warning, speed limits, and the vehicle measurements (Car Type, Camera Height, lens to bumper and wheels) |
| System | System information, restart, factory reset, format the memory card, and the firmware version (tap it once to turn on simulated speed for indoor tests) |
| Platform | The main and backup server address, port and protocol, used to [connect the D9 to Traqcare](./make-online.md) |
| Wlan | The D9's Wi-Fi name and password |
| Dial | 4G and APN settings |
| Real-time monitoring | Live view of the road, cabin and rear cameras |
| Video download | Copy recorded clips from the memory card |
| Log download | Copy the D9's logs for support |
| Export Configuration | Save all the D9's settings to send to support |

### Traqcare settings for the Platform section

| Field | Value |
|-------|-------|
| Main Server Address | `d4.traqcare.com` |
| Main Port Number | `5101` |
| Main Protocol Type | `2013` |

## 2. From Traqcare

Once the D9 is online, Traqcare can send it these commands:

| Command | What it does |
|---------|--------------|
| Query terminal properties | Reads the IP, port, firmware version and other settings |
| Set terminal parameters | Changes the terminal type, model and other settings |
| Remote photo capture | Takes a photo now and uploads it |
| Multimedia upload | Sends waiting photos and videos to the server |
| Multimedia retrieval | Fetches media from the D9 by number or time |
| Real-time video | Starts live video from any camera |
| Video playback | Plays back recorded video by camera and time |
| Audio and video download | Downloads recorded clips to Traqcare |
| Intercom | Two-way voice call with the driver |
| Monitor | Listen in without the driver hearing you |
| Route area settings | Sends geofence and route boundaries to the D9 |
| Text message distribution | Sends a spoken (TTS) or text message to the D9 |
| Remote upgrade (JT808 command 8108) | Starts a firmware update over the air, including by FTP |

### How to send a command

1. Log in at [track.traqcare.com](https://track.traqcare.com).
2. Open the vehicle from the **Map View** or the vehicle list.
3. Pick the command from the action menu, for example **Video Control**, **Send GPRS Command** or **Remote Photo**.
4. When the D9 answers, the reply shows in the command history.

### Alarms the D9 sends by itself

These events show up on the Traqcare **Alerts** page without you doing anything:

| Event | When it happens |
|-------|-----------------|
| Speeding warning | Speed is above the warning level but below the maximum |
| Speeding alarm | Speed is above the maximum |
| Fatigue driving | Driving without a break for longer than the set time |
| Daily driving total | Total driving time today is over the limit |
| Parking timeout | Parked for longer than the set time |
| Emergency alarm | Someone pressed the SOS button |
| ADAS and DMS alarms | Any AI event on the [AI features](./ai-features.md) page |

:::tip
Use **Manual alarm confirmation** to mark an alarm as seen from Traqcare. Dispatchers find this handy when reviewing driver behaviour.
:::

## SOS button

Pressing the wired SOS button sends an Emergency alarm to Traqcare. A short press is enough; you don't need to hold it.
