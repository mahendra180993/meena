// Navigation Component - Reusable
function createNavbar(currentPage = 'home') {
    const pages = {
        home: { name: 'Home', url: 'index.html' },
        healthcare: { name: 'Healthcare BPO', url: 'healthcare-bpo.html' },
        branding: { name: 'Branding & Marketing', url: 'branding-marketing.html' },
        it: { name: 'IT Solutions', url: 'it-solutions.html' },
        about: { name: 'About Us', url: 'about.html' },
        global: { name: 'Global Clients', url: 'global-clients.html' },
        contact: { name: 'Contact', url: 'contact.html' }
    };

    return `
        <nav class="bg-white shadow-md fixed w-full top-0 z-50">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center">
                        <a href="index.html" class="text-xl sm:text-2xl font-bold text-primary">Devyora</a>
                    </div>
                    <div class="hidden md:flex space-x-6 lg:space-x-8">
                        <a href="index.html" class="${currentPage === 'home' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">Home</a>
                        <a href="healthcare-bpo.html" class="${currentPage === 'healthcare' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">Healthcare BPO</a>
                        <a href="branding-marketing.html" class="${currentPage === 'branding' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">Branding & Marketing</a>
                        <a href="it-solutions.html" class="${currentPage === 'it' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">IT Solutions</a>
                        <a href="about.html" class="${currentPage === 'about' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">About Us</a>
                        <a href="global-clients.html" class="${currentPage === 'global' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">Global Clients</a>
                        <a href="contact.html" class="${currentPage === 'contact' ? 'text-primary font-semibold border-b-2 border-primary' : 'text-gray-700 hover:text-primary transition'} text-sm lg:text-base">Contact</a>
                    </div>
                    <button id="mobile-menu-btn" class="md:hidden text-gray-700">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
                <div class="px-4 pt-2 pb-3 space-y-1">
                    <a href="index.html" class="block px-3 py-2 ${currentPage === 'home' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">Home</a>
                    <a href="healthcare-bpo.html" class="block px-3 py-2 ${currentPage === 'healthcare' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">Healthcare BPO</a>
                    <a href="branding-marketing.html" class="block px-3 py-2 ${currentPage === 'branding' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">Branding & Marketing</a>
                    <a href="it-solutions.html" class="block px-3 py-2 ${currentPage === 'it' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">IT Solutions</a>
                    <a href="about.html" class="block px-3 py-2 ${currentPage === 'about' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">About Us</a>
                    <a href="global-clients.html" class="block px-3 py-2 ${currentPage === 'global' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">Global Clients</a>
                    <a href="contact.html" class="block px-3 py-2 ${currentPage === 'contact' ? 'text-primary font-semibold' : 'text-gray-700 hover:bg-gray-100 rounded'} text-sm">Contact</a>
                </div>
            </div>
        </nav>
    `;
}

