// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBdRPWeg25YHVUvkeW93TtG9hkteZthcbg",
  authDomain: "netflix-gpt-b6133.firebaseapp.com",
  projectId: "netflix-gpt-b6133",
  storageBucket: "netflix-gpt-b6133.firebasestorage.app",
  messagingSenderId: "41596732964",
  appId: "1:41596732964:web:85935d4aa3538bfe82bab1",
  measurementId: "G-TP0MF0CVQD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();