const slides = document.querySelector('.slides');
const slideImages = document.querySelectorAll('.slide');
let currentIndex = 0;

function showNextSlide() {
    currentIndex = (currentIndex + 1) % slideImages.length;
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function showPreviousSlide() {
    currentIndex = (currentIndex - 1 + slideImages.length) % slideImages.length;
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}

setInterval(showNextSlide, 1600);

// Set the date and time for when the sale expires
const saleEndDate = new Date("july 26, 2025 24:00:00").getTime();

// Update the countdown every second
const countdownInterval = setInterval(function() {

    // Get today's date and time
    const now = new Date().getTime();

    // Find the time remaining
    const timeRemaining = saleEndDate - now;

    // Time calculations for days, hours, minutes, and seconds
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

    // Display the result in the respective elements
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');

    // If the countdown is finished, clear the interval and display a message
    if (timeRemaining < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "Promotion has ended!";
    }
}, 1000);

const slider = document.querySelector('.rightflashsale');
const products = document.querySelectorAll('.rightflashsale > div');

// Clone the products and append them to create an infinite loop effect
products.forEach(product => {
    const clone = product.cloneNode(true);
    slider.appendChild(clone);
});

let scrollAmount = 0;
const scrollStep = 1; // Adjust this value for smoother or faster scrolling
const scrollInterval = 20; // Adjust this value for smoother or faster scrolling

function autoSlide() {
    scrollAmount += scrollStep;
    slider.scrollLeft = scrollAmount;
    if (scrollAmount >= slider.scrollWidth / 2) {
        scrollAmount = 0;
    }
}

let slideInterval = setInterval(autoSlide, scrollInterval);

slider.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

slider.addEventListener('mouseleave', () => {
    slideInterval = setInterval(autoSlide, scrollInterval);
});




