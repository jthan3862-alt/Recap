// =======================
// User Accounts
// =======================
const users = {
    "Dhanu": "Dhanu@2003",
    "Pav": "Pav@2003",
    "Tamil": "Tamil@2003"
};

// =======================
// Start Dates
// =======================
const startDates = {
    "Dhanu": "2025-03-19",
    "Pav": "2025-03-19",
    "Tamil": "2026-05-01"
};

let attempts = 0;

// =======================
// Login Function
// =======================
function login() {

    const nameBox = document.getElementById("name");
    const passwordBox = document.getElementById("password");

    if (!nameBox || !passwordBox) {
        return;
    }

    const name = nameBox.value.trim();
    const password = passwordBox.value;

    if (users[name] && users[name] === password) {

        localStorage.setItem("friendName", name);

        window.location.href = "home.html";

    } else {

        attempts++;

        alert("Wrong name or password!");

        if (attempts >= 3) {
            alert("Too many attempts!");
        }
    }
}

// =======================
// Home Page
// =======================
window.addEventListener("DOMContentLoaded", function () {

    const user = localStorage.getItem("friendName");

    // =======================
    // Welcome Text
    // =======================
    const welcome = document.getElementById("welcome");

    if (user && welcome) {
        welcome.textContent = "Welcome " + user + " ❤️";
    }

    // =======================
    // Days Counter
    // =======================
    const dayBox = document.querySelector(".num");

    if (user && dayBox && startDates[user]) {

        const startDate = new Date(startDates[user]);
        const today = new Date();

        const diffTime = today - startDate;
        const days = Math.floor(
            diffTime / (1000 * 60 * 60 * 24)
        );

        dayBox.textContent = days;
    }
});