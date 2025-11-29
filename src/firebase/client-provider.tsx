'use client';

import {
  type FirebaseApp,
  type FirebaseOptions,
  getApps,
  initializeApp,
} from 'firebase/app';
import {
  Auth,
  getAuth,
  connectAuthEmulator,
} from 'firebase/auth';
import {
  Firestore,
  getFirestore,
  connectFirestoreEmulator,
} from 'firebase/firestore';
import { ReactNode, useMemo } from 'react';
import { firebaseConfig } from './config';
import { FirebaseProvider } from './provider';

interface FirebaseContextValue {
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

function initializeFirebase(
  config: FirebaseOptions
): FirebaseContextValue {
  const apps = getApps();
  const app = apps.length > 0 ? apps[0] : initializeApp(config);

  const auth = getAuth(app);
  const firestore = getFirestore(app);

  if (process.env.NODE_ENV === 'development') {
    try {
      console.log('Using Firebase Emulators');
      connectAuthEmulator(auth, 'http://127.0.0.1:9099', {
        disableWarnings: true,
      });
      connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
    } catch (e) {
      // Emulators are probably not running
    }
  }

  return { app, auth, firestore };
}

export function FirebaseClientProvider({ children }: { children: ReactNode }) {

  const { app, auth, firestore } = useMemo(
    () => initializeFirebase(firebaseConfig),
    []
  );

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
}
