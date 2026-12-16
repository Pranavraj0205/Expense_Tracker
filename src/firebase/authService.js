import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup,
  signOut, sendPasswordResetEmail, updateProfile, onAuthStateChanged,
} from 'firebase/auth';
import { auth, googleProvider } from './firebaseConfig';

const MESSAGES = {
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Incorrect password. Try again or reset it.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/email-already-in-use': 'An account with this email already exists. Sign in instead.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a moment and try again.',
  'auth/popup-closed-by-user': 'Google sign-in was closed before it finished.',
  'auth/network-request-failed': 'Network error. Check your connection and retry.',
};
export const friendlyError = (e) => MESSAGES[e?.code] || 'Something went wrong. Please try again.';

export const toUser = (u) =>
  u ? { uid: u.uid, name: u.displayName || '', email: u.email || '', photo: u.photoURL || '' } : null;

export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  if (name) await updateProfile(user, { displayName: name });
  return toUser(user);
}
export async function login(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return toUser(user);
}
export async function loginWithGoogle() {
  const { user } = await signInWithPopup(auth, googleProvider);
  return toUser(user);
}
export const logout = () => signOut(auth);
export const resetPassword = (email) => sendPasswordResetEmail(auth, email);
export const listenToAuth = (onUser, onError) =>
  onAuthStateChanged(auth, (u) => onUser(toUser(u)), onError);
