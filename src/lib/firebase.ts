// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD2LY7Ih7UlGuQ2gNJrGgRz1m0LbqwMgmg",
  authDomain: "codeplus-b9a4f.firebaseapp.com",
  projectId: "codeplus-b9a4f",
  storageBucket: "codeplus-b9a4f.firebasestorage.app",
  messagingSenderId: "871294156224",
  appId: "1:871294156224:web:c5eb34931ac9f96d3e9c25",
  measurementId: "G-34W7QHJXRN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
