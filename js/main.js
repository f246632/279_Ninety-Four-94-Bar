/**
 * Ninety Four - 94 Bar
 * Main JavaScript Functionality
 */

(function() {
    'use strict';

    // ============================================
    // Utility Functions
    // ============================================

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);

    // ============================================
    // Navigation
    // ============================================

    class Navigation {
        constructor() {
            this.navbar = $('#navbar');
            this.menuToggle = $('#menuToggle');
            this.navMenu = $('#navMenu');
            this.navLinks = $$('.nav-link');

            this.init();
        }

        init() {
            // Scroll event for navbar
            this.handleScroll();
            window.addEventListener('scroll', () => this.handleScroll());

            // Mobile menu toggle
            if (this.menuToggle) {
                this.menuToggle.addEventListener('click', () => this.toggleMenu());
            }

            // Close menu on link click
            this.navLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });

            // Close menu on outside click
            document.addEventListener('click', (e) => {
                if (!this.navMenu.contains(e.target) && !this.menuToggle.contains(e.target)) {
                    this.closeMenu();
                }
            });

            // Smooth scrolling
            this.navLinks.forEach(link => {
                link.addEventListener('click', (e) => this.smoothScroll(e));
            });
        }

        handleScroll() {
            if (window.scrollY > 100) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }

        toggleMenu() {
            this.menuToggle.classList.toggle('active');
            this.navMenu.classList.toggle('active');
            document.body.style.overflow = this.navMenu.classList.contains('active') ? 'hidden' : '';
        }

        closeMenu() {
            this.menuToggle.classList.remove('active');
            this.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }

        smoothScroll(e) {
            const href = e.currentTarget.getAttribute('href');

            if (href.startsWith('#')) {
                e.preventDefault();
                const target = $(href);

                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        }
    }

    // ============================================
    // Contact Form
    // ============================================

    class ContactForm {
        constructor() {
            this.form = $('#contactForm');
            this.init();
        }

        init() {
            if (this.form) {
                this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            }
        }

        handleSubmit(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData);

            // Validate form
            if (!this.validateForm(data)) {
                return;
            }

            // Show success message
            this.showMessage('success', 'Thank you for your message! We will get back to you soon.');

            // Reset form
            this.form.reset();
        }

        validateForm(data) {
            const { name, email, subject, message } = data;

            if (!name || !email || !subject || !message) {
                this.showMessage('error', 'Please fill in all required fields.');
                return false;
            }

            if (!this.validateEmail(email)) {
                this.showMessage('error', 'Please enter a valid email address.');
                return false;
            }

            return true;
        }

        validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        showMessage(type, text) {
            // Remove existing message
            const existingMessage = $('.form-message');
            if (existingMessage) {
                existingMessage.remove();
            }

            // Create message element
            const message = document.createElement('div');
            message.className = `form-message form-message-${type}`;
            message.textContent = text;
            message.style.cssText = `
                padding: 15px 20px;
                margin-top: 20px;
                border-radius: 8px;
                font-weight: 500;
                ${type === 'success'
                    ? 'background: #d4edda; color: #155724; border: 1px solid #c3e6cb;'
                    : 'background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb;'
                }
            `;

            this.form.appendChild(message);

            // Remove message after 5 seconds
            setTimeout(() => {
                message.style.opacity = '0';
                message.style.transition = 'opacity 0.3s ease';
                setTimeout(() => message.remove(), 300);
            }, 5000);
        }
    }

    // ============================================
    // Scroll Animations
    // ============================================

    class ScrollAnimations {
        constructor() {
            this.elements = $$('.feature-card, .review-card, .info-card, .stat-item');
            this.init();
        }

        init() {
            this.observeElements();
        }

        observeElements() {
            const options = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '0';
                        entry.target.style.transform = 'translateY(30px)';

                        setTimeout(() => {
                            entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, 100);

                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            this.elements.forEach(el => observer.observe(el));
        }
    }

    // ============================================
    // Lazy Loading Images
    // ============================================

    class LazyLoader {
        constructor() {
            this.images = $$('img[loading="lazy"]');
            this.init();
        }

        init() {
            if ('loading' in HTMLImageElement.prototype) {
                // Browser supports native lazy loading
                return;
            }

            // Fallback for browsers that don't support lazy loading
            this.observeImages();
        }

        observeImages() {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            this.images.forEach(img => imageObserver.observe(img));
        }
    }

    // ============================================
    // Back to Top Button
    // ============================================

    class BackToTop {
        constructor() {
            this.createButton();
            this.init();
        }

        createButton() {
            this.button = document.createElement('button');
            this.button.className = 'back-to-top';
            this.button.setAttribute('aria-label', 'Back to top');
            this.button.innerHTML = '↑';
            this.button.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: var(--primary-color);
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 1.5rem;
                cursor: pointer;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 999;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            `;
            document.body.appendChild(this.button);
        }

        init() {
            window.addEventListener('scroll', () => this.toggleButton());
            this.button.addEventListener('click', () => this.scrollToTop());

            this.button.addEventListener('mouseenter', () => {
                this.button.style.transform = 'translateY(-5px)';
                this.button.style.background = 'var(--primary-dark)';
            });

            this.button.addEventListener('mouseleave', () => {
                this.button.style.transform = 'translateY(0)';
                this.button.style.background = 'var(--primary-color)';
            });
        }

        toggleButton() {
            if (window.scrollY > 300) {
                this.button.style.opacity = '1';
                this.button.style.visibility = 'visible';
            } else {
                this.button.style.opacity = '0';
                this.button.style.visibility = 'hidden';
            }
        }

        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    }

    // ============================================
    // Active Section Highlighting
    // ============================================

    class ActiveSection {
        constructor() {
            this.sections = $$('section[id]');
            this.navLinks = $$('.nav-link');
            this.init();
        }

        init() {
            window.addEventListener('scroll', () => this.updateActiveLink());
        }

        updateActiveLink() {
            const scrollPosition = window.scrollY + 100;

            this.sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    this.navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    }

    // ============================================
    // Performance Monitoring
    // ============================================

    class PerformanceMonitor {
        constructor() {
            this.init();
        }

        init() {
            if ('PerformanceObserver' in window) {
                this.observePerformance();
            }
        }

        observePerformance() {
            // Observe Largest Contentful Paint
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
            });

            try {
                lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                // Browser doesn't support LCP
            }
        }
    }

    // ============================================
    // Initialize Everything
    // ============================================

    function init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initModules);
        } else {
            initModules();
        }
    }

    function initModules() {
        new Navigation();
        new ContactForm();
        new ScrollAnimations();
        new LazyLoader();
        new BackToTop();
        new ActiveSection();
        new PerformanceMonitor();

        // Add loaded class to body
        document.body.classList.add('loaded');
    }

    // Start the app
    init();

})();
