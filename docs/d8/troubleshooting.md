---
id: troubleshooting
title: D8 dashcam troubleshooting
sidebar_label: "Troubleshooting"
description: Fix common D8 dashcam problems, such as no recording, blurry video, no sound, not online on Traqcare, no GPS, no AI alarms, a hot housing or a mount that falls off.
sidebar_position: 9
keywords: [D8 troubleshooting, dashcam not recording, dashcam offline, dashcam no GPS, AI alarms not working, dashcam no sound]
---

# D8 dashcam troubleshooting

If the problem stays after these checks, note the D8's IMEI and contact your supplier.

## Quick checklist

1. **Lights:** compare them with the light table in [Specifications](./specifications.md#led-indicators).
2. **Power:** measure B+ and ACC to GND at the harness with a multimeter. You should see 12 V or 24 V. Check the in-line fuse.
3. **SIM card:** a Nano SIM with an active data plan, pushed fully in the right way round.
4. **Memory card:** Class 10 or faster, FAT32, no bigger than 512 GB.
5. **SetupLink → Platform:** the first server must be `d4.traqcare.com`, port `5101`, protocol `2013`.
6. **Traqcare → Settings → Devices:** the IMEI / Unique ID must be the last 12 digits of the D8's IMEI.

## Common questions

### Why is the D8 not recording?

Check that a suitable card is in, that it is FAT32 and Class 10 or faster, and in SetupLink (**Device status**) that the card isn't damaged or write-protected. If the card is full of locked event videos, back up what you need and use **Format SD card** in SetupLink.

### Why is the video blurry?

Make sure the protective film is off both lenses. Clean the lenses and the glass in front of them with a lint-free cloth and alcohol.

### Why do downloaded videos have no sound?

Check in SetupLink (**Video**, then **Main stream**) or on the platform that audio recording is on. Fleet privacy settings can also mute audio.

### Why is my D8 not showing online on Traqcare?

Check that the 4G light is steady yellow, the SIM has an active data plan, the Platform settings in SetupLink are saved, and the IMEI / Unique ID in Traqcare is the last 12 digits of the IMEI. Some IoT SIMs need the APN entered in SetupLink (**Device settings**, then **APN**).

### Why won't the GPS find a position?

Move the vehicle out of car parks, tunnels or from under bridges to open sky, and make sure no metal roof parts cover the D8.

### Why are there no ADAS or DMS alarms?

The vehicle must be above the trigger speed (30 km/h by default). In SetupLink, check **Live view** to make sure the cameras haven't moved and are aimed correctly.

### Why does the housing get hot?

The AI runs all the time, and the housing gets rid of the heat. That is normal. Don't cover the vents and don't touch the metal heat sink while driving.

### Why does the camera image drop after I adjusted it?

The camera angle screw isn't tight. Tighten it firmly.

### Why did the mount fall off the windshield?

The glass wasn't fully clean, or the tape was too cold. Remove the old adhesive, use new original tape and press it on firmly.

### What if none of this helps?

Hold the **Reset** button to restart the D8, or run a factory reset in SetupLink (**Device settings**, then **System**) and enter the settings again.
