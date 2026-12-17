# Stick Legends for Android

The `android/` folder is a ready-made Android Studio project. It wraps `index.html` with [Capacitor](https://capacitorjs.com), so the app is the same game as the website. The app version also:

- runs fully offline (the font is bundled),
- plays full screen and keeps the screen awake,
- uses the phone's back button to pause or go back (on the title screen it closes the app),
- pauses the fight and the sound when you switch away,
- vibrates on hits (Options → VIBRATION to turn it off),
- plays online once you've set up Firebase (see [ONLINE.md](ONLINE.md)).

## What you need

- [Android Studio](https://developer.android.com/studio) (it comes with the Android SDK and Java).
- [Node.js 24](https://nodejs.org) or newer.
- A Google Play developer account ($25, one time) when you're ready to publish.

## Build and run on your phone

```bash
npm install
npm run sync
npm run open
```

`npm run sync` copies the latest `index.html` into the Android project. Run it every time you change the game. `npm run open` opens the project in Android Studio.

In Android Studio, plug in your phone with USB debugging turned on (or start an emulator) and press **Run**.

## Make the file you upload to Google Play

1. In Android Studio choose **Build → Generate Signed App Bundle or APK → Android App Bundle**.
2. Choose **Create new** to make an upload key. Keep the `.jks` file and its passwords somewhere safe, and never put them in this repository. You need the same key for every future update.
3. Pick the **release** build. Android Studio creates `android/app/release/app-release.aab`.

## Publish on Google Play

1. Create the app in the [Play Console](https://play.google.com/console). The app ID is `io.github.psycheisrael.sticklegends`.
2. Fill in the store listing. You can use `assets/icon-only.png` (resize to 512 × 512) for the icon, and take screenshots from the game.
3. Privacy policy URL: `https://psycheisrael.github.io/stick-legends/privacy.html`
4. Data safety form. These answers assume online play is switched on (see ONLINE.md):
   - Data is collected: **Email address** (only for email accounts), **User IDs**, **Name** (fighter name), and **App activity → Other actions** (game stats).
   - Purpose: **Account management** and **App functionality**. Nothing is used for ads or analytics, and nothing is shared with third parties.
   - Data is encrypted in transit: **Yes**. Users can request deletion: **Yes**. The app has a Delete account button.
   - Account deletion web link: the privacy policy URL above (it explains how).
5. Content rating questionnaire: cartoon violence between stick figures, including cartoon guns and explosives. No blood, no real people.
6. New personal accounts must run a **closed test** with at least 12 testers for 14 days before you can release publicly. Upload the `.aab` to a closed testing track and invite testers by email.
7. After the test, apply for production access and release.

## Updating the app

1. Change the game in `index.html`.
2. In `android/app/build.gradle`, increase `versionCode` by 1 and update `versionName` (for example `1.1`).
3. Run `npm run sync`, build a new signed bundle with the same key, and upload it to Play.

## Icons and splash screen

The source images are in `assets/`. After changing them, run `npm run icons` and then `npm run sync`.
