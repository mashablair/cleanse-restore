/**
 * Firebase web app config (safe to commit — placeholders only).
 *
 * Setup: copy this file to `firebase-config.local.ts` in this folder
 * (that file is gitignored) and replace with your real values from
 * Firebase console → Project settings → Your apps.
 */
import type { FirebaseOptions } from 'firebase/app';

export const firebaseConfig: FirebaseOptions = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT.firebasestorage.app',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};
