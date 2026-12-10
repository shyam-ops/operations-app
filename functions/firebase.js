import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "operations-project-40ef3.firebaseapp.com",
  projectId: "operations-project-40ef3",
  storageBucket: "operations-project-40ef3.firebasestorage.app",
  messagingSenderId: "204849093521",
  appId: "1:204849093521:web:d6bf5dc74992a55f14d830",
};

const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);
