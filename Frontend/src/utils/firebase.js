
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "project-df85a.firebaseapp.com",
  projectId: "project-df85a",
  storageBucket: "project-df85a.firebasestorage.app",
  messagingSenderId: "797858519121",
  appId: "1:797858519121:web:fc363760181965e6d90070"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()
provider.setCustomParameters({
  prompt: "select_account"
});


export {auth , provider}