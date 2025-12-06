import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5uUe54TJWPLsE1RWblUPq8RIKnFfkW3E",
  authDomain: "cloudupn.firebaseapp.com",
  projectId: "cloudupn",
  storageBucket: "cloudupn.firebasestorage.app",
  messagingSenderId: "22969341088",
  appId: "1:22969341088:web:fbb6897c411aa4f77ca5c5"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
