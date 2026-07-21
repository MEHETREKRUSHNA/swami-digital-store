// Firebase App Import
import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";


// Firestore Import
import { getFirestore } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// Authentication Import
import { getAuth } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";



// Firebase Configuration

const firebaseConfig = {

apiKey: "AIzaSyC9K6QBtRs-iGT3LZ4zq-xfdB3usIuLWSE",

authDomain: "swami-digital-store.firebaseapp.com",

projectId: "swami-digital-store",

storageBucket: "swami-digital-store.firebasestorage.app",

messagingSenderId: "848010783335",

appId: "1:848010783335:web:259ff08809a9fd4c1d82c2"

};



// Initialize Firebase

const app = initializeApp(firebaseConfig);



// Firestore Database

export const db = getFirestore(app);



// Firebase Authentication

export const auth = getAuth(app);


