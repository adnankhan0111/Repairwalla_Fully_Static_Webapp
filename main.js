// Main JavaScript file for RepairWalla

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadPageContent();
});

// Initialize all app functionality
function initializeApp() {
    initializeNavigation();
    initializeScrollEffects();
    initializeForms();
    initializeAnimations();
    initializeClickToCall();
    initializeWhatsApp();
    initializeScrollToTop();
    initializeTooltips();
    initializeLazyLoading();
}

// Navigation functionality
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // Mobile menu improvements
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            this.classList.toggle('active');
        });
    }
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animations
    document.querySelectorAll('.card, .service-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

// Form enhancements
function initializeForms() {
    // Contact form validation
    const contactForm = document.querySelector('#contactForm, form[action*="contact"]');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            if (!validateContactForm(this)) {
                e.preventDefault();
            }
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
    
    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', formatPhoneNumber);
    });
}

// Form validation functions
function validateContactForm(form) {
    let isValid = true;
    const formData = new FormData(form);
    
    // Name validation
    const name = formData.get('name');
    if (!name || name.length < 2) {
        showFieldError('name', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Email validation
    const email = formData.get('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation
    const phone = formData.get('phone');
    const phoneRegex = /^[0-9]{10}$/;
    if (!phone || !phoneRegex.test(phone)) {
        showFieldError('phone', 'Please enter a valid 10-digit phone number');
        isValid = false;
    }
    
    // Message validation
    const message = formData.get('message');
    if (!message || message.length < 10) {
        showFieldError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }
    
    if (isValid) {
        showSubmitSuccess();
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    switch (field.type) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailRegex.test(value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
            break;
            
        case 'tel':
            const phoneRegex = /^[0-9]{10}$/;
            if (value && !phoneRegex.test(value)) {
                errorMessage = 'Please enter a valid 10-digit phone number';
                isValid = false;
            }
            break;
            
        default:
            if (field.hasAttribute('required') && !value) {
                errorMessage = 'This field is required';
                isValid = false;
            }
    }
    
    if (!isValid) {
        showFieldError(field.name, errorMessage);
    } else {
        clearFieldError(field.name);
    }
    
    return isValid;
}

function showFieldError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        field.classList.add('is-invalid');
        
        let errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'invalid-feedback';
            field.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = message;
    }
}

function clearFieldError(fieldName) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        field.classList.remove('is-invalid');
        const errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
}

function showSubmitSuccess() {
    // Show loading spinner
    const submitBtn = document.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
        submitBtn.disabled = true;
        
        // Reset button after form submission
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 3000);
    }
}

function formatPhoneNumber(e) {
    let value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    e.target.value = value;
}

// Animation functions
function initializeAnimations() {
    // Add CSS classes for animations
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            animation: fadeInUp 0.6s ease forwards;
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
        
        .navbar-scrolled {
            background-color: rgba(255, 255, 255, 0.95) !important;
            backdrop-filter: blur(10px);
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
    `;
    document.head.appendChild(style);
}

// Click-to-call functionality
function initializeClickToCall() {
    const callButtons = document.querySelectorAll('a[href^="tel:"]');
    callButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Track call clicks for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'phone_call', {
                    event_category: 'engagement',
                    event_label: 'phone_call_click'
                });
            }
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// WhatsApp functionality
function initializeWhatsApp() {
    const whatsappButtons = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Track WhatsApp clicks for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'whatsapp_click', {
                    event_category: 'engagement',
                    event_label: 'whatsapp_contact'
                });
            }
        });
    });
}

// Scroll to top functionality
function initializeScrollToTop() {
    // Create scroll to top button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'btn btn-primary scroll-to-top';
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top on click
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize tooltips
function initializeTooltips() {
    // Initialize Bootstrap tooltips if available
    if (typeof bootstrap !== 'undefined') {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }
}

// Lazy loading for images
function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Utility functions
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} toast-custom position-fixed`;
    toast.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 5000);
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error to analytics or error reporting service
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        const perfData = performance.timing;
        const loadTime = perfData.loadEventEnd - perfData.navigationStart;
        
        // Track page load time
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                event_category: 'performance',
                value: loadTime
            });
        }
    });
}

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment if you want to add PWA functionality
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateContactForm,
        formatPhoneNumber,
        showToast
    };
}

