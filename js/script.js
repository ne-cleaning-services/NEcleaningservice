/* ==========================================================================
   NE Cleaning Services - JavaScript
   Works with Netlify Forms (free hosting, no PHP needed)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {

    // --------------------------------------------------------------
    // Mobile Navigation Toggle
    // --------------------------------------------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when clicking a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // --------------------------------------------------------------
    // Contact Form Handling (Netlify Forms)
    // --------------------------------------------------------------
    const forms = document.querySelectorAll('form');

    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const originalBtnText = btn.textContent;
            const messageDiv = document.getElementById('formMessage');

            // Show loading state
            btn.textContent = 'Sending...';
            btn.disabled = true;
            messageDiv.style.display = 'none';
            messageDiv.style.color = '#333';

            // Collect form data
            const formData = new FormData(form);

            // Submit to the same page (Netlify Forms captures it)
            fetch(window.location.href, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok || response.status === 200) {
                    // Success — send the visitor to the thank-you page
                    const action = form.getAttribute('action') || '/thank-you';
                    messageDiv.textContent = 'Thank you! Redirecting…';
                    messageDiv.style.color = '#34A853';
                    messageDiv.style.display = 'block';
                    form.reset();
                    window.location.href = action;
                } else {
                    throw new Error('Submission failed');
                }
            })
            .catch(error => {
                messageDiv.textContent = 'Failed to send. Please try again or call us at 7896414474.';
                messageDiv.style.color = '#EE1C25';
                messageDiv.style.display = 'block';
            })
            .finally(() => {
                btn.textContent = originalBtnText;
                btn.disabled = false;
            });
        });
    });

    // --------------------------------------------------------------
    // FAQ Accordion
    // --------------------------------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });

    // --------------------------------------------------------------
    // Phone link click tracking (optional analytics hook)
    // --------------------------------------------------------------
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Could send analytics event here
        });
    });

});