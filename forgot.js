const form = document.getElementById("forgot-form");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");

const otpSection = document.getElementById("otp-section");
const otpInput = document.getElementById("otp");

const newPassword = document.getElementById("new-password");
const confirmPassword = document.getElementById("confirm-password");

const verifyButton = document.getElementById("verify-otp");

let generatedOTP;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
        message.textContent = "Please enter your email!";
        return;
    }

    // Generate OTP
    generatedOTP = Math.floor(1000 + Math.random() * 9000);

    // Demo OTP
    alert("Your Demo OTP is: " + generatedOTP);

    message.textContent = "OTP Generated Successfully!";
    otpSection.style.display = "block";

});

verifyButton.addEventListener("click", function() {

    const userOTP = otpInput.value.trim();

    if (userOTP !== String(generatedOTP)) {
        message.textContent = "Invalid OTP!";
        return;
    }

    if (newPassword.value.length < 6) {
        message.textContent =
            "Password must be at least 6 characters!";
        return;
    }
    if (newPassword.value === confirmPassword.value) {

    message.textContent = "Password Reset Successful!";

    setTimeout(function() {
        window.location.href = "index.html";
    }, 1500);

}
   

    message.textContent = "Password Reset Successful!";

});