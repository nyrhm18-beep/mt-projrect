let menuBtn = document.getElementById("menuBtn");
let menuNav = document.getElementById("mobileNav");
let orderBtn = document.querySelector(".right-side > .btn");

menuBtn.addEventListener("click", function () {

    menuNav.classList.toggle("show");
    orderBtn.classList.toggle("show");

});




let darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});









