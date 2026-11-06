---
id: configure-app
title: Set up and calibrate the D9 with the Traqcam Connect app
sidebar_label: "Traqcam Connect Configuration"
description: Connect your phone to the D9 dashcam over Wi-Fi, turn on the ADAS and DMS overlays in the Traqcam Connect app, enter the vehicle measurements and calibrate the AI.
sidebar_position: 4
keywords: [Traqcam Connect, D9 Traqcam Connect, D9 Wi-Fi password, ADAS calibration, DMS calibration, dashcam AI settings, D9 simulated speed]
---

# Set up and calibrate the D9 with the Traqcam Connect app

Traqcam Connect is the phone app for setting up the cameras that work with Traqcare, the D9 included. With it you can see both camera images, change the AI settings, calibrate ADAS and DMS, and point the D9 at Traqcare.

:::info
Connecting the D9 to Traqcare also happens in this app. That part has its own page: [Make it online on Traqcare](./make-online.md).
:::

## Video walkthrough

This short video shows Traqcam Connect working with a D9.

<div style={{display: 'flex', justifyContent: 'center', margin: '20px 0'}}>
  <iframe
    width="315"
    height="560"
    src="https://www.youtube.com/embed/w476VHJvnk4"
    title="How to use Traqcam Connect"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  ></iframe>
</div>

## 1. Install the app

1. Download **Traqcam Connect** from the App Store (iPhone) or Google Play (Android).
2. Open it and allow **Location** and **Wi-Fi** access. The app needs both to find the D9.

## 2. Connect your phone to the D9's Wi-Fi

1. Install the D9 and switch it on (see [Installation](./installation.md)).
2. Press the **Wi-Fi button** on the side of the D9 to turn on its Wi-Fi.
3. On your phone, open the Wi-Fi settings and join the D9's network:
   - Network name: the D9's IMEI / Device ID (printed on the device and the box).
   - Password: `12345678`
4. Go back to Traqcam Connect. It connects to the D9 by itself and opens the main screen.

:::warning
Only one phone can connect to a D9 at a time. If another phone is on its Wi-Fi, yours won't connect.
:::

## 3. Turn on the ADAS and DMS overlays

On the Traqcam Connect main screen:

1. Open the **AI** section.
2. Turn on:
   - **ADAS Render**, which draws lane and vehicle boxes on the road camera image;
   - **DMS Render**, which draws face and seatbelt boxes on the cabin camera image.
3. Check each warning (Fatigue, Distraction, Smoking, Calling, Seatbelt Detection and the rest) and change it if you need to. [AI features](./ai-features.md) lists the default settings.
4. Set **Steering Wheel Direction** to **Left** or **Right** to match the vehicle.

## 4. Enter the vehicle measurements (Advanced)

With the right measurements, ADAS can judge distances correctly. Open **AI → Advanced** and fill in:

| Field | What to enter |
|-------|---------------|
| Car Type | Small, Medium or Large |
| Camera Height | Height of the D9 above the ground, in cm |
| Lens → front bumper | Distance from the lens to the front of the vehicle, in cm |
| Lens → left wheel | Side distance from the lens to the left wheel, in cm |
| Lens → right wheel | Side distance from the lens to the right wheel, in cm |

:::tip
These fields are optional, but filling them in makes ADAS much more accurate, especially Lane Departure and Virtual Bumper.
:::

## 5. Calibrate ADAS and DMS

Once the overlays are on, calibration runs by itself while you drive.

:::note
Calibration only moves forward above 20 km/h. Below that speed the percentage (0 to 100 %) pauses.
:::

### DMS (driver camera)

1. In **Real-time monitoring**, switch to the cabin camera.
2. Angle the D9 so the app clearly sees the driver's face and chest.
3. A green box appears around the face and a blue box around the seatbelt.

### ADAS (road camera)

1. Switch back to the road camera.
2. Angle the camera so the point where the road disappears into the distance is as close to the middle of the image as you can get it.
3. Drive above 20 km/h until calibration reaches 100 %.

## 6. Verify AI triggers

There are two ways to test the AI:

- **On the road.** Drive faster than the trigger speed (30 km/h by default). The AI alarms and voice prompts should work as normal.
- **Indoors, with simulated speed.** In Traqcam Connect, open the system or firmware information panel and tap the firmware version once. A message confirms that simulated speed is on, and the D9 restarts. The next restart turns simulated speed off again.

## Next step

Go to [Make it online on Traqcare](./make-online.md) to connect the D9 to Traqcare and add it to your account.
