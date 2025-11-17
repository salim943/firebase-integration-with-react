// Import only the specific services you need from Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "your_apiKey",

  authDomain: "your_authDomain",

  databaseURL: "your_databaseURL",

  projectId: "your_projectId",

  storageBucket: "your_storageBucket",

  messagingSenderId: "your_messagingSenderId",

  appId: "your_appId",

  measurementId: "your_measurementId"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

