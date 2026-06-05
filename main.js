// --- 1. MOBILE HAMBURGER MENU INTERACTION ---
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
});


// --- 2. TESTIMONIAL CAROUSEL ---
let currentReviewIndex = 0;
const reviews = document.querySelectorAll('.review-item');
const dots = document.querySelectorAll('.nav-dot');

function showReview(index) {
    reviews.forEach(review => review.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    reviews[index].classList.add('active');
    dots[index].classList.add('active');
    currentReviewIndex = index;
}

function currentReview(index) {
    showReview(index);
}

// Auto change every 5 seconds
setInterval(() => {
    let nextIndex = currentReviewIndex + 1;
    if (nextIndex >= reviews.length) {
        nextIndex = 0;
    }
    showReview(nextIndex);
}, 5000);


// --- 3. DYNAMIC COUNTDOWN TIMER ---
let countdownTarget = new Date();
countdownTarget.setDate(countdownTarget.getDate() + 5); // 5 Days from current loading

function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownTarget - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

    if (distance < 0) {
        countdownTarget = new Date();
        countdownTarget.setDate(countdownTarget.getDate() + 5);
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);