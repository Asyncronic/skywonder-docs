---
id: troubleshooting
title: D12 MDVR troubleshooting
sidebar_label: "Troubleshooting"
description: "Fixes for common D12 problems: no picture, not online, no video in Traqcare, no GPS, SD card, and AI alarm issues."
sidebar_position: 7
keywords: [D12, troubleshooting, offline, no video, camera, SD card, GPS, simulated speed, Device ID, IMEI]
---

# D12 MDVR troubleshooting

## Quick reference

| Item | Value |
|------|-------|
| Settings password (if asked) | `00000000` |
| Server (Center 1) | `d4.traqcare.com` |
| Port (Center 1) | `5101` |
| Protocol (Center 1) | `2013` |
| Protocol in Traqcare | JT808 (5101) |
| Device ID | The last 12 digits of the IMEI on the label, with no leading 0 |
| DeviceId in Camera Settings | The same Device ID, with no leading 0 |
| Simulated speed for AI testing | `60`, then set it back to `0` |

## Why does the D12 screen stay off?

- Check the power. B+ goes to +, GND to −, and the ACC wire needs power too. On a desk, connect ACC to + as well.
- The supply must be between 9 and 36 V.

## Why does a camera show no picture on the D12?

- Check that the camera connector is screwed on firmly, on the right channel (CH1 to CH5).
- Try the camera on another channel to find out whether the camera or the channel is the problem.

## Why is my D12 not online on Traqcare? {#d12-is-not-online-on-traqcare}

First look at the status icons at the top right of the D12 screen (see [status icons](./specifications.md#screen-status-icons)), then check these in order:

1. If the 4G icon is grey, check that the 4G antenna is connected, the SIM has an active data plan and its PIN code is off. If your mobile operator needs an APN, set it in **Settings**, **APN**.
2. If the 4G icon is bright but the platform icon is grey, open **Settings**, **Platform**, **Server** and check that Center 1 is `d4.traqcare.com`, port `5101`, protocol `2013`. Tap **Confirm**.
3. In Traqcare, the **IMEI / Unique ID** must be the last 12 digits of the IMEI, without a leading 0.
4. In Traqcare, the protocol must be JT808 (5101).
5. The D12 must be activated. If its row in **Settings**, **Devices** still has an **Activate** link, click it and choose a plan. No coins? Ask your supplier (Skywonder or your reseller) to add coins or activate it for you.
6. Switch the power off and on, then wait 5 minutes.

## Why is the D12 online but showing no live video?

- In the Traqcare **Device Sensors** tab, both **CAMERA** and **VIDEO CAMERA** must be on.
- In **Camera Settings**, the **DeviceId** must be the same as the **IMEI / Unique ID**, and **Video Platform** must be Traqcare.
- **Number of Channels** must be at least the number of cameras: `6` for 5 cameras, `4` for 3 or 4 cameras.
- Video needs a good 4G signal. Try again where the signal is stronger.

## Why does the D12 have no location (grey GPS icon)?

- Check that the GPS antenna is connected to the **GPS** connector.
- GPS needs a view of the sky. Move the antenna outside or near a window.

## Why is the D12 not recording (grey SD card icon)?

- Use a good-quality SD card, Class 10 or faster and up to 512 GB, and check that it's in the **SD** slot.
- If it still isn't detected, format the card in **Settings**, **Format** (this erases the card), or try another card.

## Why am I not getting AI alarms from the D12?

- AI alarms only go off above 30 km/h. To test while parked, set **Simulated speed** to `60` (see [Test the AI alarms](./test-device.mdx#test-the-ai-alarms)).
- In **Settings**, **AI**, check that each camera has the right job: CH4 is DMS, and the blind-spot cameras are on CH1, CH2, CH3 and CH5.
- The driver camera must see the driver's face clearly.

## Why does the D12 give AI alarms while the vehicle is parked?

The simulated speed is probably still set. Go to **Settings**, **System**, set **Simulated speed** to `0` and tap **Confirm**, or restart the D12.

Still stuck? Raise a ticket at [track.traqcare.com/ticket](https://track.traqcare.com/ticket) with your IMEI and a short description of the problem.
