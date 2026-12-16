import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyD9yzA_w77yhKvcmG-MbgcdR6ZuplG0BUA',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'sabihuddin.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'sabihuddin',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'sabihuddin.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1010841242450',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1010841242450:web:e2b995cc7f65cb743cc88b',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-L6TLFVWRKD',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export let analytics = null;
if (typeof window !== 'undefined') {
  isAnalyticsSupported()
    .then((supported) => {
      if (supported) analytics = getAnalytics(app);
    })
    .catch(() => {});
}
