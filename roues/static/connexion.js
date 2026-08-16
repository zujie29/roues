
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.textContent =
        "Connexion de démonstration réussie !";

    setTimeout(() => {
        window.location.href = "/";
    }, 1500);

});

