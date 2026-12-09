// Firebase web configuration: replace every value with your own Firebase Web App config.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCNKuimVRXlKFy9OeKcbpFh5YHk_AY7zcM",
  authDomain: "cart-online-shopping.firebaseapp.com",
  projectId: "cart-online-shopping",
  storageBucket: "cart-online-shopping.firebasestorage.app",
  messagingSenderId: "837676460446",
  appId: "1:837676460446:web:9ef40064892efd93548e8f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
