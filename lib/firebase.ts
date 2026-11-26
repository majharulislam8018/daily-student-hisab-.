
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAgyXmC0-9PhBApYt2JvYCe_E1LYh2R-hg",
  authDomain: "daily-student-hisab.firebaseapp.com",
  projectId: "daily-student-hisab",
  storageBucket: "daily-student-hisab.firebasestorage.app",
  messagingSenderId: "395100886513",
  appId: "1:395100886513:web:caeeba8dd7089077f4e050",
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
