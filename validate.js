document.getElementById("studentForm").addEventListener("submit", function(event) {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let dob = document.getElementById("dob").value;
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;

    if (name === "" || email === "" || password === "" || dob === "" || phone === "" || course === "") {
        alert("Please fill all required fields!");
        event.preventDefault(); // stop form submission
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        event.preventDefault();
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must be 10 digits.");
        event.preventDefault();
        return;
    }
});
