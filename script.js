

// Mobile navigation menu

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    const isOpen = navMenu.classList.contains('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
});

// Smooth navigation and active link highlighting

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', function () {

        navLinks.forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');

        // Close mobile menu after selecting a link
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
    });
});

// Reveal sections while scrolling

const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

// Update footer year automatically

const year = new Date().getFullYear();

const footerYear = document.querySelector('#year');

if (footerYear) {
    footerYear.textContent = year;
}
