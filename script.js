document.addEventListener('DOMContentLoaded', () => {
    // 0. Dynamic Hamburger Menu Creation & Toggle
    const nav = document.querySelector('nav');
    if (nav) {
        const hamburger = document.createElement('div');
        hamburger.className = 'hamburger';
        hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
        nav.appendChild(hamburger);

        const navUl = nav.querySelector('ul');
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navUl.classList.toggle('show');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target)) {
                navUl.classList.remove('show');
            }
        });
    }

    // 1. Smooth Scrolling for Navbar Links
    const sectionMap = {
        'HOME': () => window.scrollTo({ top: 0, behavior: 'smooth' }),
        'ABOUT': document.querySelector('.first'),
        'PROJECTS': document.querySelector('.seconds'),
        'EXPERIENCE': document.querySelector('#skills'),
        'CONTACT': document.querySelector('#contact')
    };

    document.querySelectorAll('nav ul li a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent.trim().toUpperCase();
            const target = sectionMap[text];
            if (typeof target === 'function') {
                target();
            } else if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Close hamburger menu on link click
            const navUl = document.querySelector('nav ul');
            if (navUl) navUl.classList.remove('show');
        });
    });

    // 2. Highlight Active Navbar Link While Scrolling
    window.addEventListener('scroll', () => {
        let current = 'HOME';
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        if (window.scrollY < 50) {
            current = 'HOME';
        } else {
            const firstSec = document.querySelector('.first');
            const secondsSec = document.querySelector('.seconds');
            const skillsSec = document.querySelector('#skills');
            const contactSec = document.querySelector('#contact');

            if (contactSec && scrollPosition >= contactSec.offsetTop) {
                current = 'CONTACT';
            } else if (skillsSec && scrollPosition >= skillsSec.offsetTop) {
                current = 'EXPERIENCE';
            } else if (secondsSec && scrollPosition >= secondsSec.offsetTop) {
                current = 'PROJECTS';
            } else if (firstSec && scrollPosition >= firstSec.offsetTop) {
                current = 'ABOUT';
            }
        }

        document.querySelectorAll('nav ul li a').forEach(link => {
            if (link.textContent.trim().toUpperCase() === current) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });

    // 3. Simple Scroll Reveal Animation for Sections
    const sectionsToReveal = document.querySelectorAll('main > section');
    
    sectionsToReveal.forEach(section => {
        section.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    sectionsToReveal.forEach(section => {
        revealObserver.observe(section);
    });
});
