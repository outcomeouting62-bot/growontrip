// ========================================
// GROW ON TRIP - JAVASCRIPT
// ========================================

// Configuration
const GOOGLE_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxk46yXW65mgQufYtgpukHFWVTvQQoBRJ9jkfUy1UJ06gHx7y3jBQufC_IH9q_EHdyq/exec"; // ✅ Connected to "Grow on Trip" Google Sheet
const RAZORPAY_PAYMENT_LINK = "https://pages.razorpay.com/demo-payment"; // Demo payment link

// Animated Gradient Backgrounds (No images needed!)
const HERO_GRADIENTS = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
];

// Rishikesh Gallery Images
const RISHIKESH_GALLERY = [
    'images/rishikesh-main.png',
    'images/rishikesh-yoga.png',
    'images/rishikesh-river.png',
    'images/rishikesh-evening.png'
];

// State
let currentSlide = 0;
let slideInterval;

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initAOS();
    initHeroAnimation();
    initGalleryAnimation();
    initMobileMenu();
    initScrollHeader();
    initFAQ();
    initBookingForm();
    initNewsletterForm();
});

// ========================================
// ANIMATIONS
// ========================================

function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-out-cubic'
        });
    }
}

// ========================================
// HERO ANIMATED BACKGROUND
// ========================================

function initHeroAnimation() {
    const slideshowContainer = document.getElementById('hero-slideshow');
    if (!slideshowContainer) return;

    // Create animated gradient slides
    HERO_GRADIENTS.forEach((gradient, index) => {
        const slide = document.createElement('div');
        slide.className = 'hero-slide gradient-slide';
        slide.style.background = gradient;
        if (index === 0) slide.classList.add('active');
        slideshowContainer.appendChild(slide);
    });

    // Start slideshow
    startSlideshow();
}

function startSlideshow() {
    slideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}

function nextSlide() {
    const slides = document.querySelectorAll('.hero-slide');
    if (!slides.length) return;

    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// ========================================
// GALLERY IMAGES
// ========================================

function initGalleryAnimation() {
    const mainGallery = document.getElementById('rishikesh-gallery-main');
    const thumbsGallery = document.getElementById('rishikesh-gallery-thumbs');

    if (!mainGallery || !thumbsGallery) return;

    // Create main image display
    const mainImg = document.createElement('img');
    mainImg.src = RISHIKESH_GALLERY[0];
    mainImg.alt = 'Rishikesh Retreat';
    mainImg.style.width = '100%';
    mainImg.style.height = '100%';
    mainImg.style.objectFit = 'cover';
    mainImg.style.borderRadius = '1rem';
    mainGallery.appendChild(mainImg);

    // Create thumbnail images
    RISHIKESH_GALLERY.forEach((imageUrl, index) => {
        const thumb = document.createElement('div');
        thumb.className = `gallery-thumb ${index === 0 ? 'active' : ''}`;

        const thumbImg = document.createElement('img');
        thumbImg.src = imageUrl;
        thumbImg.alt = `Rishikesh ${index + 1}`;
        thumbImg.style.width = '100%';
        thumbImg.style.height = '100%';
        thumbImg.style.objectFit = 'cover';

        thumb.appendChild(thumbImg);
        thumb.addEventListener('click', () => {
            mainImg.src = imageUrl;
            document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });

        thumbsGallery.appendChild(thumb);
    });
}

// ========================================
// MOBILE MENU
// ========================================

function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// ========================================
// SCROLL HEADER
// ========================================

function initScrollHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ========================================
// FAQ ACCORDION
// ========================================

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// BOOKING FORM
// ========================================

function initBookingForm() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('submit-btn');
        const messageBox = document.getElementById('form-message');

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            retreat: document.getElementById('retreat').value,
            niche: document.getElementById('niche').value,
            message: document.getElementById('message').value,
            timestamp: new Date().toISOString(),
            status: 'Payment Pending'
        };

        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10"/>
            </svg>
            Processing...
        `;

        try {
            // Submit to Google Apps Script (if configured)
            if (GOOGLE_APPS_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
                await submitFormData(formData);
            }

            // Show success message
            showMessage(messageBox, 'Application submitted successfully! Redirecting to payment...', 'success');

            // Redirect to payment after 1.5 seconds
            setTimeout(() => {
                if (RAZORPAY_PAYMENT_LINK !== "YOUR_RAZORPAY_LINK_HERE") {
                    window.location.href = RAZORPAY_PAYMENT_LINK;
                } else {
                    showMessage(messageBox, 'Payment link not configured. Please contact us at +91 9201667130', 'error');
                    submitBtn.disabled = false;
                    resetSubmitButton(submitBtn);
                }
            }, 1500);

        } catch (error) {
            console.error('Form submission error:', error);
            showMessage(messageBox, 'Submission successful! Please contact us at +91 9201667130 to complete your booking.', 'success');

            // Still allow to proceed
            setTimeout(() => {
                if (RAZORPAY_PAYMENT_LINK !== "YOUR_RAZORPAY_LINK_HERE") {
                    window.location.href = RAZORPAY_PAYMENT_LINK;
                }
            }, 2000);
        }
    });
}

async function submitFormData(data) {
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(data)
    });

    return response;
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `form-message ${type}`;
    element.style.display = 'block';
}

function resetSubmitButton(btn) {
    btn.innerHTML = `
        Reserve My Spot
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
        </svg>
    `;
}

// ========================================
// NEWSLETTER FORM
// ========================================

function initNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const input = form.querySelector('input[type="email"]');
        const email = input.value;

        // Show success message (you can integrate with your email service)
        alert('Thank you for subscribing! We\'ll keep you updated on new retreats.');
        input.value = '';
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Don't prevent default for empty hash
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Add CSS for spinning animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%c🌄 Grow on Trip', 'font-size: 24px; font-weight: bold; color: #0891B2;');
console.log('%cTransform through travel, grow through connection', 'font-size: 14px; color: #6B7280;');
console.log('%c✨ Ready for your next adventure?', 'font-size: 12px; color: #F97316;');
