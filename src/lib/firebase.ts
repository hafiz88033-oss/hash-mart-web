import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCmoxGFM2SJHVCnnE65qKNlcxe3f31Veo4",
  authDomain: "hashmart-7a826.firebaseapp.com",
  projectId: "hashmart-7a826",
  storageBucket: "hashmart-7a826.firebasestorage.app",
  messagingSenderId: "5906785796",
  appId: "1:5906785796:web:8bcd23e731d33e4190b751",
  measurementId: "G-SV6ZXVQKR2"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
