import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA7JxJPXDKo12qWQEIIBJ-9pJ8dKYw-HHI",
  authDomain: "jeepwaze-81cee.firebaseapp.com",
  projectId: "jeepwaze-81cee",
  storageBucket: "jeepwaze-81cee.appspot.com",
  messagingSenderId: "1059417825097",
  appId: "1:1059417825097:web:30e7013754901c2c4e4498"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export services
export const auth = getAuth(app);
export const db = getFirestore(app);