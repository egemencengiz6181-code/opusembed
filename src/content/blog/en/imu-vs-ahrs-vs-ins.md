---
title: "IMU vs AHRS vs INS: What's the Difference and Which One Do You Need?"
seoTitle: "IMU vs AHRS vs INS: Differences Explained (and How to Choose)"
description: "IMU, VRU, AHRS and INS explained: what each one outputs, where each one drifts, and a practical way to choose the right sensor for a drone, robot or vehicle."
lang: en
key: imu-ahrs-ins
draft: true
seoSlug: imu-vs-ahrs-vs-ins
category: fundamentals
date: 2026-11-18
tags: [IMU, AHRS, INS, GNSS-INS, VRU, sensor fusion]
cover: ../../../assets/blog/cover-imu-ahrs-ins.jpg
coverAlt: "An OPUS rugged IMU, an SMD AHRS module and a GNSS/INS module side by side, labelled IMU, AHRS and INS"
links:
  - { title: "Type-P SMD IMU / AHRS", href: "/inertial-sensing/type-p" }
  - { title: "OPUS-Inertial-R-L rugged IMU / VRU", href: "/inertial-sensing/type-r/opus-inertial-r-l" }
  - { title: "Type-G GNSS-INS", href: "/inertial-sensing/type-g" }
  - { title: "Product selector", href: "/inertial-sensing/product-selector" }
faq:
  - q: "Is an AHRS the same as an IMU?"
    a: "No. An IMU measures angular rate and acceleration (often magnetic field too). An AHRS takes those measurements and runs a fusion filter on them to output roll, pitch and heading. Every AHRS contains an IMU, but an IMU on its own gives you no attitude."
  - q: "Can an INS work without GPS?"
    a: "Yes, for a limited time. An INS keeps propagating position and velocity from the IMU when GNSS drops out, but the error grows roughly with the square of time. With MEMS sensors that means seconds to a minute of useful dead reckoning, not hours."
  - q: "What is a VRU?"
    a: "A vertical reference unit outputs roll and pitch only, using gravity as the reference. It does not use a magnetometer, so it gives no absolute heading, which also makes it immune to magnetic disturbances."
  - q: "Do I need a magnetometer for heading?"
    a: "For absolute heading without GNSS, usually yes. Near motors, steel structures or high currents the magnetometer gets disturbed, so many platforms switch to GNSS-derived heading once the vehicle is moving."
---

We get some version of this question almost every week: *"Do I need an IMU, an AHRS or an INS?"* The terms get used loosely in product listings, and two sensors with the same label can do very different jobs. So here's how we explain it to customers, with the numbers that actually drive the decision.

The short version: **an IMU measures motion, an AHRS turns those measurements into orientation, and an INS turns them into position and velocity.** Each step adds computation and a new way to drift.

## What an IMU actually measures

An inertial measurement unit contains a 3-axis gyroscope and a 3-axis accelerometer. Many also carry a 3-axis magnetometer, and you'll see these called 9-axis or 9-DOF IMUs. Some add a barometer.

The output is raw physics: angular rate in °/s and specific force in g (or m/s²), sampled at a fixed rate. A good IMU doesn't stream the raw ADC values, though. It applies a factory calibration for bias, scale factor, axis misalignment and temperature, and it usually lets you set low-pass filters. Our R-L, for example, samples both sensors at 2 kHz internally and outputs calibrated data at up to 1 kHz.

What an IMU does **not** tell you is which way is up or where you are. If you integrate the gyro yourself to get angles, any bias in the gyro turns into an angle error that grows linearly with time. A gyro with 3 °/h bias instability is excellent for a MEMS part, but uncorrected it still walks off by a few degrees every hour.

You want a plain IMU when you already have your own fusion filter (a flight controller, a SLAM pipeline, a custom EKF) and you need clean, time-aligned, high-rate data to feed it.

## VRU: roll and pitch, no heading

A vertical reference unit sits between an IMU and an AHRS. It fuses gyro and accelerometer to estimate roll and pitch, using gravity as the long-term reference that stops the gyro from drifting.

Gravity says nothing about rotation around the vertical axis, so a VRU can't give absolute heading. The upside is that it doesn't need a magnetometer at all, which makes it useful on platforms full of motors and steel. Camera gimbals, antenna stabilisation and wave-motion measurement on ships are typical VRU jobs.

The catch is linear acceleration. A vehicle braking hard looks, to an accelerometer, a lot like a tilt. A decent VRU filter detects those periods and leans on the gyro until they pass. If your platform accelerates continuously for long stretches, like a centrifuge or a racing car in a long corner, keep that in mind.

## AHRS: full orientation

