'use client';

import React, { useMemo, type ReactNode, useEffect, useState, useRef } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from './non-blocking-login';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const firebaseServices = useMemo(() => {
    return initializeFirebase();
  }, []); 

  const hasAttemptedLogin = useRef(false);

  useEffect(() => {
    if (firebaseServices.auth && !hasAttemptedLogin.current) {
      const auth = getAuth();
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (!user && !hasAttemptedLogin.current) {
          // Only attempt anonymous sign-in on the initial load if no user is found.
          initiateAnonymousSignIn(auth);
          hasAttemptedLogin.current = true; 
        } else {
          // If there is a user (or we've already tried), mark as attempted.
          hasAttemptedLogin.current = true;
        }
        // We only want this to run once to check the initial state.
        unsubscribe();
      });
      return () => unsubscribe();
    }
  }, [firebaseServices.auth]);

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
