// Paste the values from Firebase console → Project settings → Your apps → Web app.
// These identify the project and are safe to commit: access to data is controlled
// by firestore.rules, not by keeping this secret.
const projectConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  appId: '',
};

// `npm run dev:emulator` runs against local Firebase emulators instead.
export const emulatorsEnabled = import.meta.env.VITE_FIREBASE_EMULATORS === 'true';

export const firebaseConfig = emulatorsEnabled
  ? { apiKey: 'demo', projectId: 'demo-ballers', appId: 'demo' }
  : projectConfig;

// Until the config is filled in, the app keeps working on localStorage with no login.
export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
