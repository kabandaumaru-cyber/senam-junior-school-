
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

// SENAM JUNIOR SCHOOL Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDIqAP6i0cDy5AYutot6QFcRh9Abef8zeA",
    authDomain: "senam-junior-school-a855f.firebaseapp.com",
    projectId: "senam-junior-school-a855f",
    storageBucket: "senam-junior-school-a855f.firebasestorage.app",
    messagingSenderId: "736339568224",
    appId: "1:736339568224:web:97a732479a28b8ff260505"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// Export services for use in other files
export { app, db, auth, storage };
