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

1. Run `git pull` and `npm run sync`, then open the project in Android Studio.
2. Choose **Build → Generate Signed App Bundle or APK**, pick **Android App Bundle**, and click **Next**.
3. Under **Key store path** click **Create new...** and fill it in:
   - **Key store path:** a folder outside this project, for example `C:\Users\<you>\Documents\keys\stick-legends-upload.jks`
   - **Password:** a strong password (write it down)
   - **Alias:** `upload`, with its own password (you can use the same one)
   - **Validity:** 25 years or more
   - **Certificate:** your name is enough
4. Click **Next**, pick **release**, and click **Create**.
5. When it finishes, click **locate**. The file is `android/app/release/app-release.aab`.

Back up the `.jks` file and both passwords somewhere safe, such as a password manager or a USB stick. Never put them in this repository. Every update must be signed with the same upload key. Google Play keeps the real app signing key, so if you lose the upload key, Google support can reset it. That takes a few days.

## Publish on Google Play

Store listing text and images are in [store/](store/LISTING.md).

1. Create a developer account at [play.google.com/console](https://play.google.com/console) ($25, one time) and verify your identity.
2. Click **Create app**. Name: Stick Legends. Language: English. App or game: **Game**. Free or paid: **Free**.
3. Work through **Dashboard → Set up your app**:
   - **Privacy policy:** `https://psycheisrael.github.io/stick-legends/privacy.html`
   - **App access:** all functionality is available without special access (online play lets anyone make an account or play as a guest).
   - **Ads:** No.
   - **Content rating:** category Game. Violence: yes, cartoon or fantasy violence between unrealistic characters. No blood. It includes cartoon guns and explosives. No real people, sex, drugs, gambling or swearing. Users can interact: yes, but there is no chat (only fighter names on leaderboards). Expect roughly PEGI 7 / Everyone 10+.
   - **Target audience:** 13 and over (online play is for 13+, as the privacy policy says).
   - **Data safety:**
     - Data is collected: **Personal info → Email address** (email accounts only), **Personal info → Name** (fighter name), **Personal info → User IDs**, **App activity → Other user-generated content / Other actions** (game stats).
     - All of it is used for **App functionality** and **Account management**. None of it is shared, and none of it is used for ads or analytics.
     - Collection is optional (offline play collects nothing). Data is encrypted in transit: **Yes**. Users can ask for deletion: **Yes**.
     - Account deletion link: `https://psycheisrael.github.io/stick-legends/privacy.html` (it explains the in-game Delete account button). Anyone can also delete their account in the browser version of the game.
   - **Government app / financial features / health:** No.
   - **Store listing:** copy from `store/LISTING.md` and upload the images in `store/`.
4. **Closed testing.** New personal developer accounts must run a closed test with **at least 12 testers who stay opted in for 14 days in a row** before they can apply for production.
   - **Testing → Closed testing → Create track.** Choose countries (or all), then **Testers → Create email list** and paste your testers' Gmail addresses (the ones signed in to the Play Store on their phones).
   - **Create new release**, upload `app-release.aab`, add release notes, then **Review and roll out**. The first review can take a few days.
   - Copy the **opt-in link** from the Testers tab and send it to your testers. Each one opens it, taps **Become a tester**, then installs from the Play Store link on that page.
   - Ask testers to open and play it several times during the 14 days. Google looks for real use, and it asks you questions about the test when you apply.
   - Invite more than 12 (about 15 to 20) in case some drop out. The count is of testers who stay opted in.
5. After 14 days, **Dashboard → Apply for production**, answer the questions about the test, and wait for approval (usually within a week). Then **Production → Create new release**, add the same or a newer bundle, and roll out.

## Updating the app

1. Change the game in `index.html`.
2. In `android/app/build.gradle`, increase `versionCode` by 1 and update `versionName` (for example `1.1`).
3. Run `npm run sync`, build a new signed bundle with the same key, and upload it to Play.
4. If the change affects fights (moves, damage, fighters, stages), also raise `NETVER` in `index.html` by 1 so old and new copies are never matched online.

## Icons and splash screen

The source images are in `assets/`. After changing them, run `npm run icons` and then `npm run sync`.
