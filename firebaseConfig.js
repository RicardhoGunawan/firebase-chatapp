// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getReactNativePersistence,  initializeAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
import AsyncStorage from "@react-native-async-storage/async-storage";
import {getFirestore, collection} from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDB7XId-wLpF5SC5rAs6Zb-94-weCqfAMI",
  authDomain: "fir-chat-b6a39.firebaseapp.com",
  projectId: "fir-chat-b6a39",
  storageBucket: "fir-chat-b6a39.firebasestorage.app",
  messagingSenderId: "561427012646",
  appId: "1:561427012646:web:205e25bd00a3722da9dae7",
  measurementId: "G-MCEJF5VC4S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth =  initializeAuth(app,{
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);

export const userRef = collection(db,'users');
export const roomRef = collection(db,'rooms');