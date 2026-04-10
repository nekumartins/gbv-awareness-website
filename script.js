/* ================================
   SafeHaven — JavaScript
   ================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    const hotlineBanner = document.getElementById('hotline-banner');

    function handleNavScroll() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
            hotlineBanner.style.transform = 'translateY(-100%)';
            hotlineBanner.style.position = 'fixed';
            hotlineBanner.style.top = '0';
            hotlineBanner.style.left = '0';
            hotlineBanner.style.right = '0';
            hotlineBanner.style.zIndex = '999';
        } else {
            navbar.classList.remove('scrolled');
            hotlineBanner.style.transform = 'translateY(0)';
            hotlineBanner.style.position = 'relative';
        }
    }

    window.addEventListener('scroll', handleNavScroll);

    // --- Mobile Nav Toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // --- Active Nav Link Highlighting ---
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function highlightActiveSection() {
        const scrollPos = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);

    // --- Stat Counter Animation ---
    function animateCounters() {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const isPercentage = stat.textContent.includes('%');
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(target * easeOut);

                if (target >= 1000000) {
                    stat.textContent = (current / 1000000).toFixed(0) + 'M+';
                } else if (isPercentage) {
                    stat.textContent = current + '%';
                } else {
                    stat.textContent = current.toLocaleString();
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    if (target >= 1000000) {
                        stat.textContent = '736M+';
                    } else if (isPercentage) {
                        stat.textContent = target + '%';
                    } else {
                        stat.textContent = target.toLocaleString();
                    }
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // Trigger counter animation when hero section is visible
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroObserver.observe(heroStats);

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll(
        '.type-card, .sign-card, .safety-card, .support-card, .report-form, .report-assurance, .quick-exit-info, .signs-cta'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // Stagger animation for cards in the same row
    document.querySelectorAll('.type-cards, .signs-grid, .safety-grid, .support-grid').forEach(container => {
        const cards = container.querySelectorAll('.reveal');
        cards.forEach((card, index) => {
            card.style.transitionDelay = `${index * 0.1}s`;
        });
    });

    // --- Form Submission ---
    const reportForm = document.getElementById('report-form');
    const successModal = document.getElementById('success-modal');
    const closeModal = document.getElementById('close-modal');

    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple validation
        const incidentType = document.getElementById('incident-type').value;
        const description = document.getElementById('incident-description').value;
        const location = document.getElementById('incident-location').value;
        const phone = document.getElementById('incident-phone').value;

        if (!incidentType || !description || !location || !phone) {
            alert('Please fill in all required fields.');
            return;
        }

        // Show success modal
        successModal.classList.add('active');
        reportForm.reset();
    });

    closeModal.addEventListener('click', () => {
        successModal.classList.remove('active');
    });

    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    // --- Quick Exit ---
    const quickExitBtn = document.getElementById('quick-exit');

    function quickExit() {
        // Replace current page with a generic safe page
        window.open('https://www.google.com', '_self');
        // Also replace history
        window.location.replace('https://www.google.com');
    }

    quickExitBtn.addEventListener('click', quickExit);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            quickExit();
        }
    });

    // --- Smooth Scroll for Anchor Links ---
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

    // --- Parallax effect on hero image ---
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
            }
        });
    }

});
