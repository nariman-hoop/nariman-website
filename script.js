// NARIMAN Personal Website

document.addEventListener("DOMContentLoaded", () => {

    // Smooth navigation
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.addEventListener("click", () => {
            console.log("NARIMAN Website Navigation");
        });
    });

    // Welcome message
    console.log("Welcome to NARIMAN Website!");

});
