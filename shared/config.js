// =====================================================================
// Settings shared by every lecture's exercise. ECN4006 uses the same Firebase project as ECN6019.
// =====================================================================
window.BIASLAB_CONFIG = {
  firebase: {
    apiKey: "AIzaSyCpNCrha8Tx3EywmaKTq8uZ2QpEU-R_a6k",
    authDomain: "ecn6019.firebaseapp.com",
    databaseURL: "",
    projectId: "ecn6019",
    storageBucket: "ecn6019.firebasestorage.app",
    messagingSenderId: "256511732965",
    appId: "1:256511732965:web:586ad9967882e5acd2380c"
  },

  // Dashboard passcode (keeps students off the dashboard page; it is not real security).
  passcode: "ECN4006",

  // Module name shown on the pages.
  moduleName: "Introductory Mathematics for Economists II",

  // Data key prefix: this module's data lives under sessions/ECN4006-L1, sessions/ECN4006-L2, …
  rootPrefix: "ECN4006-"
};