An attitude and heading reference system adds the magnetometer and a fusion filter (usually some form of Kalman filter) to deliver roll, pitch **and** heading. Outputs come as Euler angles, quaternions or a rotation matrix.

On our P28-EH, for example, the datasheet figures are 0.4° pitch/roll static, 0.6° dynamic and 1° magnetic heading, at up to 1 kHz. Those numbers are typical of a well-calibrated MEMS AHRS. Heading is almost always the weakest of the three, because it depends on the magnetic field around the sensor, and that field is rarely as clean as the one on a test bench.

Three practical things decide whether an AHRS heading will be any good in your product:

1. **Where you mount it.** Keep it away from motor magnets, power cables and steel. A few centimetres can matter.
2. **Whether you calibrate in place.** Hard-iron and soft-iron calibration has to happen with the sensor installed in the final assembly, not on the desk.
3. **Whether the filter can reject disturbances.** Good firmware lets you turn magnetometer aiding off, or reduces its weight, when the field looks wrong.

## INS: position and velocity

An inertial navigation system integrates acceleration once to get velocity and again to get position, using the attitude solution to rotate everything into a navigation frame (usually north-east-down).

That double integration is the reason MEMS inertial navigation needs help. A constant acceleration error *b* produces a position error of ½·b·t². Plug in a residual error of 1 mg, which is easy to reach once you include a small tilt error that leaks gravity into the horizontal axes:

| Time without aiding | Position error from 1 mg |
| --- | --- |
| 10 s | ≈ 0.5 m |
| 30 s | ≈ 4.4 m |
| 60 s | ≈ 17.7 m |
| 120 s | ≈ 71 m |

That's why almost every MEMS-based INS is really a **GNSS/INS**: the GNSS receiver supplies absolute position and velocity, and the inertial side fills the gaps between fixes, smooths the output and keeps going through short outages. Each sensor covers the other's weakness. GNSS is accurate in the long run but slow and noisy; inertial is fast and smooth but drifts.

The rate difference is large. A typical GNSS receiver gives you 5 to 10 position updates per second. Our Type-G outputs an integrated navigation solution at up to 250 Hz, with attitude and IMU data at up to 500 Hz. For a fast multirotor or a guided platform, that difference shows up directly in control quality.

One detail people often skip in GNSS/INS setups is the **lever arm**, the offset between the GNSS antenna and the inertial sensor. If the antenna sits 28 cm behind the sensor and you don't tell the filter, every turn creates a velocity mismatch the filter has to explain somehow, usually by corrupting heading. On Type-G it's a single command (`$SETLEVERARM,-280,0,0` for that example), and it's worth doing on day one.

## Side by side

| | IMU | VRU | AHRS | INS / GNSS-INS |
| --- | --- | --- | --- | --- |
| Main outputs | Angular rate, acceleration (+ magnetic field) | Roll, pitch | Roll, pitch, heading | Attitude, velocity, position |
| Needs magnetometer | No | No | Yes, for heading | Optional (GNSS heading when moving) |
| Needs GNSS | No | No | No | Yes, for long-term accuracy |
| What drifts | Everything you integrate yourself | Nothing long-term in roll/pitch | Heading in disturbed fields | Position during GNSS outages |
| Typical use | Custom fusion, flight controllers, SLAM | Gimbals, stabilisation, marine motion | Robots, handheld devices, AGVs | UAV navigation, guidance, vehicles |

## So which one should you pick?

A few questions usually settle it quickly:

- **Do you already run your own filter?** Then buy the best IMU you can afford and spend your effort on timing and calibration. Paying for an AHRS whose output you'll ignore makes little sense.
- **Do you only need to know which way is down?** A VRU or an AHRS with the magnetometer switched off. You'll avoid an entire class of heading problems.
- **Do you need heading, and are you mostly stationary or slow?** AHRS, but plan the mechanical layout around the magnetometer.
- **Do you need position, or heading on a moving vehicle?** GNSS/INS. Check the output rate, how it handles outages, and which protocol it speaks. Native MAVLink saves real integration time on autopilots.
- **Will the platform see high angular rates or shocks?** Check the ranges. A ±2000 °/s gyro can clip during aggressive flips on small racing drones, and on anything that spins, which is why our EH variants go to ±4000 °/s and ±50 g.

Size and power matter more than people expect. A 10 × 10 mm SMD part at 50 mW (our P20) and a 17 g aluminium GNSS/INS box at 250 mW (Type-G) can carry the same sensor quality but end up in completely different products.

If you're still unsure, send us a short description of the platform, the motion it sees and what the output feeds into. We'll tell you honestly which class fits, even when it's the cheaper option.
