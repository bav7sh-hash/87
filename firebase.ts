import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDVlZeLKp8gOoOjSO-39jI6LATXJaFy2FU",
  authDomain: "cake-login-3ecda.firebaseapp.com",
  projectId:"cake-login-3ecda",
  storageBucket: "cake-login-3ecda.firebasestorage.app",
  messagingSenderId:"251766781090",
  appId: "1:251766781090:web:bde3d677672c0c8ede93fb"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
