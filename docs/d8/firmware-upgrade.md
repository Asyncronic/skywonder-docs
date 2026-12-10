---
id: firmware-upgrade
title: How to update the D8 dashcam firmware
sidebar_label: "Firmware upgrade"
description: Update the D8 dashcam firmware from a memory card, or remotely over the air by FTP with a command from the platform.
sidebar_position: 8
keywords: [D8 firmware, dashcam firmware update, D8 OTA, D8 FTP upgrade, memory card firmware update]
---

# How to update the D8 dashcam firmware

There are two ways to put new firmware on the D8.

:::warning
During an update, don't cut the power, remove the memory card or use the D8. Interrupting an update can leave the D8 unable to start.
:::

## Method 1: From the memory card

1. Ask your supplier for the latest firmware for your D8's hardware version.
2. On a computer, copy the `.bin` firmware file to the top level (root) of the memory card.
3. Put the card in the D8 while it is switched off.
4. Switch the D8 on. It finds the file while starting and updates by itself. The recording light flashes while it updates.
5. Wait until the D8 restarts by itself.

## Method 2: Over the air (FTP)

The D8 can update itself while it is online, over 4G or Wi-Fi.

1. Put the firmware file on an FTP server.
2. From the platform, send the D8 the remote upgrade text command with the FTP server's IP address, port, user name, password and the file name. The command format is in the D8 command list; ask your supplier for it.
3. The D8 downloads the file, installs it and restarts by itself.

## After the update

- Open **SetupLink** and check that **Platform** still shows `d4.traqcare.com`, port `5101`, protocol `2013`.
- In SetupLink, open **Live view** and check both camera images.
- Check that the D8 is back online on Traqcare.
