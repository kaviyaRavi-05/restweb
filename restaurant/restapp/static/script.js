
let menuBtn = document.getElementById("menuBtn");
let navbar = document.getElementById("navbar");

menuBtn.onclick = function() {
    navbar.classList.toggle("active");
};

let links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.onclick = function() {
        navbar.classList.remove("active");
    };
});
