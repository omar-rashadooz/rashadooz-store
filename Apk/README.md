# RASHADOOZ STORE — Android App

An Android WebView app for the live RASHADOOZ STORE website.

## How it works

- Loads the live store from `https://omar-rashadooz.github.io/rashadooz-store/`.
- Uses the website itself for the interface, app catalog, search, details, and saved items.
- Website updates appear in the Android app automatically after the site is published.
- APK download links are handed to Android's Download Manager.
- External links open in the device browser.
- Includes an offline/error screen with a retry action.

## Build with Android Studio

1. Open Android Studio.
2. Choose **Open** and select this `Apk` folder.
3. Wait for Gradle sync to finish.
4. Connect an Android phone with USB debugging enabled, or start an emulator.
5. Press **Run**.

To create an APK: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

The debug APK is normally created at:

`app/build/outputs/apk/debug/app-debug.apk`

## App identity

- App name: `RASHADOOZ STORE`
- Application ID: `com.rashadooz.store`
- Version: `1.0` (versionCode `1`)
- Minimum Android: Android 6.0 (API 23)

## Website address

Change `STORE_URL` in `app/src/main/java/com/rashadooz/store/MainActivity.kt` if the website address changes.
