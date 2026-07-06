/**
 * INKSUM Creative Studio - Interactivity Scripts
 */

document.addEventListener('DOMContentLoaded', () => {

    // Load EmailJS SDK dynamically
    (function() {
        const script = document.createElement('script');
        script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
        script.onload = function() {
            emailjs.init("-6sPRKvffRbokaMrB");
        };
        document.head.appendChild(script);
    })();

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

    // Dropdown toggle click (Universal Click Activation)
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    const hasDropdown = document.querySelector('.has-dropdown');
    
    if (dropdownToggle && hasDropdown) {
        dropdownToggle.addEventListener('click', (e) => {
            e.preventDefault(); // Stop default hash link navigation
            e.stopPropagation(); // Prevent immediately closing via document click
            hasDropdown.classList.toggle('active');
        });
    }

    // Close dropdown when clicking anywhere outside of it
    document.addEventListener('click', (e) => {
        if (hasDropdown && !hasDropdown.contains(e.target)) {
            hasDropdown.classList.remove('active');
        }
    });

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
    const counter = document.getElementById('testimonialCounter');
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

        if (counter) {
            counter.textContent = `${String(currentSlide + 1).padStart(2, '0')} / ${String(slideCount).padStart(2, '0')}`;
        }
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

    // Start auto slider if elements exist
    if (slideCount > 1) {
        startAutoPlay();
    }

    // ==========================================
    // 5. Contact Form Submission (Mock Handler)
    // ==========================================
    const forms = document.querySelectorAll('form.contact-form');
    
    forms.forEach(form => {
        // 1. Inject WhatsApp field after Email field dynamically
        const emailInput = form.querySelector('input[type="email"]');
        const emailGroup = emailInput ? emailInput.closest('.form-group') : null;
        
        let whatsappGroup = null;
        if (emailGroup && !form.querySelector('#whatsapp')) {
            whatsappGroup = document.createElement('div');
            whatsappGroup.className = 'form-group';
            whatsappGroup.innerHTML = `
                <label for="whatsapp" class="form-label">WhatsApp Number</label>
                <div class="phone-input-group">
                    <select id="countryCode" class="form-input" required>
                        <option value="+91" selected>+91 (IN)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+61">+61 (AU)</option>
                        <option value="+971">+971 (AE)</option>
                        <option value="+65">+65 (SG)</option>
                        <option value="+33">+33 (FR)</option>
                        <option value="+49">+49 (DE)</option>
                        <option value="+81">+81 (JP)</option>
                        <option value="+92">+92 (PK)</option>
                        <option value="+880">+880 (BD)</option>
                        <option value="+94">+94 (LK)</option>
                        <option value="+977">+977 (NP)</option>
                    </select>
                    <input type="tel" id="whatsapp" class="form-input" placeholder="98765 43210" required>
                </div>
            `;
            emailGroup.parentNode.insertBefore(whatsappGroup, emailGroup.nextSibling);
        }

        // 2. Inject Service field if missing dynamically
        const serviceSelect = form.querySelector('#service');
        if (!serviceSelect && emailGroup) {
            const serviceGroup = document.createElement('div');
            serviceGroup.className = 'form-group';
            serviceGroup.innerHTML = `
                <label for="service" class="form-label">What Service Do You Need?</label>
                <select id="service" class="form-input" required>
                    <option value="" disabled selected>Select a service</option>
                    <option value="content">Content & Copywriting</option>
                    <option value="web">Website Building</option>
                    <option value="both">Both (Content + Website)</option>
                </select>
            `;
            const referenceNode = whatsappGroup || emailGroup;
            referenceNode.parentNode.insertBefore(serviceGroup, referenceNode.nextSibling);
        }
        
        // 2. Replace submit button with dual buttons & trust note dynamically
        const oldSubmit = form.querySelector('button[type="submit"]');
        if (oldSubmit) {
            const actionsWrapper = document.createElement('div');
            actionsWrapper.className = 'form-actions-wrapper';
            actionsWrapper.style.marginTop = '24px';
            actionsWrapper.innerHTML = `
                <div class="form-actions" style="display: flex; gap: 16px; flex-wrap: wrap;">
                    <button type="submit" class="btn btn-primary btn-submit-email" style="flex: 1; min-width: 200px;">
                        <i class="fa-solid fa-envelope" style="margin-right: 8px;"></i> Send via Email
                    </button>
                    <button type="button" class="btn btn-outline-gold btn-submit-whatsapp" style="flex: 1; min-width: 200px;">
                        <i class="fa-brands fa-whatsapp" style="margin-right: 8px; font-size: 16px;"></i> Chat on WhatsApp
                    </button>
                </div>
                <p class="form-trust-note" style="font-size: 12px; color: var(--text-muted); text-align: center; margin-top: 16px; margin-bottom: 0;">
                    <i class="fa-solid fa-lock" style="margin-right: 4px;"></i> Your information is kept private. We typically respond within 24 hours. No spam, ever.
                </p>
            `;
            oldSubmit.parentNode.replaceChild(actionsWrapper, oldSubmit);
        }

        // Inline validation error helpers
        const showError = (input, msg) => {
            input.classList.add('input-error');
            const container = input.id === 'whatsapp' ? input.closest('.phone-input-group').parentNode : input.parentNode;
            let err = container.querySelector('.validation-error');
            if (!err) {
                err = document.createElement('div');
                err.className = 'validation-error';
                err.style.color = '#ff6b6b';
                err.style.fontSize = '12px';
                err.style.marginTop = '4px';
                container.appendChild(err);
            }
            err.textContent = msg;
            err.style.display = 'block';
        };

        const clearError = (input) => {
            input.classList.remove('input-error');
            const container = input.id === 'whatsapp' ? input.closest('.phone-input-group').parentNode : input.parentNode;
            const err = container.querySelector('.validation-error');
            if (err) err.style.display = 'none';
        };

        const validateForm = (isWhatsApp) => {
            let isValid = true;
            
            const nameIn = form.querySelector('input[placeholder="John Doe"]');
            const emailIn = form.querySelector('input[type="email"]');
            const whatsappIn = form.querySelector('#whatsapp');
            const selectIn = form.querySelector('select:not(#countryCode)');
            const msgIn = form.querySelector('textarea');

            // Name validation
            if (nameIn) {
                if (!nameIn.value.trim()) {
                    showError(nameIn, 'Please enter your name.');
                    isValid = false;
                } else {
                    clearError(nameIn);
                }
            }
            
            // Email validation
            if (emailIn) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const emailVal = emailIn.value.trim();
                if (!isWhatsApp) {
                    // Required for Email
                    if (!emailVal) {
                        showError(emailIn, 'Please enter your email address.');
                        isValid = false;
                    } else if (!emailRegex.test(emailVal)) {
                        showError(emailIn, 'Please enter a valid email address.');
                        isValid = false;
                    } else {
                        clearError(emailIn);
                    }
                } else {
                    // Optional for WhatsApp
                    if (emailVal && !emailRegex.test(emailVal)) {
                        showError(emailIn, 'Please enter a valid email address.');
                        isValid = false;
                    } else {
                        clearError(emailIn);
                    }
                }
            }

            // WhatsApp validation
            if (whatsappIn) {
                const phoneRegex = /^[0-9\s-]{7,15}$/;
                if (!whatsappIn.value.trim()) {
                    showError(whatsappIn, 'Please enter your WhatsApp number.');
                    isValid = false;
                } else if (!phoneRegex.test(whatsappIn.value.trim())) {
                    showError(whatsappIn, 'Please enter a valid WhatsApp number (7-15 digits).');
                    isValid = false;
                } else {
                    clearError(whatsappIn);
                }
            }

            // Select Service validation
            if (selectIn) {
                if (!selectIn.value) {
                    showError(selectIn, 'Please select a service option.');
                    isValid = false;
                } else {
                    clearError(selectIn);
                }
            }

            // Project Details validation
            if (msgIn) {
                if (!msgIn.value.trim()) {
                    showError(msgIn, 'Please enter your project details.');
                    isValid = false;
                } else {
                    clearError(msgIn);
                }
            }

            return isValid;
        };

        // Event listener for WhatsApp button
        const whatsappBtn = form.querySelector('.btn-submit-whatsapp');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', () => {
                if (validateForm(true)) {
                    const name = form.querySelector('input[placeholder="John Doe"]').value.trim();
                    const email = form.querySelector('input[type="email"]').value.trim();
                    const country = form.querySelector('#countryCode').value;
                    const phone = form.querySelector('#whatsapp').value.trim();
                    const select = form.querySelector('select:not(#countryCode)');
                    const service = select ? select.options[select.selectedIndex].text : 'Brand Strategy & Design';
                    const details = form.querySelector('textarea').value.trim();

                    const fullPhone = `${country} ${phone}`;
                    const messageText = `Hello INKSUM,\n\nI'm interested in your services and would like to discuss my project.\n\nName: ${name}\nEmail: ${email || 'N/A'}\nWhatsApp: ${fullPhone}\nService: ${service}\nProject Details: ${details}`;

                    const encodedText = encodeURIComponent(messageText);
                    const whatsappUrl = `https://wa.me/919080686827?text=${encodedText}`;
                    window.open(whatsappUrl, '_blank');
                }
            });
        }

        // Event listener for Email submit
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm(false)) {
                if (typeof emailjs === 'undefined') {
                    showErrorModal("Email client is still initializing. Please wait a second and try again.");
                    return;
                }

                const submitBtn = form.querySelector('.btn-submit-email');
                const originalBtnText = submitBtn.innerHTML;

                // Disable button and show sending state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

                const name = form.querySelector('input[placeholder="John Doe"]').value.trim();
                const email = form.querySelector('input[type="email"]').value.trim();
                const country = form.querySelector('#countryCode').value;
                const phone = form.querySelector('#whatsapp').value.trim();
                const select = form.querySelector('select:not(#countryCode)');
                const service = select ? select.options[select.selectedIndex].text : 'Brand Strategy & Design';
                const details = form.querySelector('textarea').value.trim();

                const fullPhone = `${country} ${phone}`;
                const templateParams = {
                    name: name,
                    from_name: name,
                    email: email,
                    from_email: email,
                    whatsapp: fullPhone,
                    whatsapp_number: fullPhone,
                    service: service,
                    selected_service: service,
                    message: details,
                    project_details: details,
                    submission_time: new Date().toLocaleString()
                };

                // Send Primary Email
                emailjs.send("service_a8zb0jt", "template_mqtvd3i", templateParams)
                    .then(() => {
                        // Success! Trigger Auto Reply in background
                        emailjs.send("service_a8zb0jt", "template_p4pl5mm", templateParams)
                            .catch(err => console.error("Auto Reply failed to send:", err));

                        // Reset form and state
                        submitBtn.innerHTML = originalBtnText;
                        submitBtn.disabled = false;
                        form.reset();
                        showSuccessModal();
                    })
                    .catch(err => {
                        console.error("Email send failed:", err);
                        submitBtn.innerHTML = originalBtnText;
                        submitBtn.disabled = false;
                        showErrorModal(err.text || "Unable to send your message.");
                    });
            }
        });
    });

    // Helper function to render success modal overlay
    const showSuccessModal = () => {
        let modalOverlay = document.querySelector('.success-modal-overlay');
        if (!modalOverlay) {
            modalOverlay = document.createElement('div');
            modalOverlay.className = 'success-modal-overlay';
            modalOverlay.innerHTML = `
                <div class="success-modal-container">
                    <button class="success-modal-close-btn" aria-label="Close modal">&times;</button>
                    <i class="fa-solid fa-circle-check success-modal-icon"></i>
                    <h3 class="success-modal-title">Message Sent Successfully</h3>
                    <div class="success-modal-message">
                        <p>Thank you for reaching out to INKSUM.</p>
                        <p>We've received your project enquiry successfully.</p>
                        <p>Our team will carefully review your requirements and get back to you within 24 hours.</p>
                        <p>We look forward to creating something exceptional together.</p>
                    </div>
                    <button class="btn btn-primary success-modal-btn">Return to Website</button>
                </div>
            `;
            document.body.appendChild(modalOverlay);

            const closeBtn = modalOverlay.querySelector('.success-modal-close-btn');
            const returnBtn = modalOverlay.querySelector('.success-modal-btn');

            const closeModal = () => {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    modalOverlay.style.display = 'none';
                }, 300);
            };

            closeBtn.addEventListener('click', closeModal);
            returnBtn.addEventListener('click', closeModal);
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) closeModal();
            });
        }

        modalOverlay.style.display = 'flex';
        modalOverlay.offsetHeight; // force reflow
        modalOverlay.classList.add('active');
    };

    const showErrorModal = (message) => {
        let modalOverlay = document.querySelector('.error-modal-overlay');
        if (!modalOverlay) {
            modalOverlay = document.createElement('div');
            modalOverlay.className = 'success-modal-overlay error-modal-overlay';
            modalOverlay.innerHTML = `
                <div class="success-modal-container" style="border-color: #ff6b6b; box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 107, 107, 0.05);">
                    <button class="success-modal-close-btn" aria-label="Close modal">&times;</button>
                    <i class="fa-solid fa-circle-xmark success-modal-icon" style="color: #ff6b6b;"></i>
                    <h3 class="success-modal-title">Sending Failed</h3>
                    <div class="success-modal-message">
                        <p>${message}</p>
                        <p>Please try again in a few moments or contact us directly via WhatsApp.</p>
                    </div>
                    <div style="display: flex; gap: 16px; margin-top: 24px;">
                        <button class="btn btn-primary success-modal-btn error-retry-btn" style="flex: 1;">Try Again</button>
                        <a href="https://wa.me/919080686827" target="_blank" class="btn btn-outline-gold" style="flex: 1; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; padding: 0 16px; box-sizing: border-box; height: 48px; border-radius: 100px; font-size: 14px; font-weight: 600;">
                            <i class="fa-brands fa-whatsapp" style="margin-right: 8px;"></i> WhatsApp
                        </a>
                    </div>
                </div>
            `;
            document.body.appendChild(modalOverlay);

            const closeBtn = modalOverlay.querySelector('.success-modal-close-btn');
            const retryBtn = modalOverlay.querySelector('.error-retry-btn');

            const closeModal = () => {
                modalOverlay.classList.remove('active');
                setTimeout(() => {
                    modalOverlay.style.display = 'none';
                }, 300);
            };

            closeBtn.addEventListener('click', closeModal);
            retryBtn.addEventListener('click', closeModal);
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) closeModal();
            });
        } else {
            modalOverlay.querySelector('.success-modal-message p:first-child').textContent = message;
        }

        modalOverlay.style.display = 'flex';
        modalOverlay.offsetHeight; // force reflow
        modalOverlay.classList.add('active');
    };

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
