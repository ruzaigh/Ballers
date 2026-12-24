// Values come from GitHub Actions secrets when deploying, and from .env.local (not committed)
// in development. They still end up in the published JavaScript, as every Firebase web app's
// do, so what protects the data is firestore.rules.
const projectConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// `npm run dev:emulator` runs against local Firebase emulators instead.
export const emulatorsEnabled = import.meta.env.VITE_FIREBASE_EMULATORS === 'true';

export const firebaseConfig = emulatorsEnabled
  ? { apiKey: 'demo', projectId: 'demo-ballers', appId: 'demo' }
  : projectConfig;

// Until the config is filled in, the app keeps working on localStorage with no login.
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
