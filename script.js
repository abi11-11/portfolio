/**
 * Portfolio Website JavaScript
 * Handles navigation, interactions, and animations
 */

// Debounce function to prevent rapid clicks
function debounce(func, delay = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, delay);
    };
}

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Guard check: ensure navLinks element exists before using it
    if (hamburger && navLinks) {
        const toggleMenu = debounce(() => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        }, 300);

        hamburger.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth scroll behavior for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();

            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for fade-in animations with browser support detection
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    // Check if IntersectionObserver is supported
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements with fade-in class
        document.querySelectorAll('.project-card, .experience-item').forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers without IntersectionObserver support
        // Add fade-in class directly to all elements
        document.querySelectorAll('.project-card, .experience-item').forEach(element => {
            element.classList.add('fade-in');
        });
    }

    // Add scroll effect to navbar with null check
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Guard check: ensure navbar element exists before accessing classList
        if (navbar) {
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
});

// Utility function to check if element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Counter animation for stats with validation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        // Validate that data-target attribute exists and is numeric
        const targetAttr = counter.getAttribute('data-target');
        if (!targetAttr) {
            console.warn('Counter element missing data-target attribute', counter);
            return;
        }

        const target = parseInt(targetAttr, 10);
        if (isNaN(target)) {
            console.warn('Counter data-target is not a valid number:', targetAttr);
            return;
        }

        let current = 0;
        const increment = target / 100;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                setTimeout(updateCounter, 50);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// Handle form submissions (if contact form exists)
/**
 * Form submission handler for the contact form.
 * NOTE: Backend integration required - update BACKEND_ENDPOINT with actual server URL
 * 
 * @param {Event} event - The form submission event
 * 
 * TODO: Implement backend endpoint for email/message delivery
 * - Set BACKEND_ENDPOINT to your API endpoint URL
 * - API should accept POST requests with name, email, message fields
 * - Consider CORS headers and rate limiting on backend
 */
function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const formDataObj = Object.fromEntries(formData);

    // Backend endpoint placeholder - UPDATE WITH YOUR ACTUAL ENDPOINT
    const BACKEND_ENDPOINT = '/api/contact'; // Change this to your backend URL

    console.log('Form submitted with data:', formDataObj);

    // TODO: Uncomment and update when backend is ready
    /*
    fetch(BACKEND_ENDPOINT, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formDataObj)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        showSuccessMessage(form);
    })
    .catch((error) => {
        console.error('Error:', error);
        showErrorMessage(form, 'Failed to send message. Please try again.');
    });
    */

    // Temporary success feedback until backend is integrated
    showSuccessMessage(form);
}

// Helper function to show success message
function showSuccessMessage(form) {
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.textContent = 'Thank you! Your message has been sent.';
    form.appendChild(successMessage);

    // Reset form
    form.reset();

    // Remove success message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
}

// Helper function to show error message
function showErrorMessage(form, message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'form-error';
    errorMessage.textContent = message;
    form.appendChild(errorMessage);

    // Remove error message after 5 seconds
    setTimeout(() => {
        errorMessage.remove();
    }, 5000);
}

// Attach form handler if form exists
const contactForm = document.querySelector('form[name="contact"]');
if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .navbar.scrolled {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .fade-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .form-success {
        background-color: #10b981;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        margin-top: 1rem;
        text-align: center;
        animation: slideDown 0.3s ease-out;
    }

    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    /* Mobile menu styles */
    @media (max-width: 768px) {
        .nav-links {
            position: absolute;
            top: 60px;
            left: 0;
            right: 0;
            background-color: white;
            flex-direction: column;
            width: 100%;
            text-align: center;
            display: none;
            padding: 2rem 0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .nav-links.active {
            display: flex;
        }

        .nav-links li {
            margin: 1rem 0;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(8px, -8px);
        }
    }
`;
document.head.appendChild(style);

// Performance monitoring (optional)
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const pageLoadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`Page loaded in ${pageLoadTime}ms`);
    });
}

// Export functions for testing or external use
window.portfolioUtils = {
    isElementInViewport,
    animateCounters,
    handleFormSubmit
};
