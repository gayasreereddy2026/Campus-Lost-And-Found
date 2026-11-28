
// TrackIT - Authentication JavaScript

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const API_URL = "http://localhost:5000/api/auth";

// REGISTER
if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const message = document.getElementById("registerMessage");

        const userData = {
            name: registerForm.querySelector('[name="name"]').value.trim(),
            studentId: registerForm.querySelector('[name="studentId"]').value.trim(),
            email: registerForm.querySelector('[name="email"]').value.trim(),
            department: registerForm.querySelector('[name="department"]').value,
            password: registerForm.querySelector('[name="password"]').value
        };

        const confirmPassword =
            registerForm.querySelector('[name="confirmPassword"]').value;

        if (userData.password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            return;
        }

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            message.textContent = data.message;

            if (response.ok) {
                registerForm.reset();
                message.textContent =
                    "Registration successful! Please log in.";
            }

        } catch (error) {
            console.error("Registration error:", error);
            message.textContent = "Unable to connect to the server.";
        }
    });
}

// LOGIN
if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const message = document.getElementById("loginMessage");

        const userData = {
            email: loginForm.querySelector('[name="email"]').value.trim(),
            password: loginForm.querySelector('[name="password"]').value
        };

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (!response.ok) {
                message.textContent = data.message || "Login failed.";
                return;
            }

            localStorage.setItem("trackitToken", data.token);
            localStorage.setItem("trackitUserName", data.name);

            message.textContent = "Login successful!";

            window.location.href = "dashboard.html";

        } catch (error) {
            console.error("Login error:", error);
            message.textContent = "Unable to connect to the server.";
        }
    });
}
