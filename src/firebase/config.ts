'use client';

import { initializeApp, getApp, getApps, type FirebaseOptions } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// CONEXÃO DE PRODUÇÃO - NÂO ALTERAR
const firebaseConfig: FirebaseOptions = {
  projectId: "studio-9193802733-5dfb8",
  appId: "1:827058810021:web:25afa3283d51efeb90f14c",
  apiKey: "AIzaSyDmoA1fJoaxE2YI3Fk57AIkzfSgfqEbR58",
  authDomain: "studio-9193802733-5dfb8.firebaseapp.com",
  messagingSenderId: "827058810021",
  measurementId: ""
};


function createFirebaseApp(config: FirebaseOptions) {
  try {
    return getApp();
  } catch {
    return initializeApp(config);
  }
}

export const firebaseApp = createFirebaseApp(firebaseConfig);
export const db = getFirestore(firebaseApp);
export const storage = getStorage(firebaseApp);
