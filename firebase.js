// =============================
// FIREBASE CONFIG
// =============================
const firebaseConfig = {
    apiKey: "AIzaSyAukdrGUaooXIsVwRTVh6UiHFjSTQQ7UKw",
    authDomain: "crownd-by-kay.firebaseapp.com",
    projectId: "crownd-by-kay",
    storageBucket: "crownd-by-kay.appspot.com",
    messagingSenderId: "1060161552104",
    appId: "1:1060161552104:web:c8a6a9d0e94ed2a639135d"
};

// =============================
// INIT FIREBASE
// =============================
firebase.initializeApp(firebaseConfig);

// Services
const auth = firebase.auth();
const db = firebase.firestore();


// =============================
// REGISTER
// =============================
function register() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {

        const user = userCredential.user;

        // SAVE USER TO FIRESTORE
        return db.collection("users").doc(user.uid).set({
            name: name,
            email: email,
            createdAt: new Date()
        });

    })
    .then(() => {
        alert("Account created successfully!");
        window.location.href = "index.html";
    })
    .catch((error) => {
        alert(error.message);
    });
}


// =============================
// LOGIN
// =============================
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    auth.signInWithEmailAndPassword(email, password)
    .then(() => {
        alert("Login successful!");
        window.location.href = "index.html";
    })
    .catch((error) => {
        alert(error.message);
    });
}
// =============================
// LOGOUT
// =============================
function logout() {
    firebase.auth().signOut()
    .then(() => {
        alert("Logged out successfully!");

        // Stay on homepage
        window.location.href = "index.html";
    })
    .catch((error) => {
        alert(error.message);
    });
}


// =============================
// AUTH STATE
// =============================
firebase.auth().onAuthStateChanged((user) => {

    const profileContainer = document.getElementById("profileContainer");
    const cartContainer = document.getElementById("cartContainer");
    const authButtons = document.getElementById("authButtons");

    // safety check (prevents errors if elements not found)
    if (!profileContainer || !authButtons || !cartContainer) return;

    if (user) {

        console.log("User logged in:", user.email);

        // SHOW LOGGED IN UI
        profileContainer.style.display = "block";
        cartContainer.style.display = "flex";

        // HIDE AUTH BUTTONS
        authButtons.style.display = "none";

    } else {

        console.log("No user logged in");

        // HIDE LOGGED IN UI
        profileContainer.style.display = "none";
        cartContainer.style.display = "none";

        // SHOW AUTH BUTTONS
        authButtons.style.display = "flex";
    }

});
// ===========================================================
// RESET PASSWORD
function resetPassword() {

    const email = document.getElementById("resetEmail").value;

    auth.sendPasswordResetEmail(email)

    .then(() => {

        alert("Password reset email sent!");

    })

    .catch((error) => {

        alert(error.message);

    });

}
/*=============================================================*/
function facebookLogin(){

    const provider = new firebase.auth.FacebookAuthProvider();

    auth.signInWithPopup(provider)
    .then((result) => {

        alert("Facebook login successful!");

        window.location.href = "index.html";

    })
    .catch((error) => {
        alert(error.message);
    });

}
/*=============================================================*/
function googleLogin(){

    const provider = new firebase.auth.GoogleAuthProvider();

    auth.signInWithPopup(provider)
    .then((result) => {

        alert("Google login successful!");

        window.location.href = "index.html";

    })
    .catch((error) => {
        alert(error.message);
    });

}