document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       HEADER SCROLL EFFECT
       ========================================= */
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* =========================================
       MOBILE MENU TOGGLE
       ========================================= */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');

    // Toggle menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    /* =========================================
       SMOOTH SCROLLING FOR ANCHOR LINKS
       ========================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            // Skip if it's just "#"
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                // Calculate position with header offset
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* =========================================
       FAQ ACCORDION
       ========================================= */
    const accordionBtns = document.querySelectorAll('.accordion-btn');

    accordionBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Toggle active class on button
            this.classList.toggle('active');

            // Toggle content visibility
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                // It's open, close it
                content.style.maxHeight = null;
            } else {
                // It's closed, open it
                // Close other open items (optional, remove if you want multiple open)
                accordionBtns.forEach(otherBtn => {
                    if (otherBtn !== this && otherBtn.classList.contains('active')) {
                        otherBtn.classList.remove('active');
                        otherBtn.nextElementSibling.style.maxHeight = null;
                    }
                });

                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    /* =========================================
       AFFILIATE LINK CLICK TRACKING (Optional)
       ========================================= */
    // You can add Google Analytics or Facebook Pixel tracking here
    const affiliateLinks = document.querySelectorAll('a[href*="amazon.com"]');

    affiliateLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Example console log for tracking
            // console.log('Affiliate link clicked:', link.href);

            // In a real scenario, you might send an event to your analytics platform
            // gtag('event', 'click', {
            //     'event_category': 'affiliate_link',
            //     'event_label': link.closest('.product-card').querySelector('h3').innerText
            // });
        });
    });
});
