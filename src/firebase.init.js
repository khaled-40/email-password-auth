// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrDU0WQhqEwXfVWUgJZT-QIGp1p9aY9Ds",
  authDomain: "email-password-auth-514e2.firebaseapp.com",
  projectId: "email-password-auth-514e2",
  storageBucket: "email-password-auth-514e2.firebasestorage.app",
  messagingSenderId: "412063380351",
  appId: "1:412063380351:web:30cfe74bd349b2e970a04a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);