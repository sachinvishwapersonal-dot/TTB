// Tea Talks Bar - Interactive Frontend Scripts
document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('open');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('open')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-xmark');
                } else {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close mobile menu on clicking any navigation link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            });
        });

        // Close on clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-xmark');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // 2. Animated Stats Counter (Self-healing & Responsive)
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    function startCounters() {
        if (countersStarted) return;
        countersStarted = true;

        statNumbers.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target')) || 0;
            const isDecimal = target % 1 !== 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            let current = 0;
            const duration = 1600;
            const frameRate = 30;
            const totalSteps = duration / (1000 / frameRate);
            const stepIncrement = target / totalSteps;

            const timer = setInterval(() => {
                current += stepIncrement;
                if (current >= target) {
                    counter.textContent = (isDecimal ? target.toFixed(1) : Math.floor(target)) + suffix;
                    clearInterval(timer);
                } else {
                    counter.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
                }
            }, 1000 / frameRate);
        });
    }

    // Trigger counters with IntersectionObserver or Fallback
    const statsSection = document.querySelector('.stats-ribbon');
    if (statsSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    observer.unobserve(statsSection);
                }
            });
        }, { threshold: 0.2 });
        observer.observe(statsSection);
    } else {
        // Immediate start fallback
        setTimeout(startCounters, 500);
    }

    // 3. Signature Menu Tabs Filtering
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 4. Safe GSAP Animations (Guaranteed Non-Blocking)
    try {
        if (typeof gsap !== 'undefined') {
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.registerPlugin(ScrollTrigger);
            }

            // Hero entrance animation
            const tl = gsap.timeline();
            tl.from('.pill-badge', { opacity: 0, y: -15, duration: 0.5, ease: 'power2.out' })
              .from('.hero-title', { opacity: 0, y: 25, duration: 0.7, ease: 'power2.out' }, "-=0.2")
              .from('.hero-description', { opacity: 0, y: 15, duration: 0.5, ease: 'power2.out' }, "-=0.3")
              .from('.hero-cta-group', { opacity: 0, y: 15, duration: 0.5, ease: 'power2.out' }, "-=0.2")
              .from('.hero-social-proof', { opacity: 0, y: 15, duration: 0.5, ease: 'power2.out' }, "-=0.2")
              .from('.hero-main-img', { opacity: 0, scale: 0.95, duration: 0.8, ease: 'power2.out' }, "-=0.8");

            // Subtle 3D floating animation for Hero Cup
            gsap.to('.hero-main-img', {
                y: -14,
                duration: 3,
                yoyo: true,
                repeat: -1,
                ease: 'sine.inOut'
            });

            // Scroll animations if ScrollTrigger is active
            if (typeof ScrollTrigger !== 'undefined') {
                gsap.utils.toArray('.reveal-fade').forEach(el => {
                    gsap.fromTo(el, 
                        { opacity: 0, y: 30 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.7,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: el,
                                start: 'top 88%',
                                toggleActions: 'play none none none'
                            }
                        }
                    );
                });

                // Refresh ScrollTrigger on window load to ensure accurate positions
                window.addEventListener('load', () => {
                    ScrollTrigger.refresh();
                });
            }
        }
    } catch (err) {
        console.warn('GSAP animation fallback:', err);
    }
});
