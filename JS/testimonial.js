// js/testimonial.js

let currentSlideIndex = 0;
const slides = document.querySelectorAll('.review-card');
const totalSlides = slides.length;
let autoSlideInterval;

/**
 * Updates the visibility of the slides based on the new index.
 * @param {number} index - The index of the slide to display.
 */
function showSlide(index) {
    // 1. Calculate the new index, handling wraparound (looping)
    if (index >= totalSlides) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = totalSlides - 1;
    } else {
        currentSlideIndex = index;
    }

    // 2. Hide all slides and remove the active class
    slides.forEach(slide => {
        slide.classList.remove('current-slide');
    });

    // 3. Show the current slide
    slides[currentSlideIndex].classList.add('current-slide');
}

/**
 * Changes the slide index based on the direction.
 * @param {number} direction - 1 for next, -1 for previous.
 */
function changeSlide(direction) {
    // Stop auto-sliding when a user interacts
    stopAutoSlide();
    showSlide(currentSlideIndex + direction);
    // Restart auto-sliding after a short delay
    startAutoSlide();
}

/**
 * Starts the automatic slide rotation.
 */
function startAutoSlide() {
    // Clear any existing interval before starting a new one
    stopAutoSlide(); 
    autoSlideInterval = setInterval(() => {
        showSlide(currentSlideIndex + 1);
    }, 5000); // Change slide every 5 seconds (5000 milliseconds)
}

/**
 * Stops the automatic slide rotation.
 */
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}


// --- Initialization ---

// 1. Display the first slide on page load
showSlide(currentSlideIndex);

// 2. Start the automatic rotation
startAutoSlide();