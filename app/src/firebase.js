
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getFunctions } from "firebase/functions";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC13Z1ZS5hgKbPgLHb8MsokIiIA1cXmwzI",
  authDomain: "wattcheck-f8138.firebaseapp.com",
  projectId: "wattcheck-f8138",
  storageBucket: "wattcheck-f8138.firebasestorage.app",
  messagingSenderId: "517369263555",
  appId: "1:517369263555:web:8dfaa8c4e5af9e6f89f976",
  measurementId: "G-B7CGR3340F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app);

export { app, analytics, auth, db, storage, functions };
