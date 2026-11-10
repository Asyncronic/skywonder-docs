---
id: firmware-upgrade
title: How to update the D9 dashcam firmware
sidebar_label: "Firmware upgrade"
description: Update the D9 dashcam firmware from a memory card with the Traqcam Connect app, or recover a D9 that won't start by force-flashing it from the memory card.
sidebar_position: 8
keywords: [D9 firmware update, D9 firmware upgrade, dashcam firmware, SigmastarUpgradeSD.bin, dashcam won't start, recover bricked dashcam, force flash SD card]
---

# How to update the D9 dashcam firmware

There are two ways to put new firmware on the D9. Use the normal update in the app when the D9 works. Use the forced memory card flash to recover a D9 that no longer starts.

:::warning
During any update, don't cut the power, remove the memory card or use the D9. Interrupting an update can leave the D9 unable to start.
:::

## Method 1: Update with Traqcam Connect

Use this when the D9 is working normally.

1. Get a memory card between 16 GB and 128 GB.
2. Put it in the D9 and format it in Traqcam Connect (**System → Format SD Card**).
3. On a computer, copy `SigmastarUpgradeSD.bin` to the top level (root) of the memory card.
4. Put the card back in the D9.
5. Switch the D9 on.
6. In Traqcam Connect, open **System → Firmware Version**.
7. Wait 1 to 3 minutes. The D9 restarts and beeps when it's done.

### What the lights show

| Stage | Lights (Recording · 4G · GPS) |
|-------|-------------------------------|
| 1. Ready to update | Blue · Yellow · Green |
| 2. You tap **Firmware Version** | Off · Off · Off |
| 3. Updating | Purple · Yellow · Green |
| 4. Starting up | Blue · Yellow (or off) · Green (or off), then the start-up sound |
| 5. Done, recording starts | Red · Yellow (or off) · Green (or off) |

## Method 2: Forced flash from the memory card (recovery)

Use this when the firmware is damaged and the D9 won't start normally.

1. Get a memory card smaller than 32 GB.
2. On a computer, format it as FAT32.
3. Copy all of these files to the top level (root) of the card:
   - `IPL`
   - `IPL_CUST`
   - `UBOOT`
   - `SigmastarUpgradeSD.bin`
4. Put the card in the D9.
5. Switch the D9 on. It may look dead at first.
6. Wait 1 to 3 minutes. The D9 starts and beeps when the flash is done.

### What the lights show

| Stage | Lights (Recording · 4G · GPS) |
|-------|-------------------------------|
| 1. Card inserted | Off · Off · Off |
| 2. Switched on, updating | Off · Off · Green |
| 3. Starting up | Blue · Yellow (or off) · Green (or off), then the start-up sound |
| 4. Done, recording starts | Red · Yellow (or off) · Green (or off) |

## After the update

- Open **Traqcam Connect** and check that **Platform** still shows `d4.traqcare.com`, port `5101`, protocol `2013`.
- In **Traqcam Connect → AI**, check that ADAS Render and DMS Render are still on. If the camera was moved, calibrate again.
- Check that the D9 is back online on Traqcare.
