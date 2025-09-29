import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDuRNu0y3_cBfj0dmA_SHAfYRBi7os368w",
  authDomain: "salinka-project.firebaseapp.com",
  projectId: "salinka-project",
  storageBucket: "salinka-project.firebasestorage.app",
  messagingSenderId: "104056670171",
  appId: "1:104056670171:web:29b2a38c34b8039fc249fe",
  measurementId: "G-T3XCWL5B2G",
};
export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
