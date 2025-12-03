// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6ELok8A2sQ4juOLUyixfhFihaACOJH08",
  authDomain: "car-project-f2c8b.firebaseapp.com",
  projectId: "car-project-f2c8b",
  storageBucket: "car-project-f2c8b.firebasestorage.app",
  messagingSenderId: "327748701717",
  appId: "1:327748701717:web:c949b8c01623df126f481c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app