// Footer Component - Reusable
function createFooter() {
    return `
        <footer class="bg-gray-900 text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
                    <div>
                        <h3 class="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Devyora</h3>
                        <p class="text-gray-400 mb-3 sm:mb-4 text-xs sm:text-sm">Empowering businesses through outsourcing, creativity & technology.</p>
                        <div class="flex space-x-3 sm:space-x-4">
                            <a href="https://linkedin.com" target="_blank" class="text-gray-400 hover:text-white transition transform hover:scale-110">
                                <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                </svg>
                            </a>
                            <a href="https://facebook.com" target="_blank" class="text-gray-400 hover:text-white transition transform hover:scale-110">
                                <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                </svg>
                            </a>
                            <a href="https://twitter.com" target="_blank" class="text-gray-400 hover:text-white transition transform hover:scale-110">
                                <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                </svg>
                            </a>
                            <a href="https://instagram.com" target="_blank" class="text-gray-400 hover:text-white transition transform hover:scale-110">
                                <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                </svg>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Services</h4>
                        <ul class="space-y-2 text-gray-400 text-xs sm:text-sm">
                            <li><a href="healthcare-bpo.html" class="hover:text-white transition">Healthcare BPO</a></li>
                            <li><a href="branding-marketing.html" class="hover:text-white transition">Branding & Marketing</a></li>
                            <li><a href="it-solutions.html" class="hover:text-white transition">IT Solutions</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Company</h4>
                        <ul class="space-y-2 text-gray-400 text-xs sm:text-sm">
                            <li><a href="about.html" class="hover:text-white transition">About Us</a></li>
                            <li><a href="global-clients.html" class="hover:text-white transition">Global Clients</a></li>
                            <li><a href="contact.html" class="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact</h4>
                        <ul class="space-y-2 text-gray-400 text-xs sm:text-sm">
                            <li>9-8, 2 Stambala Road</li>
                            <li>Penamaluru, Vijayawada – 520007</li>
                            <li><a href="tel:+919701626933" class="hover:text-white transition">+91 9701626933</a></li>
                            <li><a href="mailto:itsdevyora@gmail.com" class="hover:text-white transition">itsdevyora@gmail.com</a></li>
                        </ul>
                    </div>
                </div>
                <div class="border-t border-gray-800 pt-6 sm:pt-8 text-center text-gray-400 text-xs sm:text-sm">
                    <p>&copy; 2025 Devyora Pvt Ltd. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
}

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                if (mobileMenu) mobileMenu.classList.add('hidden');
            }
        });
    });

    // Navbar Background on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (nav) {
            if (window.scrollY > 50) {
                nav.classList.add('bg-white', 'shadow-lg');
                // Ensure text is visible
                nav.querySelectorAll('a, button').forEach(el => {
                    if (!el.classList.contains('text-primary') && !el.classList.contains('font-semibold')) {
                        el.classList.add('text-gray-900');
                    }
                });
            } else {
                nav.classList.remove('bg-white', 'shadow-lg');
                // Reset text colors when at top
                nav.querySelectorAll('a').forEach(el => {
                    if (el.classList.contains('text-gray-900')) {
                        el.classList.remove('text-gray-900');
                    }
                });
            }
        }
    });

    // Enhanced Navbar visibility - ensure navbar is always readable
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (nav) {
            // Always ensure navbar has solid background when hero is visible
            const hero = document.querySelector('.hero-section');
            if (hero) {
                const heroRect = hero.getBoundingClientRect();
                const isHeroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
                
                if (isHeroVisible && window.scrollY < heroRect.height) {
                    // Hero is visible, ensure navbar text is readable
                    nav.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                    nav.style.backdropFilter = 'blur(10px)';
                    nav.querySelectorAll('a:not(.text-primary):not(.font-semibold)').forEach(link => {
                        link.style.color = '#1f2937'; // gray-800
                    });
                } else {
                    // Normal state
                    nav.style.backgroundColor = '';
                    nav.style.backdropFilter = '';
                    nav.querySelectorAll('a').forEach(link => {
                        link.style.color = '';
                    });
                }
            }
        }
    });

    // Enhanced Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections with staggered animation - but show immediately if in viewport
    document.querySelectorAll('section').forEach((section, index) => {
        // Check if section is already in viewport
        const rect = section.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            // If already visible, show immediately
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        } else {
            // Otherwise, set initial state and observe
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
            fadeObserver.observe(section);
        }
    });

    // Enhanced card animation with stagger
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                    entry.target.classList.add('animate-card-in');
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    // Animate all cards, buttons, and interactive elements
    document.querySelectorAll('.service-card, .contact-card, .bg-white.p-6.rounded-xl, .bg-white.p-8.rounded-xl').forEach(card => {
        // Check if card is already in viewport
        const rect = card.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            // If already visible, show immediately
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        } else {
            // Otherwise, set initial state and observe
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.95)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease';
            cardObserver.observe(card);
        }
    });

    // Add hover effects to all cards
    document.querySelectorAll('.service-card, .contact-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Animate headings on scroll
    const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                entry.target.classList.add('animate-slide-in');
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('h1, h2, h3').forEach(heading => {
        // Check if heading is already in viewport
        const rect = heading.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            // If already visible, show immediately
            heading.style.opacity = '1';
            heading.style.transform = 'translateX(0)';
        } else {
            // Otherwise, set initial state and observe
            heading.style.opacity = '0';
            heading.style.transform = 'translateX(-20px)';
            heading.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            headingObserver.observe(heading);
        }
    });

    // Parallax effect for hero sections
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero-section');
        if (hero) {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Fallback: Show all hidden elements after 2 seconds if they're still hidden
    setTimeout(() => {
        document.querySelectorAll('section, .service-card, .contact-card, h1, h2, h3').forEach(element => {
            if (element.style.opacity === '0' || window.getComputedStyle(element).opacity === '0') {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) translateX(0) scale(1)';
            }
        });
    }, 2000);
});

// Contact Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const formMessage = document.getElementById('form-message');
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="relative z-10 flex items-center justify-center"><svg class="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Sending...</span>';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                if (formMessage) {
                    formMessage.className = 'mt-4 p-4 rounded-lg bg-green-100 border border-green-400 text-green-700';
                    formMessage.innerHTML = '<div class="flex items-center"><svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>Thank you! Your message has been sent successfully. We\'ll get back to you soon.</div>';
                    formMessage.classList.remove('hidden');
                }
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                if (formMessage) {
                    setTimeout(() => {
                        formMessage.classList.add('hidden');
                    }, 5000);
                }
            }, 1500);
        });
    }

    // Floating label functionality for contact form
    document.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('focus', function() {
            const label = this.parentElement.querySelector('.floating-label');
            if (label) {
                label.classList.add('text-primary');
            }
        });
        
        input.addEventListener('blur', function() {
            const label = this.parentElement.querySelector('.floating-label');
            if (label && !this.value) {
                label.classList.remove('text-primary');
            }
        });
    });
});