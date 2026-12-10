---
id: intro
title: Skywonder dashcams and GPS trackers that work with Traqcare
description: Setup guides for every Skywonder dashcam, MDVR and GPS tracker that works with Traqcare, with the server and port each one uses and what you need before you start.
sidebar_position: 1
keywords: [Skywonder devices, Traqcare devices, supported GPS trackers, supported dashcams, AI dashcam, MDVR, GPS watch, S202, GT06, GX3, P59, JT808, d4.traqcare.com]
slug: /intro
---

# Skywonder dashcams and GPS trackers that work with Traqcare

These guides show you how to install each Skywonder device, set it up and get it online on Traqcare. There are two kinds of device:

- **Dashcams and MDVRs:** cameras with AI that warn the driver (ADAS and DMS) and keep video of what happened.
- **GPS trackers:** wired trackers, a pet tracker, a battery tracker and a GPS watch, for live location and vehicle control.

The dashcam guides are split into pages: overview, specifications, installation, getting it online on Traqcare, testing, AI features and troubleshooting. Each GPS tracker has a single page that takes you from the box to online.

## Dashcams and MDVRs

| Device | What it is | Protocol |
|--------|-----------|----------|
| [D8](./d8/overview.md) | AI dashcam with ADAS and DMS, up to 4 cameras | JT/T808, JT/T1078 |
| [D9](./d9/overview.md) | 4G AI dashcam with ADAS and DMS, up to 4 cameras | JT/T808, JT/T1078 |
| [D22](./d22/overview.mdx) | Two-camera 4G dashcam, AI optional | JT/T808, JT/T1078 |
| [D12](./d12/overview.mdx) | 10.1-inch touchscreen MDVR, up to 5 cameras, ADAS, DMS and blind spot detection | JT/T808, JT/T1078 |
| [A6](./a6/overview.mdx) | 4G cloud dashcam, front 2K and rear 720P (Cloud Spirit app) | JT/T808 |
| [S202](./s202/make-online.mdx) | 4G vehicle camera with GPS, set up over 4G (SetupLink) | JT/T808 |

## GPS trackers

| Device | What it is | Protocol |
|--------|-----------|----------|
| [GT06](./gt06/make-online.mdx) | Wired vehicle tracker with relay | GT06 |
| [GT11](./gt11/make-online.mdx) | GPS watch with SOS, for people | GT11 |
| [GX3](./gx3/make-online.mdx) | 4G wired vehicle tracker with relay, 9 to 95 V | GT06 |
| [H9](./h9/make-online.mdx) | Wired vehicle tracker with relay | GT06 |
| [J10](./j10/make-online.mdx) | Wired vehicle tracker with relay | GT06 |
| [P59](./p59/make-online.mdx) | Rechargeable pet GPS tracker, no wiring | JT808 |
| [W07](./w07/make-online.mdx) | Battery tracker with SOS, no wiring | GT06 |
| [H8](./h8/bluetooth-fuel-sensor.mdx) | GPS tracker; guide for its Bluetooth fuel sensor | JT808 |

## Before you start

For any device you need:

- a Traqcare account at [track.traqcare.com](https://track.traqcare.com), with coins to activate the device (you can also add the device first and activate it later);
- the device's IMEI or Device ID, printed on the device or its box;
- a SIM card with mobile data.

Every device connects to the server `d4.traqcare.com`. The port depends on the device:

| Devices | Port |
|---------|------|
| D8, D9, D22, D12, A6, S202 (JT808, protocol 2013) | `5101` |
| P59 (JT808) | `5101` |
| GT11 | `5106` |
| H9, J10 | `6128` |
| GT06, GX3, W07 | `5025` |

You also need the setup app for some dashcams: **SetupLink** (formerly Traqcam Connect) for the D8, D9, D22 and S202, and **Cloud Spirit** for the A6. The trackers are set up by SMS from any phone.

:::tip
Don't see your device? Ask your supplier whether it works with Traqcare.
:::
