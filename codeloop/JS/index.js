document.addEventListener("DOMContentLoaded", () => {
    // Sections
    const loginSection = document.getElementById("login-section");
    const registerSection = document.getElementById("register-section");

    // Switch links
    const goToRegister = document.getElementById("go-to-register");
    const goToLogin = document.getElementById("go-to-login");

    // Forms
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");

    // Switch to register
    goToRegister.addEventListener("click", (e) => {
        e.preventDefault();
        loginSection.style.display = "none";
        registerSection.style.display = "flex";
    });

    // Switch back to login
    goToLogin.addEventListener("click", (e) => {
        e.preventDefault();
        registerSection.style.display = "none";
        loginSection.style.display = "flex";
    });

    // Handle registration
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("register-email").value.trim();
        const username = document.getElementById("register-username").value.trim();
        const password = document.getElementById("register-password").value.trim();

        if (!email || !username || !password) {
            alert("Please fill out all fields!");
            return;
        }

        localStorage.setItem("email", email);
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);

        alert("Account created successfully!");
        registerSection.style.display = "none";
        loginSection.style.display = "flex";
    });

    // Handle login
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const loginEmail = document.getElementById("login-email").value.trim();
        const loginPassword = document.getElementById("login-password").value.trim();
        const storedEmail = localStorage.getItem("email");
        const storedPassword = localStorage.getItem("password");

        if (loginEmail === storedEmail && loginPassword === storedPassword) {
            alert("Login successful!");
            window.location.href = "home.html";
        } else {
            alert("Incorrect email or password!");
        }
    });
});
