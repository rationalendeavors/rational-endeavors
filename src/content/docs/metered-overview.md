---
title: "METERED Overview"
description: "Live GPS workout instrument for distance, time, and speed."
category: "METERED"
order: 1
updated: "2026-12-31"
---

# METERED — GPS Workout Instrument

METERED (`com.rationalendeavors.metered.app`) is a GPS workout instrument for Android. It shows live distance, time, and speed in an austere, high-contrast Industrial Monochrome interface. It uses your location for these measurements and saves no route or workout history. METERED has no internet permission, no account, no ads, and no analytics.

## Live measurements

- Distance, elapsed time, and current speed
- Average and peak speed when you pause
- Metric (km, km/h) or imperial (mi, mph) units
- An error estimate for the distance and an uncertainty value for the speed
- A dash in place of a value that METERED could not measure
- A GPS signal sheet with the accuracy, the age of the last location, and the battery level

Distance and speed need precise location. With approximate location, only the time runs.

## Workout controls

- Start, pause, and resume, with an optional 3-second countdown
- Hold to reset, so that one tap does not clear a workout
- A touch lock for the app screen
- A notification with the time, the distance, and the pause and resume controls. A foreground service keeps the workout active when the app is not on screen.

## Home-screen widget

The resizable widget shows distance, time, and speed. It has optional controls to start, pause, and resume. Each widget has its own theme and display options.

## Battery and display

- Slower location updates when the battery is low or Power Saver is on
- Light and dark themes that can follow the system
- A dim night palette in the dark theme, which can turn on when the battery is low

## Location and privacy

- METERED reads your location while the app is on screen and while a workout runs. A running workout continues when the screen is off.
- Location comes from Google Play services, a separate Google component on your device.
- METERED holds location and workout values in memory only. Reset clears the workout. It is also lost when the app process ends.
- Theme, unit, and option choices also return to their defaults when the app process ends. METERED stores only the layout options of its widgets.

Data practices are in the [METERED Privacy Policy](../../metered/privacy/). Contact is on the [Support](../support/) page.
