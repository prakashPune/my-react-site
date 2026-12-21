
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyACYlMGcRYc7fZhc-vixvLruVSH1ddZDas",
  authDomain: "friend5858.firebaseapp.com",
  projectId: "friend5858",
  storageBucket: "friend5858.firebasestorage.app",
  messagingSenderId: "135203671717",
  appId: "1:135203671717:web:4a626c9664d95fe171474c",
  measurementId: "G-4EF5CQQ09G"
};

// // Initialize Firebase
// const analytics = getAnalytics(app);


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const authReady = signInAnonymously(auth);
