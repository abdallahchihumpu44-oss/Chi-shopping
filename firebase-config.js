
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "project-80a05917-4ac3-4782-82a.firebaseapp.com",
  databaseURL: "https://project-80a05917-4ac3-4782-82a-default-rtdb.firebaseio.com",
  projectId: "project-80a05917-4ac3-4782-82a",
  storageBucket: "project-80a05917-4ac3-4782-82a.firebasestorage.app",
  messagingSenderId: "458064686705",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
