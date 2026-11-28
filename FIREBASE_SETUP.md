# Firebase Setup Documentation — BrightMind Kids

This project is built to run smoothly in **Demo Mode** out of the box using local storage and in-memory services. When you are ready to connect a real Firebase project for multi-device cloud synchronization, follow these steps.

---

## 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and name it `brightmind-kids`.
3. Enable or disable Google Analytics according to your preference and create the project.

---

## 2. Enable Firebase Services

### A. Authentication
- Go to **Build > Authentication** in the Firebase console.
- Enable **Email/Password** and **Anonymous** sign-in (for guest child sessions).

### B. Cloud Firestore Database
- Go to **Build > Firestore Database**.
- Click **Create Database**.
- Start in production mode.
- In the **Rules** tab, paste the contents of `firestore.rules` located in the root of this project.

### C. Firebase Storage
- Go to **Build > Storage**.
- Click **Get Started** to enable asset and audio storage.

---

## 3. Configure Local Environment Variables
Create a file named `.env` in the root directory (copy from `.env.example`):

```bash
VITE_FIREBASE_API_KEY="your-api-key-here"
VITE_FIREBASE_AUTH_DOMAIN="brightmind-kids.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="brightmind-kids"
VITE_FIREBASE_STORAGE_BUCKET="brightmind-kids.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="123456789"
VITE_FIREBASE_APP_ID="1:123456789:web:abcdef"
```

Once saved, restart the Vite server (`npm run dev`). The application will automatically detect the keys, transition from **Demo Mode** to **Cloud Mode**, and persist all child data securely in Cloud Firestore!
