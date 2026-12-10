---
id: ai-features
title: D8 AI alarms explained (ADAS and DMS)
sidebar_label: "AI features (ADAS & DMS)"
description: Every ADAS and DMS alarm on the D8 dashcam, including forward collision, lane departure, headway, fatigue, distraction, phone, smoking and seat belt, plus face recognition and how alarms are prioritised.
sidebar_position: 6
keywords: [D8 ADAS, D8 DMS, forward collision warning, lane departure warning, headway monitoring, fatigue driving alarm, phone use detection, smoking detection, seat belt detection, face recognition]
---

# D8 AI alarms explained (ADAS and DMS)

The D8's cameras recognise road hazards and unsafe driving by themselves. Each time the AI spots one, the D8 warns the driver out loud and sends the alarm, with its location, photos and video, to Traqcare.

:::note
**All AI alarms need a minimum speed, 30 km/h by default.** On the road the D8 uses GPS speed. To test indoors, use **Simulated speed** (see [SetupLink setup](./configure-app.md#5-test-the-ai)). Simulated speed lasts until the D8 restarts.
:::

:::warning
AI alarms are a driving aid only. Recognition depends on light, weather, traffic, clean lenses and correct calibration, so it is never 100 % accurate. The driver remains responsible for driving safely.
:::

## ADAS: road alarms

When several ADAS alarms happen at once, the D8 handles them in this order, and a higher one interrupts the voice prompt of a lower one: calibration status, forward collision, pedestrian collision, lane departure, headway, front vehicle start.

| Alarm | When it fires |
|-------|---------------|
| Forward collision warning (FCW) | Above 30 km/h (default), a vehicle is ahead in your lane and the time to collision drops below the limit. Suppressed if the driver is already braking hard. |
| Pedestrian collision warning (PCW) | Between 10 and 60 km/h (default), a pedestrian, cyclist or motorcyclist is directly ahead and too close. |
| Lane departure warning (LDW) | Above the minimum speed, the vehicle drifts onto a visible lane line without the turn signal on. |
| Headway monitoring warning (HMW) | Within the trigger speed range, the gap to the vehicle ahead stays below the safe time and keeps shrinking. |
| Front vehicle start alert | You are stopped, the vehicle ahead has pulled away and you haven't moved off. |

## DMS: driver alarms

DMS alarms are handled in this order: fatigue, phone use, distraction, smoking, seat belt. If several happen at once, only the highest one is announced and reported.

| Alarm | When it fires |
|-------|---------------|
| Fatigue | Eyes closed for too long, or frequent or continuous yawning. |
| Phone use | The driver holds a phone to the ear, or uses a handheld phone for long. |
| Distraction | The driver looks away from the road for too long, looks around a lot, or looks down at a phone. |
| Smoking | The driver holds or smokes a cigarette. |
| Seat belt | No fastened seat belt for longer than the set time. |
| Camera blocked | The cabin camera is covered, smeared or turned away. |
| Infrared blocking | Sunglasses block the infrared light, so the camera can't see the eyes. |
| Driver abnormal | The driver leaves a normal driving posture, for example after a sudden illness. |
| Drinking | The driver tilts the head back to drink while driving. |

## Face recognition (driver identification)

The cabin camera can check who is driving against the drivers registered on the platform.

1. On the platform, create a driver profile with a clear, front-facing photo (1080p). A snapshot from the D8's own cabin camera works best.
2. Assign the driver to the vehicle.
3. Within 2 minutes of switching on the ignition, the D8 asks the driver to face the camera, then checks again every 120 minutes while driving and reports the result.

Even lighting in the cabin and a correctly aimed cabin camera give the best match rate.

## Common questions

### Why doesn't the D8 give AI alarms when the vehicle is parked?

The AI alarms only work above a minimum speed, 30 km/h by default. To test them while standing still, turn on simulated speed in SetupLink (see [SetupLink setup](./configure-app.md#5-test-the-ai)).

### Where do I change the AI settings?

In SetupLink, under **Driver assistance (AI)**: **ADAS**, **DMS (driver monitoring)**, **Face recognition** and **Driving alarms**.
