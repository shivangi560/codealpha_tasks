const images = document.querySelectorAll(".image-card img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentIndex = 0;

// Open lightbox
images.forEach((image, index) => {

    image.addEventListener("click", function () {

        currentIndex = index;

        lightboxImg.src = image.src;

        lightbox.style.display = "flex";

    });

});

// Close lightbox
function closeLightbox() {
    lightbox.style.display = "none";
}

// Next / Previous
function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex].src;
}

// Category Filter
function filterImages(category) {

    const cards = document.querySelectorAll(".image-card");

    cards.forEach(card => {

        if (category === "all" || card.classList.contains(category)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

    }

});