---
title: "BLE Indoor Positioning: How RSSI and IMU Dead Reckoning Work Together in an RTLS"
seoTitle: "BLE Indoor Positioning (RTLS): RSSI + IMU Dead Reckoning Explained"
description: "Why BLE RSSI alone gives jumpy indoor positions, how IMU dead reckoning fixes it, how it compares with UWB, and what to plan before deploying a BLE RTLS."
lang: en
key: ble-rtls
draft: true
seoSlug: ble-indoor-positioning-rssi-imu
category: indoor
date: 2026-12-16
tags: [indoor positioning, RTLS, BLE, RSSI, dead reckoning, asset tracking]
cover: ../../../assets/misc/indoor-scene.jpg
coverAlt: "Warehouse workers wearing OPUS-Indoor tags, with their live positions shown in the locator software"
links:
  - { title: "OPUS-Indoor RTLS (Type-E, Type-F)", href: "/indoor-positioning" }
  - { title: "Indoor Positioning overview (PDF)", href: "/docs/OPUS-Embedded_Solutions-Overview-Indoor_2026.pdf" }
  - { title: "Book an online meeting", href: "/online-meetings" }
faq:
  - q: "How accurate is BLE indoor positioning?"
    a: "BLE RSSI systems are usually described in the 1 to 5 m range, depending heavily on gateway density, the building and whether motion sensing is used. Adding IMU-based dead reckoning mainly removes jumps and makes the track follow real movement, which matters as much as the raw error figure."
  - q: "Is BLE or UWB better for indoor tracking?"
    a: "UWB reaches 10 to 30 cm but needs denser, more expensive infrastructure and more power in the tag. BLE costs less, runs longer on a battery and is accurate enough for room, aisle or zone-level questions. Choose by the question you need answered, not by the best accuracy on a datasheet."
  - q: "What does dead reckoning add to an RTLS?"
    a: "Dead reckoning uses the tag's accelerometer and gyroscope to estimate how far and in which direction it moved since the last radio update. The fusion filter uses that to reject RSSI outliers, smooth the track, and hold the position steady when the tag is not moving."
  - q: "Can an RTLS help with evacuation?"
    a: "Yes. If you know where every person is when an alarm goes off, you can see who is still inside and in which area. OPUS-Indoor Type-F also measures indoor air quality as it moves, and upcoming software releases add location-based early-warning and evacuation alarms."
---

Most indoor tracking projects start the same way. Someone tries a few BLE beacons, sees positions appear on a floor plan, and then watches the dots jump two or three metres every few seconds while the person holding the tag is standing perfectly still.

That jitter isn't a bug in the software. It's what received signal strength does indoors. The fix that works well in practice is to stop asking the radio to do everything and let an inertial sensor in the tag carry part of the load. That's the approach behind our OPUS-Indoor tags, and this post explains why it works.

## How BLE RSSI positioning works

A BLE tag advertises a short packet several times per second. Gateways mounted around the building hear it and report the received signal strength indicator (RSSI) in dBm. The stronger the signal, the closer the tag, in principle.

The usual model is the log-distance path loss equation:

```
RSSI(d) = RSSI(1 m) − 10 · n · log10(d)
```

*RSSI(1 m)* is the signal strength at one metre, measured once per tag type. *n* is the path loss exponent: 2 in free space, typically somewhere between 2.5 and 4 inside buildings with people, shelving and walls.

With distance estimates from three or more gateways you can trilaterate a position. Alternatively, with *fingerprinting* you record RSSI patterns at known spots during setup and match against them later. Many real systems use a mix of both, plus simpler zone logic ("strongest gateway wins") for areas where metre-level accuracy doesn't matter.

## Why RSSI alone is noisy

The equation above is clean, but the building isn't. Three effects dominate:

- **Multipath.** The signal reaches the gateway along several paths, bouncing off floors, racks and ceilings. These copies add and cancel depending on exact position, so moving the tag 10 cm can change RSSI by several dB.
- **Body shadowing.** The human body absorbs 2.4 GHz energy well. A tag on someone's chest reads very differently when they turn their back to a gateway, often by 5 dB or more.
- **Environment changes.** A forklift parks in an aisle, a door closes, a pallet arrives. The radio map shifts during the day.

