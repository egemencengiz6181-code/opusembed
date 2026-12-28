---
title: "How to Read an IMU Datasheet: Bias Stability, Noise Density and Random Walk"
seoTitle: "How to Read an IMU Datasheet: Bias Stability, Noise Density, ARW"
description: "A practical guide to IMU datasheet specs: bias instability, random walk, noise density, bandwidth and non-linearity, with worked numbers and common unit traps."
lang: en
key: imu-datasheet
draft: true
seoSlug: how-to-read-imu-datasheet
category: engineering
date: 2026-12-02
tags: [IMU datasheet, bias instability, angle random walk, noise density, Allan variance, MEMS gyroscope]
cover: ../../../assets/blog/cover-imu-datasheet.jpg
coverAlt: "Allan deviation plot of a MEMS gyroscope showing the angle random walk slope, the bias instability minimum and the rate random walk slope"
links:
  - { title: "OPUS-Inertial-R-L specifications", href: "/inertial-sensing/type-r/opus-inertial-r-l#specs" }
  - { title: "Type-P / P28-EH specifications", href: "/inertial-sensing/type-p/opus-inertial-p28-eh#specs" }
  - { title: "Type-G specifications", href: "/inertial-sensing/type-g#specs" }
  - { title: "Datasheets & downloads", href: "/resources" }
faq:
  - q: "What is a good bias instability for a MEMS gyroscope?"
    a: "Consumer MEMS gyros are typically in the tens of °/h. Industrial-grade MEMS parts reach single-digit °/h; 3 °/h, as on OPUS R-L, P28-EH and Type-G, is at the better end of that range. Tactical-grade units go below 1 °/h."
  - q: "How do I convert noise density to angle random walk?"
    a: "Multiply the noise density in °/s/√Hz by 60 to get °/√h. For example, 0.005 °/s/√Hz × 60 = 0.3 °/√h. For accelerometers, multiply µg/√Hz by 9.81 × 10⁻⁶ × 60 to get m/s/√h."
  - q: "Is bias stability the same as bias error?"
    a: "No. Bias instability describes how much the bias wanders during one run at constant temperature. The total bias error you see in practice also includes turn-on to turn-on repeatability and drift over temperature, which are usually larger."
  - q: "What is the difference between bandwidth and output data rate?"
    a: "Bandwidth is the frequency range the sensor actually responds to after its internal filtering. Output data rate is how often it sends you a sample. A 1 kHz output with 500 Hz bandwidth is fine; a 1 kHz output with 20 Hz bandwidth mostly repeats the same information."
---

An IMU datasheet looks like a wall of numbers with odd units: °/h, °/√h, µg/√Hz, %FS. Most of them matter, but not all of them matter for your application, and a few are easy to misread in ways that cost real money. This is the walk-through we give engineers who are comparing parts for the first time.

We'll use the gyro and accelerometer figures from our own spec sheets as examples, since they're the ones we know best. The method works for any vendor.

## Start with the range, then forget about it

Range is the maximum rate or acceleration the sensor can measure before it clips. Our EH parts list ±4000 °/s and ±50 g; the R-L lists ±4000 °/s and ±15 g.

Pick a range with headroom over the worst case your platform sees, including vibration peaks and impacts, not just the motion you care about. A gyro that clips for 20 ms during a hard landing will corrupt the attitude solution for much longer than 20 ms.

Then stop optimising for range. Wider is not free: on the same sensor, a wider range setting usually means coarser resolution and somewhat higher noise. If the firmware lets you choose (ours does, from ±125 °/s up to ±4000 °/s on the gyro), set it to what you need, not to the maximum.

## Bias instability: the headline number

**Bias instability** (often called in-run bias stability) is the lowest point on the gyro's Allan deviation curve. It tells you how much the bias wanders over time when the temperature is constant and the sensor is left alone.

It's quoted in °/h for gyros and µg for accelerometers. The figures on our sheets are 3 °/h for the gyro on R-L, P28-EH and Type-G, and 16 to 50 µg for the accelerometer depending on the model.

What does 3 °/h mean in practice? If you integrated the gyro with no correction at all, a bias of that size would add 0.05° of heading error per minute. In an AHRS the filter corrects most of it using gravity and the magnetometer, so in practice the number tells you how long the sensor can coast when those references are unavailable or untrustworthy.

Two warnings:

- **It's a best case.** It's measured at constant temperature, on a quiet table, after warm-up. Your platform is none of those things.
- **It isn't the total bias error.** Turn-on to turn-on repeatability and bias change over temperature are usually much larger. If those aren't on the datasheet, ask. "Full working range temperature compensation" is a meaningful line; it means the vendor has characterised and corrected the bias across temperature, unit by unit.

For accelerometers there's a neat rule of thumb: a residual bias of 1 mg produces about 0.06° of tilt error in a static roll/pitch estimate. So a 20 µg bias instability is rarely what limits AHRS accuracy. The residual bias after calibration and over temperature is.

## Noise density and random walk are the same thing, twice

**Noise density** describes the white noise on each sample, normalised to a 1 Hz bandwidth. Units are °/s/√Hz for gyros and µg/√Hz for accelerometers.

