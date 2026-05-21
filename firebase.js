import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCA4xl84fe0bjnDC8keYqW8bVCGojZdzW0",
  authDomain: "nova-salud-b43e1.firebaseapp.com",
  projectId: "nova-salud-b43e1",
  storageBucket: "nova-salud-b43e1.firebasestorage.app",
  messagingSenderId: "127774035854",
  appId: "1:127774035854:web:d6436e37e7da8936519edf"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
export {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
};