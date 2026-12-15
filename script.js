
function date() {

    let today = new Date();

    let days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    let day = days[today.getDay()];

    let d = String(today.getDate()).padStart(2, "0");
    let m = String(today.getMonth() + 1).padStart(2, "0");
    let y = today.getFullYear();

    document.getElementById("today").innerHTML =
        "Today is: " + day + ":" + d + "/" + m + "/" + y;
}
date();

document.addEventListener("DOMContentLoaded", () => {
	     

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);

        });

       
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }



    const filterButtons = document.querySelectorAll(".filter-btn");
    const destinationCards = document.querySelectorAll(".destination-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Remove active class
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            // Activate selected button
            button.classList.add("active");

            const category = button.dataset.filter;

            // Show matching destinations
            destinationCards.forEach(card => {

                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {

                    card.classList.remove("hidden");

                } else {

                    card.classList.add("hidden");

                }

            });

        });

    });



    const galleryImages = document.querySelectorAll(".gallery-image");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeButton = document.getElementById("lightboxClose");
    const prevButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");

    let currentImageIndex = 0;

    function openLightbox(index) {

        if (!lightbox || !lightboxImage || galleryImages.length === 0) {
            return;
        }

        currentImageIndex = index;

        lightboxImage.src = galleryImages[index].src;
        lightboxImage.alt = galleryImages[index].alt;

        lightbox.classList.add("active");

    }

    function closeLightbox() {

        if (lightbox) {
            lightbox.classList.remove("active");
        }

    }

    function nextImage() {

        if (galleryImages.length === 0) return;

        currentImageIndex++;

        if (currentImageIndex >= galleryImages.length) {
            currentImageIndex = 0;
        }

        openLightbox(currentImageIndex);

    }

    function previousImage() {

        if (galleryImages.length === 0) return;

        currentImageIndex--;

        if (currentImageIndex < 0) {
            currentImageIndex = galleryImages.length - 1;
        }

        openLightbox(currentImageIndex);

    }

    
    galleryImages.forEach((img, index) => {

        img.addEventListener("click", () => {
            openLightbox(index);
        });

    });

    
    if (closeButton) {
        closeButton.addEventListener("click", closeLightbox);
    }

    if (nextButton) {
        nextButton.addEventListener("click", nextImage);
    }

    if (prevButton) {
        prevButton.addEventListener("click", previousImage);
    }

    if (lightbox) {

        lightbox.addEventListener("click", event => {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

    }

    document.addEventListener("keydown", event => {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

    });


  

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                formMessage.textContent = "Please complete all fields.";
                return;
            }

                       formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been checked successfully.";

            contactForm.reset();
        });
    }



    const discoverBtn = document.getElementById("discoverBtn");
    const travelChoice = document.getElementById("travelChoice");
    const quizResult = document.getElementById("quizResult");

    if (discoverBtn && travelChoice && quizResult) {

        discoverBtn.addEventListener("click", () => {

            const choice = travelChoice.value;

            const destinations = {
                nature: "Visit Tikjda! Enjoy the beautiful mountains and nature.",
                history: "Visit Timgad! Explore Algeria's amazing Roman history.",
                beach: "Visit Bejaia! Discover beautiful beaches and sea views."
            };

            if (!choice) {
                quizResult.textContent =
                    "Please choose your favorite type of destination.";
                return;
            }

            quizResult.textContent = destinations[choice];

        });
    }

});


const mapElement = document.getElementById("algeria-map");

if (mapElement && typeof L !== "undefined") {

    const algeriaMap = L.map("algeria-map").setView(
        [28.5, 2.5],
        4.5
    );


L.tileLayer(
    "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png",
    {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        subdomains: ["a", "b", "c"],
        maxZoom: 19
    }
).addTo(algeriaMap);



    const destinations = [
        {
            name: "Algiers",
            coordinates: [36.7529, 3.0420],
            description: "Discover the capital, the Casbah and the Mediterranean coast."
        },
        {
            name: "Constantine",
            coordinates: [36.3650, 6.6147],
            description: "Explore the city of bridges and its spectacular landscapes."
        },
        {
            name: "Jijel",
            coordinates: [36.8206, 5.7667],
            description: "Enjoy beautiful beaches, forests and natural caves."
        },
        {
            name: "Bejaia",
            coordinates: [36.7500, 5.0833],
            description: "Discover mountains, beaches and the wonderful Gouraya area."
        },
        {
            name: "Oran",
            coordinates: [35.6971, -0.6308],
            description: "Explore the western city, its history and seaside views."
        },
        {
            name: "Ghardaia",
            coordinates: [32.4910, 3.6730],
            description: "Discover the M'Zab Valley and its unique architecture."
        },
        {
            name: "Djanet",
            coordinates: [24.5550, 9.4840],
            description: "Explore the Sahara, Tassili n'Ajjer and desert landscapes."
        },
        {
            name: "Timgad",
            coordinates: [35.4845, 6.4682],
            description: "Visit the ancient Roman city and its archaeological heritage."
        },
        {
            name: "Tikjda",
            coordinates: [36.4500, 4.0833],
            description: "Enjoy mountain scenery and the beauty of Djurdjura."
        },
        {
            name: "Tlemcen",
            coordinates: [34.8828, -1.3167],
            description: "Discover historic monuments, traditional art and architecture."
        }
    ];

  
    destinations.forEach(function(place) {

        L.marker(place.coordinates)
            .addTo(algeriaMap)
            .bindPopup(
                "<h3>" + place.name + "</h3>" +
                "<p>" + place.description + "</p>"
            );

    });

    
    window.goToPlace = function(latitude, longitude) {

        algeriaMap.flyTo(
            [latitude, longitude],
            10,
            { duration: 1.5 }
        );

        destinations.forEach(function(place) {

            if (
                place.coordinates[0] === latitude &&
                place.coordinates[1] === longitude
            ) {
                L.popup()
                    .setLatLng(place.coordinates)
                    .setContent(
                        "<h3>" + place.name + "</h3>" +
                        "<p>" + place.description + "</p>"
                    )
                    .openOn(algeriaMap);
            }

        });

    };

    L.control.scale().addTo(algeriaMap);
}
