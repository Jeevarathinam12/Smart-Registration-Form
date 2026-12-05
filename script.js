
let form = document.getElementById("form");
let name = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let bio = document.getElementById("bio");
let wordcounter = document.getElementById("wordcounter");
let btn = document.getElementById("btn");

// Initially errors hidden
let submitted = false;

// Create error messages
function createError(input) {
    let error = document.createElement("small");
    error.style.color = "red";
    error.style.display = "block";
    input.parentElement.appendChild(error);
    return error;
}

let nameError = createError(name);
let emailError = createError(email);
let passwordError = createError(password);


// Name validation
function validateName() {
    if (name.value.trim() === "") {
        nameError.innerHTML = "Name is required";
        return false;
    } else {
        nameError.innerHTML = "";
        return true;
    }
}


// Email validation
function validateEmail() {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        emailError.innerHTML = "Email is required";
        return false;
    } else if (!pattern.test(email.value.trim())) {
        emailError.innerHTML = "Invalid email format";
        return false;
    } else {
        emailError.innerHTML = "";
        return true;
    }
}


// Password validation
function validatePassword() {
    if (password.value.length < 6) {
        passwordError.innerHTML =
            "Password must contain at least 6 characters";
        return false;
    } else {
        passwordError.innerHTML = "";
        return true;
    }
}


// Check all fields
function checkForm() {
    let a = validateName();
    let b = validateEmail();
    let c = validatePassword();

    return a && b && c;
}


// Button validation without showing errors
function updateButton() {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let a = name.value.trim() !== "";
    let b = pattern.test(email.value.trim());
    let c = password.value.length >= 6;

    btn.disabled = !(a && b && c);
}


// Real-time input events
name.addEventListener("input", function () {
    if (submitted) {
        validateName();
    }
    updateButton();
});

email.addEventListener("input", function () {
    if (submitted) {
        validateEmail();
    }
    updateButton();
});

password.addEventListener("input", function () {
    if (submitted) {
        validatePassword();
    }
    updateButton();
});


// Bio character counter
bio.addEventListener("input", function () {
    wordcounter.innerHTML =
        `${bio.value.length}/200 characters`;
});


// Submit event
form.addEventListener("submit", function (event) {
    event.preventDefault();

    submitted = true;

    let valid = checkForm();

    if (valid) {
        alert("Registration Successful!");

        form.reset();

        submitted = false;

        nameError.innerHTML = "";
        emailError.innerHTML = "";
        passwordError.innerHTML = "";

        wordcounter.innerHTML = "0/200 characters";

        updateButton();
    }
});


// Initial setup
btn.disabled = false;
wordcounter.innerHTML = "0/200 characters";
