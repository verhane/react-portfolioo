import React from "react";
    // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from 'firebase/auth'
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-librarie
import { getFirestore } from "firebase/firestore"; 

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBUF5bulb_gy2vpjjIUOdsw2Dl2IZAXWLk",
  authDomain: "e-commerce-website-ac73e.firebaseapp.com",
  projectId: "e-commerce-website-ac73e",
  storageBucket: "e-commerce-website-ac73e.firebasestorage.app",
  messagingSenderId: "19319684940",
  appId: "1:19319684940:web:999732378f9464b4a6d9e9",
  measurementId: "G-25TSREGSBB",
 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app)
export const db = getFirestore(app);