**Angle random walk (ARW)** describes what that same white noise does once you integrate it into an angle. Units are °/√h. **Velocity random walk (VRW)** is the accelerometer equivalent in m/s/√h.

They're linked by a fixed conversion:

```
ARW [°/√h]   = noise density [°/s/√Hz] × 60
VRW [m/s/√h] = noise density [µg/√Hz] × 9.81e-6 × 60
```

So a gyro with 0.005 °/s/√Hz noise density has an ARW of about 0.3 °/√h. On our spec sheets you'll see both 0.005 °/s/√Hz and < 0.25 °/√h. They don't match exactly, and that's normal. ARW is normally read off the Allan deviation plot at τ = 1 s, while noise density comes from the spectrum at a specific frequency band. The two measurements weight the noise differently. If two numbers on a datasheet differ by 20 %, that's the measurement method. If they differ by 5×, ask questions.

ARW grows with the square root of time. With 0.25 °/√h, after one minute of pure integration the noise alone adds about 0.03° of angle uncertainty; after one hour, 0.25°. In most AHRS applications that's much smaller than the bias contribution, which is why bias instability gets the headline.

### From noise density to the noise you'll actually see

To turn noise density into RMS noise on your data stream, multiply by the square root of the effective noise bandwidth. For a first-order low-pass filter, the noise bandwidth is about 1.57 × the cut-off frequency.

Example: 0.005 °/s/√Hz with a 100 Hz filter gives 0.005 × √157 ≈ 0.063 °/s RMS. Open the filter to 400 Hz and it doubles to about 0.125 °/s. That's why "what filter setting was this measured at?" is a fair question for any RMS noise figure on a datasheet.

## How to read an Allan deviation plot

If a vendor gives you the Allan deviation plot (or you measure it yourself, which takes a few hours of static logging), you can pull out most of the numbers above directly:

1. **The left side slopes down at −½.** That's white noise. Read the value at τ = 1 s, convert from °/s to °/h by multiplying by 3600, and divide by 60: that's ARW in °/√h.
2. **The curve flattens to a minimum.** Divide the minimum value by 0.664 to get bias instability. Note the τ where it happens; it tells you the time scale over which averaging stops helping.
3. **The right side rises at +½.** That's rate random walk, a slow wander of the bias. If it starts early, the sensor needs frequent external correction.

Plots that look smooth to the far right were usually logged for many hours. Short logs give noisy tails, so don't read too much into the last decade.

## Non-linearity, bandwidth and output rate

**Non-linearity** (%FS) is the largest deviation from a straight-line fit across the range. It sounds tiny until you multiply it out. 0.01 %FS on a ±4000 °/s gyro is 0.4 °/s at worst. On our accelerometer specs the non-linearity of 0.2 %FS is stated for the < 25 g region, which works out to 0.05 g. For high-dynamic platforms, these numbers matter more than bias instability.

**Sampling rate, bandwidth and output data rate** are three different things that get mixed up constantly:

- *Sampling rate* is how fast the sensor's ADC runs internally (2000 Hz on our gyros and accelerometers).
- *Bandwidth* is how much of the real motion survives the internal filtering (500 Hz on the EH and G parts).
- *Output data rate (ODR)* is how often you get a sample over the interface (up to 1 kHz on P28-EH and R-L).

You want bandwidth comfortably above the motion you need to see, and ODR at least twice the bandwidth you actually use. Coning and sculling integrals (often listed as Δθ, ΔV outputs) are useful here: they let the sensor integrate at the high internal rate and hand you the accumulated rotation and velocity change at a lower ODR, without losing information in between.

## The unit traps

Most comparison mistakes we see come from units, not from engineering:

- **°/h versus °/s.** A factor of 3600. A "0.001 °/s" bias is 3.6 °/h, which looks much less impressive written that way.
- **µg versus mg.** A factor of 1000. Check twice when comparing accelerometers from different vendors.
- **√Hz versus √h.** A factor of 60. Some vendors quote ARW in °/√h, others quote noise density in °/s/√Hz, and comparison tables often mix them.
- **Typical versus maximum.** Most MEMS datasheets quote typical values. If you need a guaranteed number for a safety case, ask whether a max is available.
- **1σ versus peak.** Noise figures are usually 1σ RMS. Peak-to-peak is roughly six times larger.

## A short checklist before you buy

1. Is the range comfortably above your worst-case motion, including shocks?
2. Is the bias instability good enough for the time you need to coast without external references?
3. What is the bias over the full temperature range, and is the unit individually compensated?
4. What RMS noise will you see at the filter setting you'll actually use?
5. Are bandwidth and ODR high enough for your control loop, and are Δθ / ΔV outputs available?
6. Do noise density and ARW roughly agree (within about 20 to 30 %)?
7. Are the conditions behind each number stated: temperature, filter setting, warm-up time?

If a datasheet can't answer most of these, the sensor might still be fine, but you'll be the one doing the characterisation. Our product specifications, firmware interface documents and dev-kit manuals are on the [downloads page](/resources), and our engineers are happy to walk through any of these numbers for your use case.
