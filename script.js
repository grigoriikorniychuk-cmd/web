// ============================================
// FRIDA BURGER - JavaScript Functionality
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Navigation scroll effect
    initNavigation();
    
    // Menu category filter
    initMenuFilter();
    
    // Smooth scroll for anchor links
    initSmoothScroll();
    
    // Scroll animations
    initScrollAnimations();
    
    // Mobile menu
    initMobileMenu();
});

// ============================================
// Navigation
// ============================================

function initNavigation() {
    const nav = document.getElementById('nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class when scrolled down
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// Menu Filter
// ============================================

function initMenuFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.dataset.category;
            
            // Filter items
            menuItems.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ============================================
// Smooth Scroll
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                document.body.classList.remove('menu-open');
            }
        });
    });
}

// ============================================
// Scroll Animations
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animateElements = document.querySelectorAll(
        '.feature-card, .menu-item, .gallery-item, .contact-card'
    );
    
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// Add animate-in class styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ============================================
// Mobile Menu
// ============================================

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
            
            // Create mobile menu if doesn't exist
            let mobileNav = document.querySelector('.mobile-nav');
            
            if (!mobileNav) {
                mobileNav = document.createElement('div');
                mobileNav.className = 'mobile-nav';
                mobileNav.innerHTML = `
                    <div class="mobile-nav-content">
                        <ul>
                            <li><a href="#about">О нас</a></li>
                            <li><a href="#menu">Меню</a></li>
                            <li><a href="#gallery">Галерея</a></li>
                            <li><a href="#contacts">Контакты</a></li>
                        </ul>
                        <a href="tel:+79298260808" class="mobile-phone">
                            +7 (929) 826-08-08
                        </a>
                    </div>
                `;
                document.body.appendChild(mobileNav);
                
                // Add styles for mobile nav
                const mobileStyles = document.createElement('style');
                mobileStyles.textContent = `
                    .mobile-nav {
                        position: fixed;
                        inset: 0;
                        background: rgba(13, 13, 13, 0.98);
                        z-index: 999;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        opacity: 0;
                        visibility: hidden;
                        transition: all 0.3s ease;
                    }
                    
                    body.menu-open .mobile-nav {
                        opacity: 1;
                        visibility: visible;
                    }
                    
                    .mobile-nav-content {
                        text-align: center;
                    }
                    
                    .mobile-nav ul {
                        display: flex;
                        flex-direction: column;
                        gap: 24px;
                        margin-bottom: 40px;
                    }
                    
                    .mobile-nav a {
                        font-size: 1.5rem;
                        font-weight: 600;
                        color: white;
                        text-decoration: none;
                    }
                    
                    .mobile-phone {
                        display: inline-block;
                        padding: 16px 32px;
                        background: linear-gradient(135deg, #C41E3A 0%, #8B0000 100%);
                        border-radius: 100px;
                        font-size: 1.25rem !important;
                    }
                    
                    body.menu-open .mobile-menu-btn span:nth-child(1) {
                        transform: rotate(45deg) translate(5px, 5px);
                    }
                    
                    body.menu-open .mobile-menu-btn span:nth-child(2) {
                        opacity: 0;
                    }
                    
                    body.menu-open .mobile-menu-btn span:nth-child(3) {
                        transform: rotate(-45deg) translate(7px, -6px);
                    }
                    
                    body.menu-open {
                        overflow: hidden;
                    }
                `;
                document.head.appendChild(mobileStyles);
                
                // Add click handlers to mobile nav links
                mobileNav.querySelectorAll('a').forEach(link => {
                    link.addEventListener('click', () => {
                        document.body.classList.remove('menu-open');
                    });
                });
            }
        });
    }
}

// ============================================
// Parallax Effect on Hero
// ============================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-img-wrapper');
    
    if (hero && scrolled < window.innerHeight) {
        const parallaxElements = document.querySelectorAll('.float-element');
        parallaxElements.forEach((el, i) => {
            const speed = (i + 1) * 0.05;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// ============================================
// Console Easter Egg
// ============================================

console.log(`
%c🍔 FRIDA BURGER 🌮
%cВдохновлено искусством Фриды Кало

Разработано с ❤️ для кафе на набережной Новороссийска
`, 
'color: #C41E3A; font-size: 24px; font-weight: bold;',
'color: #FFD700; font-size: 14px;'
);

