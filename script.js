
document.getElementById("loginBtn")
    .addEventListener("click", function() {

        const email = document.getElementById("email").value;

        const password = document.getElementById("password").value;

        if (email === "test@gmail.com" &&
            password === "Test@123") {

            document.getElementById("successMessage")
                .innerText = "Login Successful!";

        } else {

            document.getElementById("successMessage")
                .innerText = "Invalid credentials!";
        }

    });
