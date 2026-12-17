
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navBar = document.getElementById("nav-bar");

menuToggle.addEventListener("click", function () {

    navBar.classList.toggle("active");

    const isOpen = navBar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".nav-bar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navBar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();