import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config (from Project Settings)
const firebaseConfig = {
  apiKey: "AIzaSyA49w8Lfr7S002S5zev7-HB45Gk307khD8",
  authDomain: "airportluggagestorage-77cab.firebaseapp.com",
  projectId: "airportluggagestorage-77cab",
  storageBucket: "airportluggagestorage-77cab.firebasestorage.app",
  messagingSenderId: "331487128804",
  appId: "1:331487128804:web:672fa4d4f88c629484d0f1",
  measurementId: "G-5VXER8SH0C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);