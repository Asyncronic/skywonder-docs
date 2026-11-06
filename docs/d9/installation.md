---
id: installation
title: How to install the D9 dashcam
sidebar_label: "Installation"
description: Where to mount the D9 AI dashcam on the windshield, how to insert the memory card and SIM card, how to wire it, and what the lights should show after power-on.
sidebar_position: 3
keywords: [D9 installation, install dashcam, dashcam windshield position, dashcam wiring, D9 SIM card, D9 memory card, FMCSA dashcam rules, UK dashcam windscreen rules]
---

# How to install the D9 dashcam

Mount the D9 level and in the right part of the windshield. The AI only reaches its rated accuracy when the cameras see the road and the driver from the correct angle.

## 1. Choose where to mount it

Mount the D9 at the top edge of the windshield, directly above the steering wheel. When you place it:

- don't block the driver's view or distract the driver;
- keep it level, with no tilt;
- check in the Traqcam Connect app that the driver's face is in the middle of the cabin camera image;
- line up the middle of the road camera image with the horizon.

### Local rules

**United States (FMCSA).** You can mount the dashcam anywhere from the top of the windshield down to 8.5 inches below the top of the area the wipers sweep.

**United Kingdom.** The windshield is divided into two zones:

- Area A is a strip 29 cm wide (35 cm for vehicles over 3.5 t), centred on the steering wheel, inside the wiper sweep.
- Area B is the rest of the area the wipers sweep.

No part of the dashcam, including the bracket and cables, should reach more than 10 mm into Area A or more than 40 mm into Area B.

:::info
This is guidance, not legal advice. Follow the laws of the country where the vehicle is registered.
:::

## 2. Insert the memory card

1. Remove the 2 screws and the cover on the side of the D9.
2. Insert the TF (microSD) card: up to 256 GB, Class 10 or faster, formatted FAT32.
3. Put the cover and the 2 screws back.

:::tip
Use a name-brand card rated Class 10 or faster. Cheap or fake cards are the most common reason for recording errors.
:::

## 3. Insert the 4G SIM card

1. Push the eject pin into the hole next to the SIM tray to pop it out.
2. Put in a nano-SIM with an active data plan.
3. Slide the tray back until it clicks.

## 4. Wire the D9

Use the main power harness, labelled PWR:

| Wire | Connect it to |
|------|---------------|
| Red (B+) | Battery positive, or a fused positive feed |
| Black (GND) | Battery negative or chassis ground |
| Yellow (ACC) | The ACC (ignition) wire, so the D9 knows when the ignition is on |
| White and blue (SOS) | The SOS button (SM-A connector) |
| Orange (RIGHT-IN) | The right turn signal wire |
| Green (LEFT-IN) | The left turn signal wire |
| GPS (4-pin BMW connector) | The external GPS antenna |
| AHD1 (4-pin BMW connector) | An optional third AHD camera |

Where each part usually goes:

- Power: at the fuse box, behind the lower left of the A-pillar trim.
- SOS button: near the driver, within easy reach.
- D9 unit: on the windshield mount.
- GPS antenna: on the dashboard or headliner, with a clear view of the sky.

:::warning
Don't mount the D9 in front of or on top of an airbag. Keep it and its cables away from the driver's view, the steering wheel, the pedals and the gear lever.
:::

## 5. Switch on and check the lights

Turn the ignition on. After about 30 seconds the lights should show:

| Light | What you should see |
|-------|---------------------|
| Recording | Steady red (recording) or steady blue (on, not recording) |
| 4G | Yellow, blinking at first, then steady once online |
| GPS | Green, blinking at first, then steady once it has a position |

If a light never gets there, see [Troubleshooting](./troubleshooting.md).

## 6. Next steps

Once the D9 has power and the lights look right, continue with:

- [Traqcam Connect setup and calibration](./configure-app.md)
- [Make it online on Traqcare](./make-online.md)
