import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBN6t9medwftXiC78g3XFG04QTO4UGacqs",
  authDomain: "pitchcraftpro-8451e.firebaseapp.com",
  projectId: "pitchcraftpro-8451e",
  storageBucket: "pitchcraftpro-8451e.appspot.com", // ✅ corrected
  messagingSenderId: "148055811157",
  appId: "1:148055811157:web:49f6531a4a927edb1d60dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("Firebase initialized:", app.name);
console.log("Auth object:", auth);

// Optional debug logs
console.log("Firebase initialized:", app.name);
console.log("Auth object:", auth);
