// ===== MOBILE MENU TOGGLE =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const mobileLinks = mobileNav.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== FORM VALIDATION AND SUBMISSION =====
const submitBtn = document.getElementById('submitBtn');
const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');

// Form inputs
const ownerName = document.getElementById('ownerName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const dogName = document.getElementById('dogName');
const service = document.getElementById('service');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!validateForm()) {
        return;
    }
    
    // Show success message
    bookingForm.style.display = 'none';
    successMessage.classList.add('show');
    
    // Reset form after 5 seconds and hide success message
    setTimeout(() => {
        resetForm();
        successMessage.classList.remove('show');
        bookingForm.style.display = 'block';
    }, 5000);
});

function validateForm() {
    let isValid = true;
    let errorMessage = '';
    
    // Check required fields
    if (!ownerName.value.trim()) {
        errorMessage += 'Please enter your name.\n';
        isValid = false;
    }
    
    if (!email.value.trim()) {
        errorMessage += 'Please enter your email.\n';
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        errorMessage += 'Please enter a valid email address.\n';
        isValid = false;
    }
    
    if (!phone.value.trim()) {
        errorMessage += 'Please enter your phone number.\n';
        isValid = false;
    }
    
    if (!dogName.value.trim()) {
        errorMessage += "Please enter your dog's name.\n";
        isValid = false;
    }
    
    if (!service.value) {
        errorMessage += 'Please select a service.\n';
        isValid = false;
    }
    
    if (!isValid) {
        alert(errorMessage);
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function resetForm() {
    ownerName.value = '';
    email.value = '';
    phone.value = '';
    dogName.value = '';
    document.getElementById('breed').value = '';
    service.value = '';
    document.getElementById('preferredDate').value = '';
    document.getElementById('notes').value = '';
}

// ===== SET CURRENT YEAR IN FOOTER =====
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ===== HEADER SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// ===== ANIMATE ELEMENTS ON SCROLL (Optional Enhancement) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards, review cards, and gallery items
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .review-card, .gallery-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});