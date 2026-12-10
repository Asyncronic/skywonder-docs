---
id: installation
title: How to install the D8 dashcam
sidebar_label: "Installation"
description: Where to mount the D8 AI dashcam on the windshield, how to insert the memory card and SIM card, how to wire it, how to add external cameras and what the lights should show after power-on.
sidebar_position: 3
keywords: [D8 installation, install dashcam, dashcam windshield position, dashcam wiring, D8 SIM card, D8 memory card, FMCSA dashcam rules, UK dashcam windscreen rules]
---

# How to install the D8 dashcam

Mount the D8 level and in the right part of the windshield. The AI only reaches its rated accuracy when the cameras see the road and the driver from the correct angle. Wiring and power should be done by a qualified vehicle technician.

## 1. Choose where to mount it

Mount the D8 at the top of the windshield, on the centre line above the steering wheel. When you place it:

- don't block the driver's view or distract the driver;
- keep it level, with no tilt;
- check in the SetupLink app (**Live view**) that the driver's face is upright and in the middle of the cabin camera image;
- line up the far end of the road camera image's centre line with the horizon.

### Local rules

**United States (FMCSA).** You can mount the dashcam within 8.5 inches (about 216 mm) below the top of the windshield, and outside the area the wipers sweep.

**United Kingdom.** The windshield is divided into two zones:

- Area A is a strip 29 cm wide (35 cm for vehicles over 3.5 t), centred on the steering wheel, inside the wiper sweep.
- Area B is the rest of the area the wipers sweep.

No part of the dashcam, including the bracket and cables, should reach more than 10 mm into Area A or more than 40 mm into Area B.

:::info
This is guidance, not legal advice. Follow the laws of the country where the vehicle is registered.
:::

## 2. Insert the memory card

1. Insert the TF (microSD) card in the TF slot: up to 512 GB, Class 10 (or A1) or faster, formatted FAT32. Push it in the direction shown on the housing.
2. Close the slot with the card slot cover and its 2 screws.

:::tip
Use an industrial-grade card made for vehicles. Cards wear out with constant recording, so check them every 3 months and replace them regularly. In hot climates, use MLC or pSLC cards.
:::

## 3. Insert the 4G SIM card

1. Push the eject pin into the hole next to the SIM tray to pop it out.
2. Put in a **Nano SIM** with an active data plan.
3. Slide the tray back until it is fully in.

Never push a SIM card into the TF slot. Because the windshield gets very hot in summer, an industrial-grade (ceramic) SIM is recommended.

## 4. Wire the D8

| Wire | Connect it to |
|------|---------------|
| Red (B+) | Constant 12 V or 24 V supply (9 to 36 V) |
| Black (GND) | Chassis ground bolt |
| Yellow (ACC) | The ignition (ACC) output, so the D8 knows when the ignition is on |
| Orange (relay, optional) | A relay for remote fuel or power cut-off |

The optional I/O cable adds the external cameras, RS232 and the SOS (panic) button. If you don't use them, leave that cable out.

Route the cable along the top of the windshield and down inside the A-pillar seal to the fuse box. Keep it clear of the A-pillar airbag.

:::warning
Don't swap B+ and GND. Don't mount the D8 in front of or on top of an airbag, and keep it and its cables away from the driver's view, the steering wheel, the pedals and the gear lever.
:::

## 5. Mount the D8

1. Clean the glass with isopropyl alcohol and let it dry.
2. Peel the backing off the 3M tape on the bracket, press the bracket level onto the glass and hold it firmly for a few seconds.
3. Slide the D8 into the bracket and lock it.
4. Tilt the road camera so it is level and points straight down the road, and tilt the cabin camera so the driver's face is centred.
5. Tighten the 2 camera angle screws and plug in the power cable.
6. Remove the clear protective film from both lenses.

## 6. Add external cameras (optional)

The D8 takes up to 2 external 1080p or 720p cameras, for up to 4 channels in total. Common positions are a rear-view camera, the cargo area, the passenger cabin on buses and the left or right blind spot. Pick a solid spot with a clear view, away from knocks and water. On long vehicles, use a shielded extension cable.

## 7. Switch on and check the lights

Turn the ignition on. The D8 starts by itself. After about a minute the lights should show:

| Light | What you should see |
|-------|---------------------|
| Recording | Purple while starting, then steady red (recording) or steady blue (on, not recording) |
| 4G | Yellow, blinking at first, then steady once online |
| GPS | Green, blinking at first, then steady once it has a position |

If a light never gets there, see [Troubleshooting](./troubleshooting.md).

## 8. Next steps

- [SetupLink setup](./configure-app.md)
- [Make it online on Traqcare](./make-online.md)
