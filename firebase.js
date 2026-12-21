
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  // <script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyA8qV2DfDK2EF9NSwdOhr_VJ6vUrApQYkI",
    authDomain: "mely-diamond.firebaseapp.com",
    projectId: "mely-diamond",
    storageBucket: "mely-diamond.firebasestorage.app",
    messagingSenderId: "1009535979301",
    appId: "1:1009535979301:web:a2076acd874d1daf3794cc"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
</script>
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
