import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCO068KOTKyvet3ENoL-ark2m94OP3vLvY",
  authDomain: "operations-project-40ef3.firebaseapp.com",
  projectId: "operations-project-40ef3",
  storageBucket: "operations-project-40ef3.firebasestorage.app",
  messagingSenderId: "204849093521",
  appId: "1:204849093521:web:d6bf5dc74992a55f14d830",
  measurementId: "G-8F2W1D93PF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
}); // This creates your Firebase Authentication service.
//You can then do things like:
// signInWithEmailAndPassword(auth, email, password)
// and: createUserWithEmailAndPassword(auth, email, password)
export const storage = getStorage(app);