Now look at what a few dB means for distance. With n = 2, a 6 dB error is a factor of two in distance: a tag 5 m away reads as 2.5 m or 10 m. Averaging helps, but averaging also adds delay, so a moving person appears to lag behind and cut corners.

## Where the IMU comes in

A small MEMS accelerometer and gyroscope inside the tag can tell you things the radio can't:

- **Is the tag moving at all?** This alone removes most visible jitter. When the IMU says the tag is still, the filter can hold its position instead of following every RSSI wobble. It also lets the tag advertise less often while stationary, which extends battery life.
- **How far did it move?** For people, step detection and a step-length estimate give distance travelled. For carts or forklifts, acceleration and motion duration do the same job more coarsely.
- **In which direction?** The gyroscope tracks turns accurately over short periods. Absolute heading over long periods is harder indoors, since steel structures disturb magnetometers, but the filter only needs short-term heading between radio updates.

This is **dead reckoning**: estimating the new position from the last known position plus measured motion. On its own it drifts, because small errors in step length and heading accumulate. Combined with RSSI it works very well. The radio provides an absolute reference that stops the drift; the IMU provides short-term motion that smooths the track and lets the filter reject RSSI readings that are physically impossible (a jump of 4 m in half a second when the tag barely moved).

In filter terms, the IMU drives the prediction step and RSSI drives the correction step. The result is a track that follows the person around corners instead of cutting across shelving.

## BLE vs UWB vs Wi-Fi, honestly

| | BLE RSSI + IMU | UWB | Wi-Fi based |
| --- | --- | --- | --- |
| Typical accuracy | Metre-level, zone and aisle | 10 to 30 cm | Several metres |
| Infrastructure cost | Low | Higher (denser anchors, tighter installation) | Reuses existing access points |
| Tag battery life | Long | Shorter | Shortest (or uses phones) |
| Best for | People and asset flow, zones, safety, utilisation | Precise tool or vehicle positioning, collision zones | Coarse location where Wi-Fi already exists |

There's no universal winner. If the question is "which bay is this tool in, to within 20 cm", UWB is worth the cost. If the question is "who is in zone C, how long did this trolley sit at the loading dock, and is anyone still in the east wing", BLE with motion sensing answers it for a fraction of the price and battery budget.

## Planning a deployment

Some things we've learned from working on real sites:

1. **Write down the question first.** Room-level, aisle-level and metre-level tracking need very different gateway densities. Over-specifying accuracy is the fastest way to inflate a budget.
2. **Survey before you mount.** Metal racking, cold rooms and lift shafts change propagation a lot. A short walk-through with a test tag shows where coverage is thin.
3. **Mount gateways above head height and away from metal surfaces.** Attaching one directly to a steel column distorts its pattern on one side.
4. **Calibrate with real tags on real people.** A tag on a lanyard behaves differently from one on a shelf.
5. **Use zones where coordinates don't add value.** Not every area needs x/y positions. "Entered cold storage at 10:42" is often more useful than a dot on a map.
6. **Plan for battery replacement from day one.** Motion-aware advertising helps, but somebody still has to swap batteries eventually.

## Beyond position: air quality and evacuation

Location becomes far more useful when it's combined with what's happening at that location. Our **OPUS-Indoor Type-F** tag uses the same BLE RSSI and dead-reckoning method as Type-E, and also measures indoor air quality as it moves through the building. Every person or trolley wearing one becomes a mobile sensor, so you see air quality where people actually are, not just where a fixed sensor happens to be.

That leads straight to safety. When an alarm goes off, knowing who is still inside and in which area is exactly the information an evacuation team needs. Upcoming releases of OPUSLocatorSoftware add real-time, location-based early warning and evacuation alarms on top of the current sensor configuration, gateway configuration and live position views.

Typical sites for this kind of system are industrial facilities, logistics centres and warehouses, hospitals, hotels and medium to large offices. If you're planning one, send us a floor plan and a sentence about what you need to know. We'll suggest a layout and a pilot area to prove it before you scale.
