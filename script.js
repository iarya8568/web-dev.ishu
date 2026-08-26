document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Active Link on Scroll
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. EmailJS Form Submission Logic
    const form = document.getElementById("portfolio-form");
    const status = document.getElementById("form-status");
    const button = document.getElementById("submit-btn");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = form.querySelector('input[name="name"]').value.trim();
            const email = form.querySelector('input[name="email"]').value.trim().toLowerCase();
            const message = form.querySelector('textarea[name="message"]').value.trim();

            // 🛑 FAKE EMAIL CHECKER
            const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com"];
            const emailDomain = email.split('@')[1];

            if (!allowedDomains.includes(emailDomain)) {
                status.innerHTML = "✗ Please enter a valid email address (e.g., name@gmail.com)";
                status.style.color = "#ef4444";
                return;
            }

            // Message validation rules hata diye gaye hain, ab har tarah ka message allow hoga.

            button.innerText = "Sending to Email...";
            button.disabled = true;

            const templateParams = {
                from_name: name,
                from_email: email,
                message: message
            };

            // EmailJS Send Process
            emailjs.send('service_x159k5m', 'template_eg1ke0b', templateParams)
                .then(function (response) {
                    status.innerHTML = "✓ Message sent directly to your Email!";
                    status.style.color = "#06b6d4";
                    form.reset();
                    button.innerText = "Send Message";
                    button.disabled = false;
                }, function (error) {
                    status.innerHTML = "✗ Failed to send message.";
                    status.style.color = "#ef4444";
                    button.innerText = "Send Message";
                    button.disabled = false;
                });
        });
    }
});