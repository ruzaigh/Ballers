# Squad Manager

Manage a weekly football squad: players, sessions, teams, points and the money pot.
React + Vite PWA, deployed to GitHub Pages on every push to `main`.

Data is stored in Firestore per account, so it follows you to any device you sign in on.
It works offline and syncs when there is signal.

## Firebase setup (once)

Until this is done the app runs as before: no login, data in this browser only.

1. Create a project at <https://console.firebase.google.com>. The free Spark plan is enough.
2. **Authentication → Sign-in method**: enable **Email/Password**.
3. **Firestore Database → Create database**, in production mode.
4. **Firestore Database → Rules**: replace what's there with the contents of
   [`firestore.rules`](firestore.rules) and publish. These rules are what keep each account's data private.
5. **Project settings → Your apps**: add a Web app, then copy `apiKey`, `authDomain`, `projectId`
   and `appId` into [`src/firebase/config.js`](src/firebase/config.js). They are safe to commit.

The first time you sign in, a squad already saved on that device is uploaded to your account.
Sign in first on the device that has your real data. If the account already has a squad,
the app asks which one to keep.

## Development

```sh
npm install
npm run dev            # uses the config in src/firebase/config.js
npm run emulators      # local Auth + Firestore (needs a recent Java JDK)
npm run dev:emulator   # the app against those emulators
```
