// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_qOU77qMTRVGR2znJwPgctMQvtddFCqM",
  authDomain: "react-auth-d3791.firebaseapp.com",
  projectId: "react-auth-d3791",
  storageBucket: "react-auth-d3791.firebasestorage.app",
  messagingSenderId: "850910322248",
  appId: "1:850910322248:web:ef239ff0dbc9eff2de827d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);