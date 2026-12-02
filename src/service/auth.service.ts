import { signInAnonymously } from "firebase/auth";

import type { User } from "firebase/auth";

import { auth } from "../config/firebase.config";

// ========================================
// AUTENTICACIÓN ANÓNIMA
// ========================================

let pendingSignIn: Promise<User> | null = null;

export async function authenticatePlayer(): Promise<User> {

  // Esperar la restauración de una sesión existente.

  await auth.authStateReady();

  // Reutilizar el usuario autenticado.

  if (auth.currentUser) {
    return auth.currentUser;
  }

  // Evitar autenticaciones simultáneas.

  if (!pendingSignIn) {

    pendingSignIn = signInAnonymously(auth)
      .then((credential) => credential.user)
      .finally(() => {
        pendingSignIn = null;
      });

  }

  return pendingSignIn;

}