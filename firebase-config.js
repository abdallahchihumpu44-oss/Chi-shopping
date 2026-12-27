
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyAzw05OYsRyR-1Q0_PyKlpfTd-t5NpGDd0",
authDomain: "project-80a05917-4ac3-4782-82a.firebaseapp.com",
databaseURL: "https://project-80a05917-4ac3-4782-82a-default-rtdb.firebaseio.com",
projectId: "project-80a05917-4ac3-4782-82a",
storageBucket: "project-80a05917-4ac3-4782-82a.firebasestorage.app",
messagingSenderId: "458064686705",
appId: "1:458064686705:web:aad781be93f3e18eeeb5d0",
measurementId: "G-PL182CJF1R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);,
  authDomain: "project-80a05917-4ac3-4782-82a.firebaseapp.com",
  databaseURL: "https://project-80a05917-4ac3-4782-82a-default-rtdb.firebaseio.com",
  projectId: "project-80a05917-4ac3-4782-82a",
  storageBucket: "project-80a05917-4ac3-4782-82a.firebasestorage.app",
  messagingSenderId: "458064686705",
  appId: "1:458064686705:web:aad781be93f3e18eeeb5d0",
  measurementId: "G-PL182CJF1R"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
