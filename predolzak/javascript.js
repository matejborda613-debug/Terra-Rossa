/* =========================================
   MOBILNI IZBORNIK
========================================= */

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", function () {

    nav.classList.toggle("open");

});


/* =========================================
   ZATVARANJE MENIJA NAKON KLIKA
========================================= */

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("open");

    });

});


/* =========================================
   FILTER JELOVNIKA
========================================= */

const filters = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dish");

filters.forEach(function (button) {

    button.addEventListener("click", function () {

        /* Makni active sa svih gumba */

        filters.forEach(function (btn) {

            btn.classList.remove("active");

        });


        /* Dodaj active na kliknuti gumb */

        button.classList.add("active");


        const category = button.dataset.filter;


        /* Prikaži odgovarajuća jela */

        dishes.forEach(function (dish) {

            if (
                category === "sve" ||
                dish.dataset.category === category
            ) {

                dish.classList.remove("hidden");

            } else {

                dish.classList.add("hidden");

            }

        });

    });

});


/* =========================================
   AUTOMATSKA GODINA
========================================= */

const footerText = document.querySelector(".footer p");

footerText.innerHTML =
    "© " +
    new Date().getFullYear() +
    " Terra Rossa. Demo predložak za restorane.";