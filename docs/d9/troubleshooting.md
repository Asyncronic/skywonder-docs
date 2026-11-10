---
id: troubleshooting
title: D9 dashcam troubleshooting and care
sidebar_label: "Troubleshooting and maintenance"
description: Fixes for common D9 dashcam problems, such as not online on Traqcare, recording errors, blurry video, no sound, no GPS, Wi-Fi won't connect and calibration stuck, plus care and safety tips.
sidebar_position: 9
keywords: [D9 troubleshooting, dashcam not online, dashcam recording invalid, dashcam no audio, dashcam blurry video, dashcam GPS not working, dashcam too hot, D9 Wi-Fi not connecting]
---

# D9 dashcam troubleshooting and care

## Quick check

Go through these in order before you look further:

1. **Lights:** compare them with the light table in [Specifications](./specifications.md#led-indicators).
2. **Power:** measure B+ to GND at the D9's plug with a multimeter. You should see 9 to 36 V.
3. **SIM card:** put it in a phone, check that mobile data works, and make sure the PIN code is off.
4. **Memory card:** a genuine Class 10 or faster card, FAT32, no bigger than 256 GB.
5. **Traqcam Connect → Platform:** the main server must be `d4.traqcare.com`, port `5101`, protocol `2013`.
6. **Traqcare → Settings → Devices:** the IMEI / Device ID must match the one in Traqcam Connect exactly.

## Common questions

### Why is my D9 not showing online on Traqcare?

Check that the 4G light is steady yellow, the SIM has an active data plan, the Platform settings in Traqcam Connect are saved, and the Device ID in Traqcare matches the D9's.

### Why does the D9 say "recording invalid"?

The memory card is the usual cause. Use a FAT32 card rated Class 10 or faster. If loop recording stops, the card may be full: format it.

### Why is the D9's video blurry?

Peel off the protective film on the lens if it's still there, then clean the lens and the windshield.

### Why is there no sound in the D9's recordings?

Check in the app that the recording function is turned on.

### Why does the D9 get hot?

The AI does a lot of processing, so the D9 runs warm. Don't block the air around it, and don't touch the heat sink while it's running, as it can burn.

### Why won't the GPS light go steady?

Move the vehicle outside, where the antenna can see the sky. Check that the external GPS antenna is pushed fully into its 4-pin BMW connector.

### Why can't my phone connect to the D9's Wi-Fi?

Press the Wi-Fi button on the D9 again. The default password is `12345678`. On your phone, forget the network and join it again. Only one phone can connect at a time.

### Why is calibration stuck at a percentage?

Calibration pauses below 20 km/h. Keep driving above that speed.

### Why won't recorded files open on my computer?

Try another video player. If they still won't open, the card may be damaged: format it or replace it.

### What if none of this helps?

Restore the D9 to factory settings (Traqcam Connect → **System**), or contact your local technical support.

## Looking after the D9

1. Keep the D9 and its cables dry, and don't handle them with wet hands. Damp can cause short circuits, corrosion or electric shock.
2. Protect it from hard knocks and strong vibration.
3. Don't store it in very hot or very cold places. Outside its operating range it can stop working properly.
4. Don't hit, throw, drop, squeeze or puncture it.
5. Use only approved power and data cables.
6. Don't take the D9 or its accessories apart. Doing so ends the warranty.

## Safety

- The AI alerts don't replace the driver's own decisions.
- Recognition is not 100 % accurate and depends on the road and the weather.
- Don't look at recordings or change settings while driving. Only use the D9 when the vehicle is parked safely.
- Don't mount the D9 where it blocks the driver's view or gets in the way of the steering wheel, pedals or gear lever.
- Don't mount it in front of or on top of an airbag.
- Some countries limit or ban drivers from watching video on devices. Follow the local law.
