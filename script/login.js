
// GET HTML ELEMENTS

const loginForm = document.getElementById("login-form");

const username = document.getElementById("username");

const password = document.getElementById("password");

const togglePassword =
    document.getElementById("toggle-password");

const message = document.getElementById("message");


// SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "Hide";

    } else {

        password.type = "password";
        togglePassword.textContent = "Show";

    }

});


// LOGIN FORM VALIDATION

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const user = username.value.trim();
    const pass = password.value.trim();

    if (user === "" || pass === "") {

        message.textContent =
            "Please enter your username and password.";

        message.style.color = "red";

        return;
    }

    message.textContent =
        "Login form validated. Authentication is not configured yet.";

    message.style.color = "#0863bd";

});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
