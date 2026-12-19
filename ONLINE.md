# Turning on online play (Firebase)

Accounts, leaderboards, ranked matches, friend matches and online tournaments run on **Firebase**, Google's app backend. The free **Spark** plan is enough for a small game, and you don't need a credit card.

You do this once. It takes about 15 minutes.

## 1. Create the project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and sign in with your Google account.
2. Click **Create a project**. Name it `stick-legends`.
3. Turn **off** Google Analytics (the game doesn't use it), then click **Create project**.

## 2. Register the game as a web app

1. On the project page, click the **</>** (Web) icon.
2. Nickname: `Stick Legends`. Leave "Firebase Hosting" unticked. Click **Register app**.
3. Firebase shows a block of code with `const firebaseConfig = { ... }`. Copy everything between the `{` and `}`. You'll paste it in step 6.

## 3. Turn on sign-in

1. In the left menu: **Build → Authentication → Get started**.
2. On the **Sign-in method** tab, enable **Email/Password** (only the first switch) and save.
3. Click **Add new provider** and enable **Anonymous** (this is "Play as guest").
4. Go to the **Settings** tab → **Authorized domains** → **Add domain** and add `psycheisrael.github.io`. (`localhost` is already there, which the Android app uses.)

## 4. Create the profile database (Firestore)

1. Left menu: **Build → Firestore Database → Create database**.
2. Pick a location close to your players. You can't change it later.
3. Choose **Start in production mode** and click **Create**.
4. Open the **Rules** tab, delete what's there, paste the contents of `firestore.rules` from this repository, and click **Publish**.

## 5. Create the live-match database (Realtime Database)

1. Left menu: **Build → Realtime Database → Create Database**.
2. Pick the location closest to your players, then **Start in locked mode**. Live matches that can't connect directly are passed through this database, so its location matters. For players in Africa or Europe, choose **Belgium (europe-west1)**. If the project already has a database in the wrong place, create another one from the **⋮** menu (this needs the Blaze plan) and put its address in `databaseURL`.
3. Open the **Rules** tab, delete what's there, paste the contents of `database.rules.json`, and click **Publish**.
4. Go back to **Project settings** (the gear icon) and copy the config again. It now includes a `databaseURL` line.

## 6. Put the config in the game

In `index.html`, find this line:

```js
const FBCFG=null;
```

Replace `null` with your config, for example:

```js
const FBCFG={apiKey:"AIza...",authDomain:"stick-legends-xxxx.firebaseapp.com",databaseURL:"https://stick-legends-xxxx-default-rtdb.firebaseio.com",projectId:"stick-legends-xxxx",storageBucket:"...",messagingSenderId:"...",appId:"..."};
```

This config is not a secret. It only says which project to talk to, and the security rules control what anyone can do.

Then push to GitHub. For the Android app, run `npm run sync` and rebuild.

## How it works

- **Accounts:** email + password, or a guest account. A guest can add an email later to keep their progress. Fighter names are unique.
- **XP and levels** are earned in every mode, online or offline. When you first sign in on a device, the XP you earned offline is added to your account.
- **Ranked matches** pair players with a similar rating (everyone starts at 1000). Ranks: Bronze, Silver (1100), Gold (1250), Platinum (1400), Diamond (1550) and Legend (1700).
- **Live matches** connect the two players directly (peer to peer) so the game feels quick. If a direct connection isn't possible, the moves are relayed through the Realtime Database instead, which is slower.
- **Online tournaments** are 4 or 8 players. They start when full, and everyone plays their bracket matches live. If an opponent doesn't show up, you advance.

## Free plan limits

The Spark plan allows roughly 100 people connected to the Realtime Database at the same time, 50,000 profile reads and 20,000 profile writes per day. That's plenty to start. If the game takes off, the pay-as-you-go **Blaze** plan raises those limits and stays free up to the same amounts.

## Testing locally

With the [Firebase CLI](https://firebase.google.com/docs/cli) and Java 25 or newer installed:

```bash
firebase emulators:start --only auth,firestore,database --project demo-stick
```

Then serve the folder (for example `python3 -m http.server 8765`) and open `http://127.0.0.1:8765/index.html?emu=1`. The `?emu=1` makes the game use the local emulators instead of the real project.
