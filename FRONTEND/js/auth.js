const LOGIN_API_URL = "http://localhost:3000/users/login";
const REGISTER_API_URL = "http://localhost:3000/users/register";

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("register-form")?.addEventListener("submit", registerUser);
    document.getElementById("login-form")?.addEventListener("submit", loginUser);

    document.querySelectorAll(".tab-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("is-active"));
            document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("is-active"));

            btn.classList.add("is-active");
            document.getElementById(`panel-${btn.dataset.tab}`).classList.add("is-active");
        });
    });
});

async function registerUser(event) {
    event.preventDefault();

    const fullName = document.getElementById("r-name").value.trim();
    const email = document.getElementById("r-email").value.trim();
    const password = document.getElementById("r-password").value;
    const gender = document.getElementById("r-gender").value;
    const university = document.getElementById("r-university").value.trim();

    const nameParts = fullName.split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ") || "-";

    if (!fullName || !email || !password || !university) {
        alert("Please fill full name, email, password and university.");
        return;
    }

    const response = await fetch(REGISTER_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            first_name: firstName,
            last_name: lastName,
            email: email,
            password: password,
            gender: gender,
            university_name: university
        })
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.message || "Registration failed.");
        return;
    }

    localStorage.setItem("dormioUser", JSON.stringify({
        user_id: data.user_id,
        first_name: firstName,
        last_name: lastName,
        email: email
    }));

    alert("Registration successful!");
    window.location.href = "index.html";
}

async function loginUser(event) {
    event.preventDefault();

    const email = document.getElementById("l-email").value.trim();

    const password = document.getElementById("l-password").value;

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    const response = await fetch(LOGIN_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: document.getElementById("l-password").value
        })
    });

    const data = await response.json();

    if (!response.ok) {
        alert(data.message || "Login failed.");
        return;
    }

    localStorage.setItem("dormioUser", JSON.stringify(data.user));

    alert("Login successful!");
    window.location.href = "index.html";
}