---
id: configure-app
title: Set up the D8 with the SetupLink app
sidebar_label: "SetupLink setup"
description: Connect your phone to the D8 dashcam over Wi-Fi with the SetupLink app (formerly Traqcam Connect), aim the cameras with live view, change the ADAS and DMS settings and test the AI with simulated speed.
sidebar_position: 4
keywords: [SetupLink, Traqcam Connect, D8 SetupLink, D8 Wi-Fi password, ADAS calibration, DMS calibration, dashcam AI settings, D8 simulated speed]
---

# Set up the D8 with the SetupLink app

SetupLink (formerly Traqcam Connect) is the phone app for setting up the cameras that work with Traqcare, the D8 included. It talks to the D8 over the D8's own Wi-Fi, so you don't need internet. With it you can watch both cameras live, change the AI settings, test the AI and point the D8 at Traqcare.

:::info
Connecting the D8 to Traqcare also happens in this app. That part has its own page: [Make it online on Traqcare](./make-online.md).
:::

## 1. Install the app

Download **SetupLink** from [Google Play](https://play.google.com/store/apps/details?id=com.traqcare.traqcam_connect). If you already have Traqcam Connect, update it: it is the same app with a new name.

## 2. Connect your phone to the D8's Wi-Fi

1. Install the D8 and switch it on (see [Installation](./installation.md)).
2. Press the **Wi-Fi button** on the side of the D8 to turn on its Wi-Fi.
3. On your phone, open the Wi-Fi settings and join the D8's network:
   - Network name: the D8's IMEI (printed on the device and the box).
   - Password: `12345678`
4. Open SetupLink and tap **Wi-Fi Connect**. The app finds the D8 by itself and opens its main screen. If your phone isn't on the D8's Wi-Fi yet, tap **Connect to camera Wi-Fi** in the app and pick the D8's network.

SetupLink signs in to the D8 with the factory settings password by itself. If someone has changed that password, the app asks for it once and remembers it for that D8.

:::warning
Only one phone can connect to a D8 at a time. If another phone is on its Wi-Fi, yours won't connect.
:::

## 3. The main screen

| Section | What's in it |
|---------|--------------|
| Cameras | **Live view**, **Recordings**, **Format SD card** |
| Status | **Device status**, **GPS**, 4G, and whether Server 1 and Server 2 are connected |
| Device settings | **Platform**, **APN**, **Power**, **System**, **Serial port (RS232)**, **Wi-Fi**, **JT808 parameters**, **Device password** |
| Video | **Camera image**, **Recording**, **Main stream**, **Sub stream** |
| Driver assistance (AI) | **ADAS**, **DMS (driver monitoring)**, **Face recognition**, **Driving alarms**, **Simulated speed** |
| Maintenance | **Logs & parameters**, **Restart camera** |

Which items you see depends on the D8's firmware.

## 4. Aim the cameras and set up the AI

1. Open **Live view** and check both cameras.
   - Cabin camera: the driver's face and chest are clearly in view, the face in the middle of the image.
   - Road camera: the point where the road disappears into the distance is as close to the middle of the image as you can get it.
2. Under **Driver assistance (AI)**, open **ADAS** and **DMS (driver monitoring)**. Check each warning (Forward Collision, Lane Departure, Fatigue, Distraction, Smoking, Calling, Seatbelt and the rest) and change it if you need to. [AI features](./ai-features.md) lists the default settings.
3. Tap **Save** on each page you change.

:::note
The AI is accurate only when the D8 is level and both cameras are aimed as above. After installing or moving the D8, check **Live view** again and drive normally on a clear road so ADAS can calibrate.
:::

## 5. Test the AI

There are two ways to test the AI:

- **On the road.** Drive faster than the trigger speed (30 km/h by default). The AI alarms and voice prompts should work as normal.
- **Indoors, with simulated speed.** Under **Driver assistance (AI)**, open **Simulated speed**, enter a speed above the trigger speed (for example 60) and save. Then make the behaviour you want to test in front of the camera. When you finish, set **Simulated speed** back to 0. Restarting the D8 also turns it off.

## Next step

Go to [Make it online on Traqcare](./make-online.md) to connect the D8 to Traqcare and add it to your account.
