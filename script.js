const form = document.getElementById("registerForm");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop form submission

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phoneNo").value.trim();
    let password = document.getElementById("password").value.trim();

    // Name validation
    if (name === "") {
        alert("Name is required");
        return;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Enter a valid email");
        return;
    }

    // Phone validation (10 digits)
    let phonePattern = /^[0-9]{10}$/;
    if (!phone.match(phonePattern)) {
        alert("Enter valid 10-digit phone number");
        return;
    }

    // Password validation (min 6 chars)
    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    // If all valid
    alert("Form submitted successfully!");
    form.reset();
});

