let form = document.getElementById("form");
let nameInput = document.getElementById("name");
let email = document.getElementById("email");
let password = document.getElementById("password");
let bio = document.getElementById("bio");
let wordcounter = document.getElementById("wordcounter");


function createError(input) {
    let error = document.createElement("small");
    error.style.color = "red";
    error.style.display = "block";
    error.style.marginTop = "6px";
    input.parentElement.appendChild(error);
    return error;
}

let nameError = createError(nameInput);
let emailError = createError(email);
let passwordError = createError(password);

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Name validation
function validateName() {
    if (nameInput.value.trim() === "") {
        nameError.innerHTML = "Name is required";
        return false;
    }
    nameError.innerHTML = "";
    return true;
}

// Email validation
function validateEmail() {
    if (email.value.trim() === "") {
        emailError.innerHTML = "Email is required";
        return false;
    } else if (!emailPattern.test(email.value.trim())) {
        emailError.innerHTML = "Invalid email format";
        return false;
    }
    emailError.innerHTML = "";
    return true;
}

// Password validation
function validatePassword() {
    if (password.value === "") {
        passwordError.innerHTML = "Password is required";
        return false;
    } else if (password.value.length < 6) {
        passwordError.innerHTML = "Password must contain at least 6 characters";
        return false;
    }
    passwordError.innerHTML = "";
    return true;
}

let touched = { name: false, email: false, password: false };

nameInput.addEventListener("input", function () {
    if (touched.name) validateName();
});

email.addEventListener("input", function () {
    if (touched.email) validateEmail();
});

password.addEventListener("input", function () {
    if (touched.password) validatePassword();
});

nameInput.addEventListener("blur", function () {
    touched.name = true;
    validateName();
});

email.addEventListener("blur", function () {
    touched.email = true;
    validateEmail();
});

password.addEventListener("blur", function () {
    touched.password = true;
    validatePassword();
});

bio.addEventListener("input", function () {
    wordcounter.innerHTML = `${bio.value.length}/200 characters`;
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    touched.name = true;
    touched.email = true;
    touched.password = true;

    let a = validateName();
    let b = validateEmail();
    let c = validatePassword();

    if (a && b && c) {
        alert("Registration Successful!");

        form.reset();

        touched.name = false;
        touched.email = false;
        touched.password = false;

        nameError.innerHTML = "";
        emailError.innerHTML = "";
        passwordError.innerHTML = "";

        wordcounter.innerHTML = "0/200 characters";
    }
});

wordcounter.innerHTML = "0/200 characters";