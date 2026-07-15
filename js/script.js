// Sticky Navbar

window.addEventListener("scroll", function () {

    const nav = document.querySelector("nav");

    nav.classList.toggle("sticky", window.scrollY > 50);

});

// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});