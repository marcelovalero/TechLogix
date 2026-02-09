import { initializeApp, getApp, getApps, type FirebaseOptions } from 'firebase/app';

const firebaseConfig: FirebaseOptions = {
  apiKey: "SUA_API_KEY", // Placeholder até o Plano Blaze
  authDomain: "berton-os.firebaseapp.com",
  projectId: "berton-os",
  storageBucket: "berton-os.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:12345:web:abcde"
};

function createFirebaseApp(config: FirebaseOptions) {
  try {
    return getApp();
  } catch {
    return initializeApp(config);
  }
}

export const firebaseApp = createFirebaseApp(firebaseConfig);
