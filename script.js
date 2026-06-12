// ---------------- REGISTER ----------------

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const username = document.getElementById("registerUsername").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Confirm Password Check
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const user = {
            username: username,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful!");
        window.location.href = "index.html";
    });
}

// ---------------- LOGIN ----------------

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            email === savedUser.email &&
            password === savedUser.password
        ) {
            localStorage.setItem("loggedInUser", savedUser.username);
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Email or Password!");
        }
    });
}

// ---------------- DASHBOARD ----------------

const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {
    const username = localStorage.getItem("loggedInUser");

    if (username) {
        welcomeUser.innerText = "Welcome, " + username + " 👋";
    } else {
        window.location.href = "index.html";
    }
}

// ---------------- LOGOUT ----------------

function logout() {
    localStorage.removeItem("loggedInUser");
    alert("Logged Out Successfully!");
    window.location.href = "index.html";
}