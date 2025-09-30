// Firebase configuration for audio storage
// To use this, you need to:
// 1. Install Firebase SDK: npm install firebase
// 2. Create a Firebase project at https://console.firebase.google.com
// 3. Enable Storage in your Firebase project
// 4. Replace the config below with your project's config

// Optional Firebase imports - only if Firebase is installed
let initializeApp: any;
let getStorage: any;

try {
  const firebaseApp = require('firebase/app');
  const firebaseStorage = require('firebase/storage');
  initializeApp = firebaseApp.initializeApp;
  getStorage = firebaseStorage.getStorage;
} catch (error) {
  console.log('Firebase SDK not installed. Run "npm install firebase" to enable Firebase Storage.');
}

// Your Firebase config (replace with your actual config)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

// Initialize Firebase (only if SDK is available)
let app: any = null;
let storage: any = null;

if (initializeApp && getStorage) {
  try {
    app = initializeApp(firebaseConfig);
    storage = getStorage(app);
  } catch (error) {
    console.error('Firebase initialization error:', error);
  }
}

export { storage };
export default app;