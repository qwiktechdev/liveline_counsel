import { initializeApp } from "firebase/app";
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';
import { getStorage, FirebaseStorage } from 'firebase/storage';

let isFirebaseInitialized = false;

const firebaseConfig = {
  apiKey: "AIzaSyC9SGSRPFjFohHfhWWX4GaRJ0UZIFXbOY4",
  authDomain: "lifeline-counsel-877c2.firebaseapp.com",
  projectId: "lifeline-counsel-877c2",
  storageBucket: "lifeline-counsel-877c2.firebasestorage.app",
  messagingSenderId: "166828352276",
  appId: "1:166828352276:web:db5eec2b1243d03dd09801",
};

let database: Firestore;
let auth: Auth;
let storage: FirebaseStorage;

const initializeFirebase = () => {
  if (!isFirebaseInitialized) {
    const app = initializeApp(firebaseConfig);
    database = getFirestore(app);
    auth = getAuth(app);
    storage = getStorage(app);
    isFirebaseInitialized = true;
  }
};

initializeFirebase();

export { auth, database, storage };
