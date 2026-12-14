 // HAMBURGER MENU
// Opens and closes the navigation menu when the button is clicked.
// Closes the menu when the user clicks outside it.
        const menuButton = document.getElementById("menuButton");
        const menu = document.getElementById("menu");

        menuButton.addEventListener("click", function() {

            const isOpen = !menu.hidden;

            menu.hidden = isOpen;

            menuButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        });

        document.addEventListener("click", function(event) {

            if (
                !menu.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                menu.hidden = true;

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

        document.addEventListener("keydown", function(event) {

            if (event.key === "Escape") {

                menu.hidden = true;

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });


// LIGHTBOX INTERACTIONS
// Opens the selected image in a larger view.
// Allows users to navigate between images and close the lightbox.
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;
let galleryImages = [];

// Opens the lightbox and displays the selected image.
function openLightbox(index) {
    galleryImages = Array.from(
        document.querySelectorAll(".gallery-group:first-child img")
    );

    currentImageIndex = index;
    showLightboxImage();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
}

// Updates the enlarged image displayed in the lightbox.
function showLightboxImage() {
    const image = galleryImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

// Closes the lightbox and returns to the gallery.
function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
}

// Displays the previous image in the gallery.
function showPreviousImage() {
    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    showLightboxImage();
}

// Displays the next image in the gallery.
function showNextImage() {
    currentImageIndex =
        (currentImageIndex + 1) % galleryImages.length;
    showLightboxImage();
}

// Opens the lightbox when a gallery image is clicked.
document.getElementById("galleryTrack").addEventListener("click", function(event) {
    const clickedImage = event.target.closest("img");
    if (!clickedImage) return;

    const originalImages = Array.from(
        document.querySelectorAll(".gallery-group:first-child img")
    );

    const index = originalImages.findIndex(
        image => image.src === clickedImage.src
    );

    if (index !== -1) openLightbox(index);
});

// Connects the lightbox buttons to their actions.
lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", showPreviousImage);
lightboxNext.addEventListener("click", showNextImage);

// Closes the lightbox when the dark background is clicked.
lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) closeLightbox();
});

// Allows keyboard navigation and closing the lightbox with the Escape key.
document.addEventListener("keydown", function(event) {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showPreviousImage();
    if (event.key === "ArrowRight") showNextImage();
});

        // DUPLICATE GALLERY FOR CONTINUOUS SCROLLING
        // Duplicates the gallery to create a seamless scrolling effect.

        const galleryTrack = document.getElementById("galleryTrack");

        const originalGallery = galleryTrack.querySelector(".gallery-group");

        const secondGallery = originalGallery.cloneNode(true);

        secondGallery.setAttribute("aria-hidden", "true");

        secondGallery.querySelectorAll("img").forEach(function(image) {
            image.alt = "";
        });

        galleryTrack.appendChild(secondGallery);

        // Sets up the theme buttons and restores the user's saved preference.
        document.addEventListener("DOMContentLoaded", function () {

    const defaultButton = document.getElementById("defaultTheme");
    const darkButton = document.getElementById("darkTheme");


    // Switches between the Default and Dark Mood themes.
    function changeTheme(theme) {

        document.body.classList.toggle(
            "dark-theme",
            theme === "dark"
        );

        // Saves the selected theme in the browser.
        localStorage.setItem("sofia-theme", theme);

        // Updates the active state of the theme buttons.
        defaultButton.classList.toggle(
            "active",
            theme === "default"
        );

        darkButton.classList.toggle(
            "active",
            theme === "dark"
        );
    }
 
    // Changes the theme when one of the buttons is clicked.
    defaultButton.addEventListener("click", function () {
        changeTheme("default");
    });

    darkButton.addEventListener("click", function () {
        changeTheme("dark");
    });

    // Restores the previously saved theme when the page loads.
    const savedTheme = localStorage.getItem("sofia-theme") || "default";

    changeTheme(savedTheme);

});