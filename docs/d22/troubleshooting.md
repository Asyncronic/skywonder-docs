---
id: troubleshooting
title: D22 dashcam troubleshooting
sidebar_label: "Troubleshooting"
description: "Fixes for common D22 problems: Wi-Fi not showing, app login, device not online, no video, no GPS, and AI alarm issues."
sidebar_position: 7
keywords: [D22, WD02, troubleshooting, offline, no video, Wi-Fi, SetupLink, Traqcam Connect, demo mode, Device ID]
---

# D22 dashcam troubleshooting

## Quick reference

| Item | Value |
|------|-------|
| D22 Wi-Fi name | The D22's IMEI number |
| D22 Wi-Fi password | `88888888` |
| Settings password (SetupLink enters it) | `111111` |
| Server and port | `d4.traqcare.com`, `5101` |
| Protocol in the app | JT808-2013 (shown as `JT808-2013-M1`) |
| Protocol in Traqcare | JT808 (5101) |
| IMEI / Unique ID in Traqcare | The Device ID without the leading 0 |
| DeviceId in Camera Settings | The same Device ID, without the leading 0 |

## Why doesn't the D22's Wi-Fi show up on my phone?

- Check the power. Red goes to +, black to −, and the yellow (ACC) wire needs power too. On a desk, connect yellow to + as well.
- The supply must be between 10 and 36 V.
- Wait a minute after switching on, then refresh the Wi-Fi list on your phone.

## Why won't SetupLink connect or log in to the D22?

- Make sure your phone is still on the D22's Wi-Fi. Phones sometimes switch to another network because the D22 has no internet. Turn off mobile data while you set up the D22.
- The Wi-Fi password is `88888888`. SetupLink signs in with the settings password `111111` by itself; if that password was changed, tap **Open web settings** and enter the new one.

## Why is my D22 not online on Traqcare? {#d22-is-not-online-on-traqcare}

Check these in order:

1. The SIM card has an active data plan. If your mobile operator needs an APN, set it in SetupLink under **Settings**, then **Dial-up (4G)**.
2. In SetupLink, open **Platform servers**, then **Server 1**, and check for `d4.traqcare.com`, port `5101` and protocol JT808-2013. Make sure you tapped **Save**.
3. In Traqcare, the **IMEI / Unique ID** must match the Device ID on the label, without the leading 0.
4. In Traqcare, the protocol must be JT808 (5101).
5. The D22 must be activated. If its row in **Settings**, **Devices** still has an **Activate** link, click it and choose a plan. No coins? Ask your supplier (Skywonder or your reseller) to add coins or activate it for you.
6. Turn the power off and on again, then wait 5 minutes.

## Why is the D22 online but showing no live video?

- In the Traqcare **Device Sensors** tab, both **CAMERA** and **VIDEO CAMERA** must be on.
- In **Camera Settings**, the **DeviceId** must be the same as the **IMEI / Unique ID** (the Device ID without the leading 0), and **Video Platform** must be Traqcare.
- **Number of Channels** should be 2 for a standard D22, or 4 for versions with 3 or 4 cameras.
- Video needs a good 4G signal. Try again where the signal is stronger.

## Why is the D22's location wrong or missing?

GPS needs a view of the sky. Indoors, the D22 can be online without a location. Move it outside or near a window.

## Why am I not getting AI alarms from the D22?

- AI only works on a D22 ordered with DMS and ADAS.
- AI alarms only go off while driving. To test while parked, use demo mode (see [AI features](./ai-features.mdx#3-mode-settings--normal-and-demo)).
- Check that the alarm is turned on in **AI**, **Alarm Settings**.
- The driver camera must see the driver's face clearly, and the road camera must see the road.

## Why does the D22 give AI alarms while the vehicle is parked?

It is probably still in demo mode. Go to **AI**, then **Mode Settings**, choose **normal mode** and tap **Save**.

## Why isn't the D22 recording video?

Use a TF card that is Class 10 or faster and 16 GB or larger. Replace the card if it's damaged.

Still stuck? Raise a ticket at [track.traqcare.com/ticket](https://track.traqcare.com/ticket) with your Device ID and a short description of the problem.
