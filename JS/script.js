// JS/main.js

document.addEventListener('DOMContentLoaded', () => {
    const imageSlides = document.querySelectorAll('.hero-image-slide');
    const contentSlides = document.querySelectorAll('.hero-content-slide');
    const totalSlides = imageSlides.length;
    let currentSlideIndex = 0;

    /**
     * Updates the active slide for both images and content.
     * @param {number} index - The index of the slide to display.
     */
    function showSlide(index) {
        // Remove active class from all slides
        imageSlides.forEach(slide => slide.classList.remove('active'));
        contentSlides.forEach(slide => slide.classList.remove('active'));

        // Add active class to the current slide
        imageSlides[index].classList.add('active');
        contentSlides[index].classList.add('active');
    }

    /**
     * Advances to the next slide, looping back to the start if at the end.
     */
    function nextSlide() {
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
        showSlide(currentSlideIndex);
    }

    // Initialize the first slide
    showSlide(currentSlideIndex);

    // Set interval for automatic slide change (e.g., every 5 seconds)
    setInterval(nextSlide, 5000); 
});