document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close menu on click of nav items
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // 2. Testimonial Carousel
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.testimonial-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 6000); // 6s duration
    }

    function resetSlideShow() {
        clearInterval(slideInterval);
        startSlideShow();
    }

    if (slides.length > 0 && dots.length > 0) {
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                showSlide(index);
                resetSlideShow();
            });
        });
        
        startSlideShow();
    }

    // 3. Video Play/Pause on Hover for Recipes
    const recipeCards = document.querySelectorAll('.recipe-card');

    recipeCards.forEach(card => {
        const video = card.querySelector('.recipe-video');
        
        if (video) {
            card.addEventListener('mouseenter', () => {
                // Play video and handle promise to avoid browser errors
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        // Playback started
                    }).catch(error => {
                        console.log('Video autoplay prevented: ', error);
                    });
                }
            });

            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0; // reset to beginning
            });
        }
    });

    // 4. Newsletter Form Submission Handling
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const submitBtn = newsletterForm.querySelector('.newsletter-btn');
            
            if (emailInput && emailInput.value) {
                // Visual success feedback
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'SUBSCRIBED';
                submitBtn.style.backgroundColor = '#dfba73';
                submitBtn.style.color = '#080c09';
                submitBtn.disabled = true;
                emailInput.disabled = true;

                setTimeout(() => {
                    emailInput.value = '';
                    emailInput.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = 'transparent';
                    submitBtn.style.color = '#fdfbf7';
                    submitBtn.disabled = false;
                }, 3000);
            }
        });
    }

    // 5. Scroll Reveal Animation using IntersectionObserver
    const revealElements = document.querySelectorAll('.feature-card, .editorial-section, .product-card, .wellness-grid');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // only reveal once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        // Set initial style programmatically
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 1s cubic-bezier(0.25, 1, 0.5, 1), transform 1s cubic-bezier(0.25, 1, 0.5, 1)';
        revealObserver.observe(el);
    });

    // 6. Booking Form Choice Chips Interactivity
    function setupChoiceChips(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            const chips = container.querySelectorAll('.chip');
            chips.forEach(chip => {
                chip.addEventListener('click', () => {
                    chips.forEach(c => c.classList.remove('selected'));
                    chip.classList.add('selected');
                });
            });
        }
    }

    setupChoiceChips('product-chips');
    setupChoiceChips('size-chips');
    setupChoiceChips('quantity-chips');

    // Helper to get selected chip value
    function getSelectedChipValue(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            const selectedChip = container.querySelector('.chip.selected');
            return selectedChip ? selectedChip.getAttribute('data-value') : '';
        }
        return '';
    }

    // Success Modal Logic
    const successModal = document.getElementById('success-modal');
    const closeSuccessModalBtn = document.getElementById('close-success-modal');

    function showSuccessModal() {
        if (successModal) {
            successModal.classList.add('active');
        }
    }

    function hideSuccessModal() {
        if (successModal) {
            successModal.classList.remove('active');
        }
    }

    if (closeSuccessModalBtn) {
        closeSuccessModalBtn.addEventListener('click', hideSuccessModal);
    }

    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                hideSuccessModal();
            }
        });
    }

    // Gathering Form Details
    function getFormData() {
        const fullName = document.getElementById('full-name').value;
        const mobileNumber = document.getElementById('mobile-number').value;
        const emailAddress = document.getElementById('email-address').value;
        const product = getSelectedChipValue('product-chips');
        const packSize = getSelectedChipValue('size-chips');
        const quantity = getSelectedChipValue('quantity-chips');
        const house = document.getElementById('delivery-house').value;
        const street = document.getElementById('delivery-street').value;
        const city = document.getElementById('delivery-city').value;
        const state = document.getElementById('delivery-state').value;
        const pin = document.getElementById('delivery-pin').value;
        const preferredDate = document.getElementById('delivery-date').value;
        const specialInstructions = document.getElementById('special-instructions').value;
        
        const paymentRadio = document.querySelector('input[name="payment-method"]:checked');
        const paymentMethod = paymentRadio ? paymentRadio.value : '';

        return {
            fullName, mobileNumber, emailAddress, product, packSize, quantity,
            house, street, city, state, pin, preferredDate, specialInstructions, paymentMethod
        };
    }

    // Form validation check
    function validateBookingForm() {
        const form = document.getElementById('booking-form');
        if (!form) return false;
        
        // Use browser default validation check
        if (!form.checkValidity()) {
            form.reportValidity();
            return false;
        }
        return true;
    }

    // "Book Your Order" Form Submit Handler
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateBookingForm()) {
                // Show success modal
                showSuccessModal();
                bookingForm.reset();
                // Select default chips again
                ['product-chips', 'size-chips', 'quantity-chips'].forEach(containerId => {
                    const container = document.getElementById(containerId);
                    if (container) {
                        const chips = container.querySelectorAll('.chip');
                        chips.forEach((c, idx) => {
                            if (idx === 0) c.classList.add('selected');
                            else c.classList.remove('selected');
                        });
                    }
                });
            }
        });
    }

    // "Order on WhatsApp" Button Click Handler
    const whatsappOrderBtn = document.getElementById('btn-whatsapp-order');
    if (whatsappOrderBtn) {
        whatsappOrderBtn.addEventListener('click', () => {
            if (validateBookingForm()) {
                const data = getFormData();
                
                // Construct pre-filled message text
                let message = `*AVERON - Premium Makhana Reservation*\n\n`;
                message += `*Personal Details:*\n`;
                message += `• Name: ${data.fullName}\n`;
                message += `• Mobile: ${data.mobileNumber}\n`;
                if (data.emailAddress) message += `• Email: ${data.emailAddress}\n`;
                
                message += `\n*Product Order:*\n`;
                message += `• Flavor: ${data.product}\n`;
                message += `• Pack Size: ${data.packSize}\n`;
                message += `• Quantity: ${data.quantity}\n`;
                
                message += `\n*Delivery Address:*\n`;
                message += `• House/Flat: ${data.house}\n`;
                message += `• Street/Area: ${data.street}\n`;
                message += `• City: ${data.city}\n`;
                message += `• State: ${data.state}\n`;
                message += `• PIN Code: ${data.pin}\n`;
                if (data.preferredDate) message += `• Preferred Date: ${data.preferredDate}\n`;
                
                message += `\n*Payment Method:* ${data.paymentMethod}\n`;
                
                if (data.specialInstructions) {
                    message += `\n*Special Instructions:*\n${data.specialInstructions}\n`;
                }
                
                // Encode and redirect
                const encodedText = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/917856825176?text=${encodedText}`;
                
                window.open(whatsappUrl, '_blank');
            }
        });
    }
});
