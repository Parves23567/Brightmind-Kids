// Firebase Client Configuration & Graceful Demo Mode Provider
export interface FirebaseConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
}

// Read from Vite environment variables
const envApiKey = import.meta.env.VITE_FIREBASE_API_KEY;
const envProjectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;

export const isFirebaseConfigured = Boolean(envApiKey && envProjectId);

export const firebaseStatus = {
  isConfigured: isFirebaseConfigured,
  mode: isFirebaseConfigured ? ('production' as const) : ('demo' as const),
  projectId: envProjectId || 'brightmind-kids-demo',
};

// Logging status in development
if (!isFirebaseConfigured) {
  // Graceful local demo mode
  console.info(
    '[BrightMind Kids] Running in Demo Mode: Firebase keys not detected in .env. Local storage and in-memory mocks active.'
  );
}
