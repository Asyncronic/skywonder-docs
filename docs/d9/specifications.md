---
id: specifications
title: D9 dashcam specifications, wiring and LED lights
sidebar_label: "Specifications"
description: D9 AI dashcam specifications, including cameras, power, memory card, the meaning of each LED light and the power harness wire colours.
sidebar_position: 2
keywords: [D9 specifications, D9 wiring, D9 wire colours, D9 LED lights, D9 power harness, dashcam specs, 9-36V dashcam]
---

# D9 dashcam specifications, wiring and LED lights

## Main unit

| Item | Specification |
|------|---------------|
| Processor | ARM Cortex-A53 dual-core, up to 1.2 GHz |
| Memory | 2 GB 16-bit DDR3(L) |
| Wi-Fi | Yes |
| 4G | Yes |
| GPS | Yes |
| Operating system | Linux |
| G-sensor | 3-axis accelerometer |
| Memory card | TF (microSD) card up to 512 GB, Class 10 or faster, FAT32 |
| SIM card | Micro SIM |
| Power | 9 to 36 V DC |

## Video and audio

| Item | Specification |
|------|---------------|
| Video format | H.265 / H.264 |
| Audio format | PCM, WAV |
| Built-in speaker | Yes, mono |
| Built-in microphone | Yes, mono |

## Road camera

| Item | Specification |
|------|---------------|
| Sensor | 1/2.9", 2 MP CMOS |
| Field of view | Diagonal 125°, horizontal 105°, vertical 58° |
| Resolution | 1920 × 1080 |
| Frame rate | 1080p at 30 fps |

## Cabin camera

| Item | Specification |
|------|---------------|
| Sensor | 1/3", 2 MP CMOS |
| Field of view | Diagonal 120°, horizontal 100°, vertical 45° |
| Resolution | 1920 × 1080 |
| Frame rate | 1080p at 30 fps |

## Size and weight

| Item | Specification |
|------|---------------|
| Type | Standalone unit |
| Colour | Black |
| Weight | 198 g |
| Size | 116 × 66 × 38 mm |

## Operating conditions

| Item | Specification |
|------|---------------|
| Operating temperature | −20 °C to +70 °C |
| Storage temperature | −30 °C to +80 °C |
| Humidity | 10 % to 90 %, non-condensing |
| Air pressure | 860 to 1060 mbar |

## LED indicators

The D9 has three lights on the front.

| Light | Colour | Looks like | Meaning |
|-------|--------|------------|---------|
| Recording | Red / Blue | Off | No power |
| Recording | Blue | Steady | Running, not recording |
| Recording | Red | Steady | Recording video |
| 4G | Yellow | Off | No 4G signal |
| 4G | Yellow | Blinking | 4G signal, not connected to the platform yet |
| 4G | Yellow | Steady | Connected and online on the platform |
| GPS | Green | Off | No GPS signal |
| GPS | Green | Blinking | GPS signal, no position yet |
| GPS | Green | Steady | GPS position found |

## Power harness wiring (PWR)

### Standard harness (bare wires)

| Pin | Wire colour | Signal | Connect to |
|-----|-------------|--------|------------|
| 1 | Red | B+ | Battery positive, 9 to 36 V |
| 2 | Black | GND | Battery negative |
| 3 | Yellow | ACC | Ignition (ACC) |
| 4 | White | SOS | SOS button (SM-A connector) |
| 5 | Blue | SOS | SOS button (SM-A connector) |
| 5 | Orange | RIGHT-IN | Right turn signal |
| 6 | Green | LEFT-IN | Left turn signal |
| 7 | Black | GPS | External GPS module (4-pin BMW connector) |
| 8 | Black | AHD1 | Third AHD camera (reserved, 4-pin BMW connector) |

### Custom harness (4-pin Molex)

| Pin | Wire colour | Signal | Use |
|-----|-------------|--------|-----|
| 9 | Purple | TX | RS-232 transmit |
| 10 | Brown | RX | RS-232 receive |
| 11 | Pink | 5V | 5 V output |
| 12 | Black | GND | RS-232 ground |

:::warning
Check the wire colours against the label on the harness (PWR) before you connect anything. Swapping B+ and GND can damage the D9.
:::