// Load page-specific content
function loadPageContent() {
    // Load featured services on homepage
    if (document.getElementById('featuredServices')) {
        loadFeaturedServices();
    }
    
    // Load brands list
    if (document.getElementById('brandsList')) {
        loadBrandsList();
    }
    
    // Load testimonials
    if (document.getElementById('testimonialsList')) {
        loadTestimonials();
    }
    
    // Load service areas
    if (document.getElementById('serviceAreasList')) {
        loadServiceAreas();
    }
    
    // Load services page content
    if (document.getElementById('servicesContainer')) {
        loadServicesPage();
    }
    
    // Load service types for contact form
    if (document.getElementById('serviceTypeSelect')) {
        loadServiceTypes();
    }
    
    // Load FAQ
    if (document.getElementById('faqContainer')) {
        loadFAQ();
    }
    
    // Load company stats
    if (document.getElementById('companyStats')) {
        loadCompanyStats();
    }
}

// Load featured services
function loadFeaturedServices() {
    const container = document.getElementById('featuredServices');
    if (!container || typeof featuredServices === 'undefined') return;
    
    container.innerHTML = featuredServices.map(service => `
        <div class="col-lg-4 mb-4">
            <div class="card h-100 border-0 shadow">
                <div class="card-body text-center">
                    <i class="fas fa-${service.icon} text-primary fa-3x mb-3"></i>
                    <h5 class="card-title">${service.name}</h5>
                    <p class="card-text">${service.description}</p>
                    <div class="mb-3">
                        <span class="badge bg-primary fs-6">${service.price}</span>
                    </div>
                    <a href="services.html" class="btn btn-outline-primary">Learn More</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Load brands list
function loadBrandsList() {
    const container = document.getElementById('brandsList');
    if (!container || typeof acBrands === 'undefined') return;
    
    container.innerHTML = acBrands.map(brand => `
        <div class="col-lg-2 col-md-3 col-sm-4 col-6 mb-3">
            <div class="card border-0 shadow-sm h-100">
                <div class="card-body d-flex align-items-center justify-content-center">
                    <h6 class="mb-0 fw-bold text-secondary">${brand}</h6>
                </div>
            </div>
        </div>
    `).join('');
}

// Load testimonials
function loadTestimonials() {
    const container = document.getElementById('testimonialsList');
    if (!container || typeof testimonials === 'undefined') return;
    
    const featuredTestimonials = testimonials.filter(t => t.featured);
    
    container.innerHTML = featuredTestimonials.map(testimonial => `
        <div class="col-lg-4 mb-4">
            <div class="card h-100 border-0 shadow">
                <div class="card-body">
                    <div class="mb-3">
                        ${Array.from({length: testimonial.rating}, () => '<i class="fas fa-star text-warning"></i>').join('')}
                    </div>
                    <p class="card-text">"${testimonial.reviewText}"</p>
                    <footer class="blockquote-footer">
                        <strong>${testimonial.customerName}</strong>
                        <br><small class="text-muted">${testimonial.serviceType} - ${testimonial.location}</small>
                    </footer>
                </div>
            </div>
        </div>
    `).join('');
}

// Load service areas
function loadServiceAreas() {
    const container = document.getElementById('serviceAreasList');
    if (!container || typeof serviceAreas === 'undefined') return;
    
    container.innerHTML = serviceAreas.map(area => `
        <div class="col-lg-3 col-md-4 col-sm-6 mb-3">
            <div class="d-flex align-items-center">
                <i class="fas fa-map-marker-alt text-primary me-2"></i>
                <span>${area}</span>
            </div>
        </div>
    `).join('');
}

// Load services page content
function loadServicesPage() {
    const container = document.getElementById('servicesContainer');
    if (!container || typeof servicesData === 'undefined') return;
    
    container.innerHTML = servicesData.map((categoryData, index) => `
        <section class="py-5${index % 2 === 1 ? ' bg-light' : ''}">
            <div class="container">
                <div class="text-center mb-5">
                    <h2 class="display-6 fw-bold">${categoryData.category}</h2>
                </div>
                
                <div class="row">
                    ${categoryData.services.map(service => `
                        <div class="col-lg-4 mb-4">
                            <div class="card h-100 border-0 shadow">
                                <div class="card-body">
                                    <h5 class="card-title text-primary">${service.name}</h5>
                                    <p class="card-text">${service.description}</p>
                                    
                                    <div class="mb-3">
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <span class="fw-bold">Price Range:</span>
                                            <span class="badge bg-primary">${service.price}</span>
                                        </div>
                                        <div class="d-flex justify-content-between align-items-center mb-2">
                                            <span class="fw-bold">Duration:</span>
                                            <span class="text-muted">${service.duration}</span>
                                        </div>
                                    </div>
                                    
                                    <div class="mb-3">
                                        <h6 class="fw-bold">Supported Brands:</h6>
                                        <div class="d-flex flex-wrap gap-1">
                                            ${service.brands.map(brand => `<span class="badge bg-secondary">${brand}</span>`).join('')}
                                        </div>
                                    </div>
                                    
                                    <div class="d-grid gap-2">
                                        
                                        <a href="tel:+919598475306" class="btn btn-primary">
                                            <i class="fas fa-phone me-2"></i>Book Now
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `).join('');
}

// Load service types for contact form
function loadServiceTypes() {
    const select = document.getElementById('serviceTypeSelect');
    if (!select || typeof serviceTypes === 'undefined') return;
    
    select.innerHTML = '<option value="">Select a service</option>' + 
        serviceTypes.map(type => `<option value="${type}">${type}</option>`).join('');
}

// Load FAQ
function loadFAQ() {
    const container = document.getElementById('faqContainer');
    if (!container || typeof faqData === 'undefined') return;
    
    container.innerHTML = `
        <div class="accordion" id="faqAccordion">
            ${faqData.map((faq, index) => `
                <div class="accordion-item">
                    <h5 class="accordion-header">
                        <button class="accordion-button${index === 0 ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${index + 1}">
                            ${faq.question}
                        </button>
                    </h5>
                    <div id="faq${index + 1}" class="accordion-collapse collapse${index === 0 ? ' show' : ''}" data-bs-parent="#faqAccordion">
                        <div class="accordion-body">
                            ${faq.answer}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Load company stats
function loadCompanyStats() {
    const container = document.getElementById('companyStats');
    if (!container || typeof companyStats === 'undefined') return;
    
    const stats = [
        { icon: 'users', label: 'Happy Customers', value: companyStats.happyCustomers },
        { icon: 'tools', label: 'AC Repairs Completed', value: companyStats.repairsCompleted },
        { icon: 'calendar-alt', label: 'Years of Experience', value: companyStats.yearsExperience },
        { icon: 'star', label: 'Customer Rating', value: companyStats.customerRating }
    ];
    
    container.innerHTML = stats.map(stat => `
        <div class="col-lg-3 col-md-6 mb-4">
            <div class="card border-0 h-100">
                <div class="card-body text-center">
                    <i class="fas fa-${stat.icon} text-primary fa-3x mb-3"></i>
                    <h3 class="fw-bold text-primary">${stat.value}</h3>
                    <h5>${stat.label}</h5>
                </div>
            </div>
        </div>
    `).join('');
}

// Contact form handling
function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Validate form
    if (!validateContactForm(form)) {
        return;
    }
    
    // Simulate form submission
    showSubmitSuccess();
    
    // Show success message
    setTimeout(() => {
        showFlashMessage('Thank you for contacting us! We will get back to you within 24 hours.', 'success');
        form.reset();
    }, 1000);
}

// Show flash messages
function showFlashMessage(message, type = 'info') {
    const container = document.getElementById('flashMessages');
    if (!container) return;
    
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    container.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}
