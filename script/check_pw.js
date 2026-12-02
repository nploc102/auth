const pw = document.getElementById("pw");
const confirm_pw = document.getElementById("confirm-pw")

function validatePw() {
    if (pw.value !== confirm_pw.value) {
        confirm_pw.setCustomValidity("Password does not match.");
    } else {
        confirm_pw.setCustomValidity("");
    }
}

pw.addEventListener("input", validatePw);
confirm_pw.addEventListener("input", validatePw);