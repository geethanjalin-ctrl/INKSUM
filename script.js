/**
 * INKSUM Creative Studio - Interactivity Scripts
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Navigation Header Scroll Effect
    // ==========================================
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initially in case page is refreshed while scrolled down

    // ==========================================
    // 2. Mobile Responsive Navigation Menu
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open'); // Prevent scrolling when menu is open
    };

    const closeMenu = () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    };

    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleMenu);
    }

    // Mobile dropdown toggle click
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const hasDropdown = document.querySelector('.has-dropdown');
    
    if (dropdownToggle && hasDropdown) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault(); // Stop navigation to #services on mobile
                hasDropdown.classList.toggle('active');
            }
        });
    }

    // Close mobile menu when clicking any link that isn't the dropdown toggle
    const menuLinks = navMenu.querySelectorAll('a:not(.dropdown-toggle)');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
            if (hasDropdown) {
                hasDropdown.classList.remove('active');
            }
        });
    });

    // Close menu when resizing screen past tablet width
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

    // ==========================================
    // 3. Scroll Reveal & Statistics Counter Animations
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    // Number counter animation function (smooth 60fps via requestAnimationFrame)
    const animateCount = (element, targetValue, suffix = '', duration = 2000) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * targetValue);
            element.innerText = currentValue + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerText = targetValue + suffix;
            }
        };
        window.requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Trigger animations for statistics numbers
                    if (entry.target.classList.contains('about-stats-panel')) {
                        const countElements = entry.target.querySelectorAll('[data-count]');
                        countElements.forEach(el => {
                            const target = parseInt(el.getAttribute('data-count'), 10);
                            const suffix = el.getAttribute('data-suffix') || '';
                            animateCount(el, target, suffix);
                        });
                    }
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        revealElements.forEach(element => {
            element.classList.add('active');
            if (element.classList.contains('about-stats-panel')) {
                const countElements = element.querySelectorAll('[data-count]');
                countElements.forEach(el => {
                    el.innerText = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
                });
            }
        });
    }

    // ==========================================
    // 4. Testimonial Slider / Carousel
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const indicators = document.querySelectorAll('.testimonial-indicators .indicator');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoPlayTimer = null;
    const autoPlayInterval = 6000; // 6 seconds

    const showSlide = (index) => {
        // Handle boundary wraps
        if (index >= slideCount) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slideCount - 1;
        } else {
            currentSlide = index;
        }

        // Toggle classes
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        indicators.forEach((indicator, i) => {
            if (i === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startAutoPlay = () => {
        stopAutoPlay(); // Safety reset
        autoPlayTimer = setInterval(nextSlide, autoPlayInterval);
    };

    const stopAutoPlay = () => {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
        }
    };

    // Event listeners for prev/next buttons
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay(); // Restart timer on manual interaction
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay(); // Restart timer on manual interaction
        });
    }

    // Event listeners for indicators
    indicators.forEach((indicator, i) => {
        indicator.addEventListener('click', () => {
            showSlide(i);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Start auto slider if elements exist
    if (slideCount > 1) {
        startAutoPlay();
    }

    // ==========================================
    // 5. Contact Form Submission (Mock Handler)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform mock success feedback
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;

            // Disable submit button during mock submit transition
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

            setTimeout(() => {
                // Show success animation
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                successMsg.style.display = 'inline-flex';
                contactForm.reset();

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);

            }, 1200); // 1.2s delay simulating server-roundtrip
        });
    }

    // ==========================================
    // 6. Blog Snippet Modal Lightbox Controls
    // ==========================================
    const blogModal = document.getElementById('blogModal');
    const modalTag = document.getElementById('modalTag');
    const modalClient = document.getElementById('modalClient');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeModal = document.getElementById('closeModal');
    const snippetToggles = document.querySelectorAll('.btn-snippet-toggle');

    const openBlogModal = (card) => {
        if (!blogModal || !card) return;
        
        // Extract content from card
        const tag = card.querySelector('.blog-tag')?.innerText || '';
        const client = card.querySelector('.blog-client')?.innerText || '';
        const title = card.querySelector('.blog-title')?.innerText || '';
        const bodyContent = card.querySelector('.blog-snippet-drawer')?.innerHTML || '';
        
        // Populate modal
        if (modalTag) modalTag.innerText = tag;
        if (modalClient) modalClient.innerText = client;
        if (modalTitle) modalTitle.innerText = title;
        if (modalBody) modalBody.innerHTML = bodyContent;
        
        // Show modal
        blogModal.classList.add('active');
        document.body.classList.add('modal-open');
    };

    const closeBlogModal = () => {
        if (!blogModal) return;
        blogModal.classList.remove('active');
        document.body.classList.remove('modal-open');
    };

    // Toggle button listeners
    snippetToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const card = toggle.closest('.blog-card');
            openBlogModal(card);
        });
    });

    // Close buttons listeners
    if (closeModal) {
        closeModal.addEventListener('click', closeBlogModal);
    }

    // Close on clicking outside the modal box
    if (blogModal) {
        blogModal.addEventListener('click', (e) => {
            if (e.target === blogModal) {
                closeBlogModal();
            }
        });
    }

    // Modal CTA (Discuss Content Strategy) click handler
    const modalCtaBtn = document.getElementById('modalCtaBtn');
    if (modalCtaBtn) {
        modalCtaBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Close the modal
            closeBlogModal();
            
            // Pre-select service select value to 'content'
            const serviceSelect = document.getElementById('service');
            if (serviceSelect) {
                serviceSelect.value = 'content';
            }
            
            // Scroll to the contact section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
                
                // Focus the first input field in the contact form after scroll finishes
                setTimeout(() => {
                    const nameInput = document.getElementById('name');
                    if (nameInput) {
                        nameInput.focus();
                    }
                }, 800);
            }
        });
    }

});
