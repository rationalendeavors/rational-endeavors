---
title: "METERED Privacy Policy"
description: "Privacy policy for METERED (com.rationalendeavors.metered.app), published by Rational Endeavors LLC."
category: "METERED"
order: 2
updated: "2026-12-31"
---

# Privacy Policy — METERED

**Application:** METERED (`com.rationalendeavors.metered.app`)<br>
**Publisher:** Rational Endeavors LLC (United States)<br>
**Effective Date:** December 31, 2026<br>
**Contact:** [rationalendeavorsllc@gmail.com](mailto:rationalendeavorsllc@gmail.com)

## Summary

METERED is a GPS workout instrument. **It accesses your precise location to measure distance and speed, including when the app is not on screen or the screen is off during a running workout.** METERED uses your location on your device, holds it in memory only, and never saves it.

**METERED does not send your location or any other personal data or usage data to Rational Endeavors LLC, and we do not sell or share any.** The app has no internet permission. Location comes from Google Play services, a separate Google component that handles data under Google's own terms.

## 1. Publisher Information

This Privacy Policy applies to the **METERED** Android application (package name `com.rationalendeavors.metered.app`), published by **Rational Endeavors LLC**, a limited liability company in the United States.

## 2. Information We Collect

**The app does not send us any information.** METERED accesses the location and battery data described below on your device, but it does not send this data to us. Specifically, METERED itself does not send us:

- Precise or approximate location data, routes, or workout values
- Personal or contact information (name, email address, phone number, or account credentials)
- Device identifiers or advertising IDs
- Usage analytics, diagnostics, or crash reports

No user account or sign-in is required to use METERED. See section 6 for reports that Google provides.

### Location that METERED accesses

If you allow location access, METERED reads your location:

- **While the app is on screen**, also before you start a workout and while a workout is paused. Before a workout and during a pause, it uses these readings to show the signal accuracy.
- **While a workout runs**, also when the app is not on screen or the screen is off. An Android foreground service with a notification keeps the workout active.

When you pause, METERED can take up to about two seconds to receive the last readings from before the pause. If the app is not on screen, it then stops reading your location.

METERED uses your location to calculate distance, speed, and signal accuracy on your device. It holds location readings in memory only. It does not write them to storage, and it does not send them to Rational Endeavors LLC. It keeps no route and no workout history.

### Battery status

METERED reads the battery level, the charging state, and the Power Saver state. It uses them to adjust the rate of location updates, to dim the display colors, and to show battery information in the app and on the widget. It holds this data in memory only. Android requires no permission for it.

## 3. App Permissions

METERED declares five Android permissions:

- **Precise location** (`ACCESS_FINE_LOCATION`): to measure distance and speed. The app asks you at run time.
- **Approximate location** (`ACCESS_COARSE_LOCATION`): Android requires it together with precise location. The app asks you at run time.
- **Foreground service** (`FOREGROUND_SERVICE`): to keep a workout active when the app is not on screen. The app does not ask you at run time.
- **Foreground service with location** (`FOREGROUND_SERVICE_LOCATION`): to use location in that service. The app does not ask you at run time.
- **Notifications** (`POST_NOTIFICATIONS`): to show the workout notification. The app asks you at run time on Android 13 or later.

METERED does not request internet access or the background location permission (`ACCESS_BACKGROUND_LOCATION`). Because the app does not have internet permission, it cannot open a network connection itself.

The installed app also contains one internal permission from the AndroidX library (`DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION`). It is private to METERED and gives no access to your device or data.

### Your choices

You can refuse a permission when the app asks. You can also change it later in your device's Android Settings (*Settings → Apps → METERED → Permissions*).

- **No location access:** you cannot start a workout.
- **Approximate location only:** the workout time runs, but METERED shows no distance or speed.
- **No notifications:** the workout still works, but Android hides the workout notification.

## 4. On-Device Storage & Offline Operation

METERED stores only the layout options of each home-screen widget, such as its theme and the values that it shows. These options are in private SharedPreferences on your device.

- Location readings, workout values, and your theme, unit, and option choices are in memory only. They are lost when the app process ends.
- All distance and speed calculations are performed on your device.
- Android cloud backup and device transfer are turned off for METERED.
- Rational Endeavors LLC has no access to data on your device.

### Notification and home-screen widget

During a workout, the notification can show the time, the distance, and the workout state. It is set to be visible on the lock screen. A METERED widget can show the same values on the home screen, and also your current, average, and peak speed, the distance error, the location status, and a low-battery or Power Saver notice. **Anyone who can see your device may see these values.** A widget can keep its last content until Android or the app draws it again, also after the workout has ended.

You can turn off notifications for METERED in Android Settings, change what the widget shows, or remove the widget.

## 5. Third-Party SDKs, Advertising & Analytics

METERED contains:

- **No advertisements** or ad networks
- **No analytics or telemetry SDKs**
- **No crash-reporting SDKs**

The application is built with standard AndroidX, Jetpack Compose, and Kotlin Coroutines libraries, and one Google SDK: **Google Play services Location**.

### Google Play services Location

METERED uses this SDK to get your location from the fused location provider of Google Play services, and to ask you to turn on location when it is off. Google Play services is a separate Google component on your device. It has its own permissions and its own network access.

Google may process location and device information in accordance with the [Google Privacy Policy](https://policies.google.com/privacy). METERED does not control how Google Play services handles this information.

## 6. Google Play Store & Platform Services

When you download, update, or make any payment for METERED through the Google Play Store, Google LLC handles app delivery and any payment or billing in accordance with the [Google Privacy Policy](https://policies.google.com/privacy) and Google Play Terms of Service. Rational Endeavors LLC does not receive your payment card numbers or full billing details; Google may provide aggregated store-level reports through Google Play Console. These can include app stability data, such as crash reports, that Google Play and Android collect under Google's own terms.

If you contact us directly by email (for example, for support), we will use your email address and message solely to respond to your inquiry and will not share them with third parties.

## 7. Data Retention & Deletion

METERED does not send data to Rational Endeavors LLC, so we hold none of the data in your app. Google's own terms apply to the data behind the reports described in section 6. METERED keeps no workout history on your device. You may remove the data that it holds at any time by:

1. Pausing the workout and using Reset, which clears the workout values;
2. Removing a METERED widget, which removes its layout options;
3. Clearing METERED's storage in your device's Android Settings (*Settings → Apps → METERED → Storage & cache → Clear storage*); or
4. Uninstalling METERED from your device, which removes its local app data.

These actions do not affect information that Google handles. For that information, see the [Google Privacy Policy](https://policies.google.com/privacy).

## 8. Children's Privacy

METERED does not knowingly collect personal information from anyone, including children under the age of 13 (or the applicable age of digital consent in your jurisdiction).

## 9. Changes to This Privacy Policy

If METERED's data practices ever change in a future update, we will update this Privacy Policy and revise the Effective Date at the top of this page before releasing the change.

## 10. Contact Us

If you have questions about this Privacy Policy or METERED's privacy practices, contact:

**Rational Endeavors LLC**<br>
United States<br>
Email: [rationalendeavorsllc@gmail.com](mailto:rationalendeavorsllc@gmail.com)
