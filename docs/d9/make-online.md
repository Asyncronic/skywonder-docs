---
id: make-online
title: How to connect the D9 dashcam to Traqcare
sidebar_label: "Make it online on Traqcare"
description: Point the D9 AI dashcam at Traqcare with the Traqcam Connect app (d4.traqcare.com, port 5101), add it to your account, turn on the camera sensors and watch live video.
sidebar_position: 5
keywords: [D9 Traqcare, connect dashcam to Traqcare, D9 server settings, d4.traqcare.com 5101, JT808 dashcam setup, Traqcam Connect platform, dashcam live video]
---

# How to connect the D9 dashcam to Traqcare

When you finish this page, the D9 shows as online on Traqcare and you can watch its live video.

You need:

- a D9 that is installed and has power (see [Installation](./installation.md));
- a Traqcare account with enough coins to activate a device;
- the D9's Device ID, printed on the device and the box;
- the Traqcam Connect app on your phone.

## 1. Power the D9

Connect the power harness:

- red and yellow to the positive (+) of the power supply;
- black to the negative (−).

Wait for the D9 to start. Its lights come on.

## 2. Connect your phone to the D9's Wi-Fi

1. Press the **Wi-Fi button** on the side of the D9.
2. On your phone, turn on Wi-Fi and join the D9's network:
   - Network name: the D9's IMEI / Device ID (printed on the device and the box)
   - Password: `12345678`

## 3. Open Traqcam Connect

With the phone on the D9's Wi-Fi, open **Traqcam Connect**. It connects to the D9 by itself and shows the main screen, with these sections:

> Status Info · AI · System · **Platform** · Wlan · Dial · Real-time monitoring · Video download · Log download · Export Configuration

## 4. Enter the Traqcare server

Tap **Platform** and change these fields:

| Field | Value |
|-------|-------|
| Main Server Address | `d4.traqcare.com` |
| Main Port Number | `5101` |
| Main Protocol Type | `2013` |

Tap **Save**.

:::tip
You can also fill in a **Sub Server** as a backup, and Traqcare accepts a D9 that reports to two platforms. If you don't need one, leave it as it is.
:::

## 5. Add the D9 to Traqcare

1. Log in at [track.traqcare.com](https://track.traqcare.com).
2. Go to **Settings → Devices**.
3. Click **Add Device**.

Fill in the **Device Details** tab:

| Field | Value |
|-------|-------|
| Client | The account that owns the D9 |
| IMEI / Unique ID | The D9's Device ID. It must match the one in Traqcam Connect. |
| Protocol / Port | JT808 (5101) |
| Model Name | `D9` |
| Device Type | Wired |
| Device Timezone | The vehicle's time zone |
| Object Name | A name for the vehicle, anything you like |
| Object Type | `Car`, or the matching type |
| Subscription Term | A plan. Coins are taken to activate the D9. |

## 6. Turn on the camera sensors

In the same Add Device window, open the **Device Sensors** tab and switch on:

- **IGNITION**, parameter `acc`, reading type `Direct`
- **POWER**, parameter `power`, reading type `Direct`
- **CAMERA**
- **VIDEO CAMERA**

Leave the other sensors off unless the vehicle has that hardware.

## 7. Fill in the camera settings

Switching on **VIDEO CAMERA** adds a **Camera Settings** tab. Fill it in:

| Field | Value |
|-------|-------|
| Number of Channels | `4` (the D9 has up to 4 channels, counting the optional third AHD camera) |
| Device ID | The same Device ID you used in step 5 |
| Video Platform | `Traqcare` |

Click **Submit** to finish.

:::info Which Video Platform to choose
- **Traqcare**: watch the video inside Traqcare. This is the simplest choice.
- **Traqcare Embedded**: watch on another platform using Traqcare's server credentials.
- **Other Platform**: watch on a third-party platform with your own credentials. You'll need its Account, Password, Video IP and Video Port.
:::

## 8. Check that the D9 is online

1. Open the **Map View** in Traqcare.
2. Find the new vehicle in the list. Once the D9 reports in, its icon changes from grey to a colour.
3. Click the **camera icon** next to the vehicle to open live video.

Once it's online you can:

- watch live video from the Map View;
- play back recorded video from **Video Playback**;
- receive ADAS and DMS alarms on the **Alerts** page;
- send commands to the D9 (see [Commands](./commands.md)).

## Common questions

### Why is my D9 not showing online on Traqcare?

Check these:

- The 4G light on the D9 should be steady yellow.
- The GPS light should be steady green. Blinking is normal indoors.
- The SIM card needs an active data plan and no PIN code.
- The Device ID in Traqcare must match the one in Traqcam Connect exactly.
- The Platform settings must be saved in Traqcam Connect. Open **Platform** again to check.

[Troubleshooting](./troubleshooting.md) has the full checklist.

### Which server and port does the D9 use for Traqcare?

Main Server Address `d4.traqcare.com`, Main Port Number `5101`, Main Protocol Type `2013`. In Traqcare, choose the protocol JT808 (5101).

### What is the D9's Wi-Fi password?

`12345678`. The network name is the D9's IMEI / Device ID. Press the Wi-Fi button on the side of the D9 to turn the Wi-Fi on.

### How many channels should I enter for the D9?

`4`. That covers the two built-in cameras and the optional third AHD camera.
