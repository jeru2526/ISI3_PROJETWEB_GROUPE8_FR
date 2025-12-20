function Password() {
    const input = document.getElementById("password");
    const eye = document.getElementById("Eye");

    if (input.type === "password") {
        eye.classList.remove("fa-eye");
        eye.classList.add("fa-eye-slash");
    } else {
        eye.classList.remove("fa-eye-slash");
        eye.classList.add("fa-eye");
    }
}