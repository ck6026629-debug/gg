// Front-end demonstration only. Real account creation, login and OTP delivery
// must be implemented securely on a server; never generate/verify OTP in browser.

const form = document.getElementById("auth");
const title = document.getElementById("title");
const nameField = document.getElementById("namefield");
const passwordField = document.getElementById("password-field");
const otpField = document.getElementById("otp-field");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const otpInput = document.getElementById("otp");

const submitButton = document.getElementById("sin");
const modeButton = document.getElementById("sup");
const message = document.getElementById("message");
const forgotLink = document.getElementById("forgot-link");

let mode = "signup";
let otpStep = false;
let demoOtp = null;

function showMessage(text, type = "info") {
    message.textContent = text;
    message.className = `message ${type}`;
}

function setMode(nextMode) {
    mode = nextMode;
    otpStep = false;
    demoOtp = null;
    form.reset();
    otpField.classList.add("is-hidden");
    passwordField.classList.remove("is-hidden");
    message.textContent = "";

    const isSignup = mode === "signup";
    title.textContent = isSignup ? "Sign Up" : "Login";
    submitButton.textContent = isSignup ? "Create Account" : "Login";
    modeButton.textContent = isSignup ? "Login" : "Sign Up";
    nameField.classList.toggle("is-hidden", !isSignup);
    nameInput.required = isSignup;
    passwordInput.required = true;
    otpInput.required = false;
    passwordInput.autocomplete = isSignup ? "new-password" : "current-password";
}

modeButton.addEventListener("click", () => {
    setMode(mode === "signup" ? "login" : "signup");
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage("");

    if (!form.reportValidity()) return;

    if (mode === "signup" && !otpStep) {
        // Demo only: this OTP is generated in the browser and is not secure.
        demoOtp = String(Math.floor(10000 + Math.random() * 90000));
        otpStep = true;
        otpField.classList.remove("is-hidden");
        passwordField.classList.add("is-hidden");
        passwordInput.required = false;
        otpInput.required = true;
        otpInput.focus();
        submitButton.textContent = "Verify OTP";
        showMessage(`Demo OTP: ${demoOtp}. In a real app, send this from a secure server.`, "info");
        return;
    }

    if (mode === "signup" && otpStep) {
        if (otpInput.value.trim() !== demoOtp) {
            showMessage("Invalid OTP. Please try again.", "error");
            return;
        }
        showMessage("OTP verified. Sign-up demo completed successfully.", "success");
        return;
    }

    // No backend is connected, so credentials cannot be authenticated yet.
    showMessage("Login form is working, but authentication needs a backend.", "info");
});

// forgotLink.addEventListener("click", function(event) {
//     event.preventDefault();

//     const email = prompt("Enter your registered Email ID:");

//     if (!email) {
//         alert("Please enter your Email ID!");
//         return;
//     }
//     const otp = Math.floor(1000 + Math.random() * 9000);

//     alert("Your Demo OTP is: " + otp);
//     const userOtp = prompt("Enter OTP:");

//     if (userOtp !== String(otp)) {
//         alert("Invalid OTP!");
//         return;
//     }
//     const newPassword = prompt("Enter New Password:");

//     if (!newPassword || newPassword.length < 6) {
//         alert("Password must be at least 6 characters!");
//         return;
//     }
//     const confirmPassword = prompt("Confirm New Password:");

//     if (newPassword === confirmPassword) {
//         alert("Password Reset Successful!");
//     } else {
//         alert("Password does not match!");
//     }
//});

