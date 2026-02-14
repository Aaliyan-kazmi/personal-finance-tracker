import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDTVkMg9Hb_27LLq3HWrEjclliIdr3Z6vk",
  authDomain: "personal-finance-tracker-c1747.firebaseapp.com",
  projectId: "personal-finance-tracker-c1747",
  storageBucket: "personal-finance-tracker-c1747.firebasestorage.app",
  messagingSenderId: "619782137421",
  appId: "1:619782137421:web:113eb79e1d24ae122fde04",
  measurementId: "G-2TMHD52YMS",
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth()
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)
