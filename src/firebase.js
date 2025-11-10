// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCvZy63R3ZuWNDkDwm36QSLsq86FfPA_sk",
  authDomain: "line-clone-e381a.firebaseapp.com",
  projectId: "line-clone-e381a",
  storageBucket: "line-clone-e381a.firebasestorage.app",
  messagingSenderId: "32847507607",
  appId: "1:32847507607:web:d052b82beb7af5df6df9d2"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

// const db = firebaseApp.firestore();
const db = getFirestore(firebaseApp);

const auth = getAuth(firebaseApp);

const provider = new GoogleAuthProvider();

export{db, auth, provider}