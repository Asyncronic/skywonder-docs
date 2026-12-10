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
| Chipset | SSC8836Q, AI processor |
| Memory | RAM 2 GB, ROM 1 GB |
| Operating system | Linux |
| G-sensor | 6-axis |
| Memory card | TF (microSD) card up to 512 GB, Class 10 or faster, FAT32. Video files on the card are encrypted. |
| SIM card | Micro SIM |
| Power | 9 to 36 V DC |
| Power-loss protection | Supercapacitor, keeps recordings intact after a sudden power cut |
| Inputs and outputs | RS-232 × 1, SOS input × 1, output × 1 (relay for remote fuel or power cut-off) |

## Network and positioning

| Item | Specification |
|------|---------------|
| 4G module | Quectel EC200A, LTE Cat 4 (150 Mbps down, 50 Mbps up) |
| Bands, Asia and EMEA | LTE-FDD B1/B3/B5/B7/B8/B20/B28, LTE-TDD B38/B40/B41, WCDMA B1/B5/B8, GSM B3/B8 |
| Bands, Latin America and Australia | LTE-FDD B1/B2/B3/B4/B5/B7/B8/B28, LTE-TDD B40, WCDMA B1/B2/B5/B8, GSM B2/B3/B5/B8 |
| Bands, North America | LTE-FDD B2/B4/B5/B12/B13/B14/B66/B71 |
| Wi-Fi | Hotspot, 2.4 GHz and 5.8 GHz |
| Positioning | BeiDou + external GPS module, accuracy under 10 m |
| Protocols | JT/T 808, JT/T 1078 |

## Cameras

| Camera | Specification |
|--------|---------------|
| Road camera (built in) | 1080p, 135° field of view |
| Cabin camera (built in) | 1080p, 110° field of view, infrared night vision |
| Rear camera (in the box) | 720p, 120° field of view |
| Fourth camera (optional) | 720p, 120° field of view, side or extra view |

## Video and audio

| Item | Specification |
|------|---------------|
| Compression | H.265 / H.264 |
| Main stream and sub stream | 1080p, 720p, D1 or CIF, set remotely |
| Video file format | TS, MP4 |
| Photo format | JPEG |
| Loop recording | 1, 3 or 5 minute files |
| Audio | Built-in speaker and microphone, two-way voice |

## Size

| Item | Specification |
|------|---------------|
| Type | Standalone unit |
| Colour | Black |
| Size | 71.5 × 103 mm (front view, at its widest and tallest) |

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
| Recording | Purple | Steady | Updating firmware |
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
