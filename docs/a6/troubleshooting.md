---
id: troubleshooting
title: A6 dashcam troubleshooting
sidebar_label: "Troubleshooting"
description: "Fixes for common A6 dashcam problems: Wi-Fi not showing, app can't connect, not online on Traqcare, no video, no GPS and parking recording."
sidebar_position: 4
keywords: [A6, dashcam, troubleshooting, offline, no video, Wi-Fi, Cloud Spirit, Device ID, Sentry Mode]
---

# A6 dashcam troubleshooting

## Quick reference

| Item | Value |
|------|-------|
| Turn on the A6's Wi-Fi | Press the power button (⏻) twice quickly |
| A6 Wi-Fi name | A6-xxxx |
| A6 Wi-Fi password | `12345678` |
| Setup app | Cloud Spirit (Google Play or App Store) |
| Main IP and main port (主IP, 主端口) | `d4.traqcare.com`, `5101` |
| Device ID | The **Phone Number** under **Settings**, **JT808** in Cloud Spirit, with no leading 0 |
| Protocol in Traqcare | JT808 (5101) |
| Number of Channels | 2 |

## Why doesn't the A6's Wi-Fi show up on my phone?

- Make sure the A6 is switched on and has power.
- Press the power button (⏻) twice quickly and listen for the sound.
- Refresh the Wi-Fi list on your phone.

## Why won't the Cloud Spirit app connect to the A6?

- Make sure your phone is still on the A6's Wi-Fi. Phones sometimes switch to another network because the A6 has no internet. Turn off mobile data while you set up the A6.
- The Wi-Fi password is `12345678`.

## Why is my A6 not online on Traqcare? {#a6-is-not-online-on-traqcare}

Check these in order:

1. The SIM card has an active data plan and its PIN code is off.
2. In Cloud Spirit, open **Settings**, **JT808** again and check that 主IP is `d4.traqcare.com` and 主端口 is `5101`. Make sure you tapped **Save**.
3. In Traqcare, the **IMEI / Unique ID** must be the **Phone Number** from **Settings**, **JT808**, without a leading 0.
4. In Traqcare, the protocol must be JT808 (5101).
5. The A6 must be activated. If its row in **Settings**, **Devices** still has an **Activate** link, click it and choose a plan. No coins? Ask your supplier (Skywonder or your reseller) to add coins or activate it for you.
6. In Cloud Spirit, tap **Settings**, **Restart Device**, or switch the power off and on. Then wait 5 minutes.

## Why is the A6 online but showing no live video?

- In the Traqcare **Device Sensors** tab, **IGNITION** (`acc`), **POWER** (`power`), **CAMERA** and **VIDEO CAMERA** must all be on.
- In **Camera Settings**, the **DeviceId** must be the same as the **IMEI / Unique ID**, and **Video Platform** must be Traqcare.
- **Number of Channels** must be 2.
- Video needs a good 4G signal. Try again where the signal is stronger.

## Why is the A6's location wrong or missing?

GPS needs a view of the sky. Indoors, the A6 can be online without a location. Move it outside or near a window.

## Why doesn't the A6 record while the vehicle is parked?

- In **Settings**, **General**, check that **Sentry Mode** is on and **TLR** is set to **24H**.
- Parking recording needs power while the ignition is off. Use the hardwire kit, with the red wire on constant power.

## Why isn't the A6 recording any video?

Use a TF card that is Class 10 or faster. In Cloud Spirit, check **Settings**, **SD Card**, and replace the card if it's damaged.

Still stuck? Raise a ticket at [track.traqcare.com/ticket](https://track.traqcare.com/ticket) with your Device ID and a short description of the problem.
