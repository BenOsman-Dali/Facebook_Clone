import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBLVaHhw6DORdxYDQUpbO1ngEsTbzgO49Y",
  authDomain: "facebookclone-f9d23.firebaseapp.com",
  projectId: "facebookclone-f9d23",
  storageBucket: "facebookclone-f9d23.firebasestorage.app",
  messagingSenderId: "806296193229",
  appId: "1:806296193229:web:b1eee4b94f773561008184",
  measurementId: "G-MT9DE64WDW"
};
const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
export { auth, provider };
export default db;