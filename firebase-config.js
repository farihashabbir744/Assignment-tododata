<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCyn2vOSx8o-Xt8tpNZsM4mvuOxhkTeP3M",
    authDomain: "assignment-tododata.firebaseapp.com",
    projectId: "assignment-tododata",
    storageBucket: "assignment-tododata.firebasestorage.app",
    messagingSenderId: "279095548771",
    appId: "1:279095548771:web:3ac66ceb9e342800a3d156",
    measurementId: "G-ZN8DW9Z3GN"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>