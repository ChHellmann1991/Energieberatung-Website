/**
 * Energie Hellmann - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');

    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            const isOpen = nav.classList.toggle('nav--open');
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });

        // Close nav when clicking on a link
        const navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                nav.classList.remove('nav--open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close nav when clicking outside
        document.addEventListener('click', function (e) {
            if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
                nav.classList.remove('nav--open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Header background on scroll
    const header = document.querySelector('.header');
    if (header) {
        let lastScroll = 0;

        window.addEventListener('scroll', function () {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
            }

            lastScroll = currentScroll;
        });
    }

    // Form validation enhancement
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.textContent = 'Wird gesendet...';
                submitBtn.disabled = true;
            }
        });
    }

    // NWG form: preselect service via ?leistung=<key>
    const nwgLeistung = document.getElementById('nwg-leistung');
    if (nwgLeistung) {
        const key = new URLSearchParams(window.location.search).get('leistung');
        if (key) {
            const option = nwgLeistung.querySelector('option[data-k="' + CSS.escape(key) + '"]');
            if (option) option.selected = true;
        }
    }

    // Campaign parameters: carry utm_* from the address bar over to internal page links.
    // Nothing is stored in the browser.
    const campaignParams = [];
    new URLSearchParams(window.location.search).forEach((value, key) => {
        if (['utm_source', 'utm_medium', 'utm_campaign', 'utm_term'].includes(key) && value) {
            campaignParams.push([key, value]);
        }
    });
    if (campaignParams.length) {
        document.querySelectorAll('a[href]:not([href^="#"])').forEach(link => {
            const url = new URL(link.href);
            if (url.origin !== window.location.origin || !/(\/|\.html)$/.test(url.pathname)) return;
            campaignParams.forEach(([key, value]) => url.searchParams.set(key, value));
            link.href = url.href;
        });
    }

    // Hidden source field in the forms: ?quelle= and/or the campaign parameters,
    // e.g. "google / cpc / ads-heizlast / heizlastberechnung"
    const sourceField = document.querySelector('input[name="Quelle (Link)"]');
    if (sourceField) {
        const query = new URLSearchParams(window.location.search);
        const campaign = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term']
            .map(key => (query.get(key) || '').slice(0, 100)).filter(Boolean).join(' / ');
        const source = (query.get('quelle') || '').slice(0, 60);
        sourceField.value = [source, campaign].filter(Boolean).join(' | ') || '\u2013';
    }

    // Animate elements on scroll (simple fade-in)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply to feature cards and process steps
    const animatedElements = document.querySelectorAll('.feature-card, .process__step');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Phone number formatting for tel: links
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function () {
            // Optional: Track phone clicks
            console.log('Phone click tracked');
        });
    });
});
