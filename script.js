/* ============================================ */
/* JAVASCRIPT MASTERPIECE - Brian Kiprono       */
/* All rights reserved - 2026                   */
/* ============================================ */

(function() {
    'use strict';

    // ============================================
    // 1. PRELOADER
    // ============================================
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(function() {
                preloader.classList.add('fade-out');
                setTimeout(function() {
                    preloader.style.display = 'none';
                }, 800);
            }, 1500);
        }
    });

    // ============================================
    // 2. CUSTOM CURSOR
    // ============================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (cursorDot && cursorRing) {
        document.addEventListener('mousemove', function(e) {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
            cursorRing.style.left = e.clientX + 'px';
            cursorRing.style.top = e.clientY + 'px';
        });

        const interactiveElements = document.querySelectorAll('a, button, .btn, .service-card, .work-item, .nav-link, .filter-btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', function() {
                cursorDot.classList.add('hover');
                cursorRing.classList.add('hover');
            });
            el.addEventListener('mouseleave', function() {
                cursorDot.classList.remove('hover');
                cursorRing.classList.remove('hover');
            });
        });

        if ('ontouchstart' in window) {
            cursorDot.style.display = 'none';
            cursorRing.style.display = 'none';
        }
    }

    // ============================================
    // 3. NAVIGATION - Sticky + Mobile Toggle
    // ============================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // 4. TYPED TEXT ANIMATION
    // ============================================
    function initTypedText() {
        const typedElement = document.getElementById('typed-text');
        if (!typedElement) return;

        const roles = [
            'Senior Graphic Designer',
            'Brand Identity Designer',
            'UI/UX Enthusiast',
            'Motion Graphics Artist',
            'Creative Director',
            'Visual Storyteller'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let currentText = '';

        function typeEffect() {
            const fullText = roles[roleIndex];
            
            if (isDeleting) {
                currentText = fullText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = fullText.substring(0, charIndex + 1);
                charIndex++;
            }

            typedElement.textContent = currentText;

            if (!isDeleting && charIndex === fullText.length) {
                setTimeout(() => {
                    isDeleting = true;
                    setTimeout(typeEffect, 1000);
                }, 2500);
                return;
            }

            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeEffect, 500);
                return;
            }

            const speed = isDeleting ? 50 : 100;
            setTimeout(typeEffect, speed);
        }

        typeEffect();
    }

    initTypedText();

    // ============================================
    // 5. STAT COUNTER ANIMATION
    // ============================================
    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        if (statNumbers.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const count = parseInt(target.getAttribute('data-count'));
                    let current = 0;
                    const increment = count / 60;
                    
                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= count) {
                            target.textContent = count + '+';
                            clearInterval(counter);
                        } else {
                            target.textContent = Math.floor(current) + '+';
                        }
                    }, 20);
                    
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => observer.observe(stat));
    }

    animateCounters();

    // ============================================
    // 6. PORTFOLIO FILTER
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item');

    if (filterBtns.length > 0 && workItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const filter = this.getAttribute('data-filter');

                workItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ============================================
    // 7. SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // 8. BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // 9. CONTACT FORM (with validation)
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if (!name || !email || !message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Thank you! Your message has been sent successfully. I will get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // ============================================
    // 10. NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type = 'success') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            </div>
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: '99999',
            background: type === 'success' ? '#1a1c22' : '#2d1a1a',
            border: `1px solid ${type === 'success' ? 'rgba(212,163,115,0.3)' : 'rgba(255,0,0,0.3)'}`,
            padding: '1rem 2rem',
            borderRadius: '12px',
            color: '#fff',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            maxWidth: '450px',
            transform: 'translateX(100%)',
            opacity: '0',
            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            backdropFilter: 'blur(20px)',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.95rem'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 100);
        
        notification.querySelector('.notification-close').addEventListener('click', function() {
            closeNotification(notification);
        });
        
        setTimeout(() => {
            closeNotification(notification);
        }, 6000);
    }
    
    function closeNotification(notification) {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }

    // ============================================
    // 11. PARALLAX EFFECT ON HERO SHAPES (Horizontal Only)
    // ============================================
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');
    
    if (hero && shapes.length > 0) {
        hero.addEventListener('mousemove', function(e) {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            shapes.forEach((shape, index) => {
                const speed = 20 + (index * 10);
                // FIXED: Only horizontal movement (no vertical)
                const moveX = (x - 0.5) * speed;
                shape.style.transform = `translateX(${moveX}px)`;
            });
        });
    }

    // ============================================
    // 12. INTERSECTION OBSERVER FOR ANIMATIONS
    // ============================================
    if ('IntersectionObserver' in window) {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                easing: 'ease-out-cubic',
                once: true,
                offset: 100,
                delay: 50
            });
        }
        
        const sections = document.querySelectorAll('section, .hero, footer');
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('section-visible');
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => sectionObserver.observe(section));
    }

    // ============================================
    // 13. PARTICLES.JS CONFIGURATION
    // ============================================
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#d4a373'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.05,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#d4a373',
                    opacity: 0.15,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'grab'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                }
            },
            retina_detect: true
        });
    }

    // ============================================
    // 14. CONSOLE GREETING
    // ============================================
    console.log('%c✨ Brian Kiprono — Senior Graphic Designer ✨', 'font-size: 20px; font-weight: bold; color: #d4a373;');
    console.log('%cCrafting premium visual identities from Nairobi, Kenya 🇰🇪', 'font-size: 14px; color: #8a827a;');
    console.log('%c📧 kiprono.brian.rotich@gmail.com', 'font-size: 13px; color: #8a827a;');
    console.log('%c🔗 https://github.com/Brian-kiprono', 'font-size: 13px; color: #8a827a;');
    console.log('%c💼 https://www.linkedin.com/in/brian-kiprono-b49354384', 'font-size: 13px; color: #8a827a;');
    console.log('%c📱 +254 0792 217 375', 'font-size: 13px; color: #8a827a;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'font-size: 12px; color: #6b645c;');
    console.log('%c🚀 120+ Projects | 18 Countries | 7+ Years Experience', 'font-size: 13px; color: #d4a373;');
    console.log('%c💡 "Design is not just what it looks like. Design is how it works."', 'font-size: 12px; color: #6b645c; font-style: italic;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'font-size: 12px; color: #6b645c;');

})();