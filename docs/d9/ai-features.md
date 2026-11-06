---
id: ai-features
title: D9 AI alarms explained (ADAS and DMS)
sidebar_label: "AI Features (ADAS & DMS)"
description: Every ADAS and DMS alarm on the D9 dashcam, including forward collision, lane departure, fatigue, distraction, phone, smoking and seatbelt, with when each one fires, its sensitivity levels and the voice prompt.
sidebar_position: 6
keywords: [D9 ADAS, D9 DMS, forward collision warning, lane departure warning, fatigue driving alarm, driver distraction alarm, phone use detection, smoking detection, seatbelt detection, dashcam voice prompts]
---

# D9 AI alarms explained (ADAS and DMS)

The D9's cameras recognise road hazards and unsafe driving by themselves. Each time the AI spots one, the D9 warns the driver out loud and sends an alert to Traqcare.

:::note
**All AI alarms need a speed above 30 km/h by default.** On the road the D9 uses GPS speed. To test indoors or on a bench, use simulated speed (see [Traqcam Connect setup](./configure-app.md#6-verify-ai-triggers)).
:::

:::warning
AI alerts don't replace the driver's judgement. Recognition is not 100 % accurate and changes with weather, light and road conditions. The user remains responsible for driving safely.
:::

Each alarm below has three sensitivity levels. High warns earliest and most often; Low warns latest and least often.

## ADAS: road alarms

### Forward Collision Warning (FCW)

Measures how fast you are closing on the vehicle ahead and warns early enough to brake.

- **Fires when:** you are above the minimum speed, a vehicle is in your path, and the time to collision (TTC) drops below the limit.
- **Minimum speed:** above 30 km/h by default, adjustable from 10 to 90.
- **Sensitivity:**
  - High: `TTC ≤ 3.5 s`
  - Medium (default): `TTC ≤ 2.7 s`
  - Low: `TTC ≤ 1.8 s`
- **Voice:** *"Pay attention to the front vehicle."*

### Pedestrian Collision Warning (PCW)

Spots pedestrians, bicycles and motorcycles in front of the vehicle.

- **Fires when:** your speed is in the warning range and a pedestrian is within 5 m in front of the vehicle.
- **Speed range:** 10 to 60 km/h by default.
- **Sensitivity:**
  - High: `absTTC ≤ 1.6 s`, warning zone 0.1 m outside the vehicle
  - Medium (default): `absTTC ≤ 1.3 s`, warning zone 0 m
  - Low: `absTTC ≤ 1.0 s`, warning zone −0.1 m
- **Voice:** *"Watch out for pedestrians."*

### Lane Departure Warning (LDW)

Warns when the vehicle drifts out of its lane without the turn signal on.

- **Fires when:** you are above the minimum speed, the turn signal is off, and the vehicle drifts from the middle of the lane onto a clearly visible lane line.
- **Minimum speed:** above 30 km/h by default, adjustable from 10 to 90.
- **Sensitivity (distance from the outer edge of the wheel to the lane line):**
  - High: `≤ 0.15 m`, 0.7 s between alarms
  - Medium: `≤ 0 m`, 1.0 s between alarms
  - Low: `≤ −0.15 m`, 1.5 s between alarms
- **Voice:** *"Lane departure."*

### Virtual Bumper

Helps avoid bumping into the vehicle ahead at low speed.

- **Speed range:** 1 to 30 km/h.
- **Sensitivity:**
  - High: 3 to 5 m from the vehicle ahead and getting closer.
  - Medium: 2 to 4 m and getting closer.
  - Low: 1 to 3 m and getting closer.
- **Voice:** *"Keep a safe distance."*

### Start-the-Car Reminder

Tells the driver to move off when the vehicle in front has pulled away.

- **Sensitivity:**
  - High: you have been stopped for 4 s or more, 6.5 m or less behind the vehicle ahead, and it has moved away for at least 0.6 s and 0.6 m.
  - Medium: stopped for 5 s or more, 6 m or less behind, and it has moved away for at least 1 s and 1 m.
  - Low: `speed ≤ 5` **and** `timeStopped ≥ 5` **and** `distanceToVehicleAhead ≤ 6` **and** `timeVehicleAheadAway ≥ 2.5` **and** `distanceVehicleAheadAway ≥ 2`.
- **Voice:** *"Please start."*

## DMS: driver alarms

### Fatigue Driving Alarm

Watches for closed eyes and yawning.

- **Minimum speed:** above 30 km/h by default, adjustable from 10 to 90.
- **Sensitivity:**
  - High: eyes closed or mouth open for 1 s or more, lip height to width ratio 0.4 or more.
  - Medium (default): 2 s or more, ratio 0.5 or more.
  - Low: 3 s or more, ratio 0.6 or more.
- **Voice:** *"Please remember to take a break."*

### Distracted Attention Warning

Fires when the driver looks away from the road, for example looking around or searching inside the cabin.

- **Minimum speed:** above 30 km/h by default.
- **Sensitivity:**
  - High: head turned up, down or sideways by 30° or more for 1 s.
  - Medium: 35° or more for 2 s.
  - Low: 40° or more for 3 s.
- **Voice:** *"Please focus on driving."*

### Smoke Alarm

Spots smoking in the cabin.

- **Minimum speed:** above 30 km/h by default.
- **Sensitivity:**
  - High: smoking for 1 s or more.
  - Medium: 2 s or more.
  - Low: 3 s or more.
- **Voice:** *"No smoking."*

### Phone / Calling Warning

Spots phone use while driving.

- **Minimum speed:** above 30 km/h by default.
- **Sensitivity:**
  - High: on a call for 1 s or more.
  - Medium: 2 s or more, with the phone held above the chin.
  - Low: 3 s or more, phone above the chin and the driver's mouth moving.
- **Voice:** *"Please do not use your mobile phone."*

### Seatbelt Detection

Warns when the driver isn't wearing a seatbelt.

- **Minimum speed:** above 30 km/h by default, adjustable from 10 to 90.
- **Sensitivity:**
  - High: no seatbelt for 5 s.
  - Medium: 10 s.
  - Low: 15 s.
- **Voice:** *"Please fasten your seatbelt."*

:::tip
The cabin camera has to see the seatbelt clearly. A thick coat or a cross-body bag can hide it, and then the D9 may miss it.
:::

## Common questions

### Why doesn't the D9 give AI alarms when the vehicle is parked?

The AI alarms only work above a minimum speed, 30 km/h by default. To test them while standing still, turn on simulated speed in Traqcam Connect (see [Traqcam Connect setup](./configure-app.md#6-verify-ai-triggers)).

### Can I make the D9's AI alarms less sensitive?

Yes. Each alarm has High, Medium and Low sensitivity, and most have an adjustable minimum speed. Change them in Traqcam Connect under **AI**.
