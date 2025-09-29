// DOM elements
const ctaButton = document.querySelector('.cta-button');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Header scroll effect
    initHeaderScrollEffect();
    
    // Initialize animation observer
    initAnimationObserver();
    
    // Initialize 3D Tether effects
    initTether3DEffects();
    
    // Initialize CTA button functionality
    initCTAButton();
    
    // Add loading animations
    initLoadingAnimations();
});

// Initialize CTA button functionality
function initCTAButton() {
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Show notification
            showNotification('Перенаправляем на платформу для торговли...', 'success');
            
            // Simulate redirect (in real app, this would be actual navigation)
            setTimeout(() => {
                showNotification('Добро пожаловать в торговую платформу swaapex!', 'info');
            }, 2000);
        });
    }
}

// Initialize smooth scrolling for navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav__link[href^="#"], .footer__link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Header scroll effect
function initHeaderScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
        
        // Hide header on scroll down, show on scroll up
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    }, false);
}

// Initialize intersection observer for animations
function initAnimationObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.why-us-card, .stat-item, .security-feature, .contact__item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Tether 3D interaction effects
function initTether3DEffects() {
    const tetherCoin = document.querySelector('.tether-coin');
    
    if (tetherCoin) {
        // Убираем все интерактивные эффекты - иконка работает только как декоративный элемент
    }
}

// Initialize loading animations
function initLoadingAnimations() {
    // Add loading effect to hero elements
    const heroElements = document.querySelectorAll('.hero__title, .hero__subtitle, .service-info');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 500 + (index * 200));
    });
    
    // Animate service features
    const featureItems = document.querySelectorAll('.features-item');
    featureItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.6s ease-out';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 1000 + (index * 100));
    });
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    // Add notification styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '16px 24px',
        borderRadius: '12px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.4s ease-out',
        maxWidth: '350px',
        wordWrap: 'break-word',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
    });
    
    // Set background color based on type
    const colors = {
        success: 'linear-gradient(135deg, #10B981, #059669)',
        error: 'linear-gradient(135deg, #EF4444, #DC2626)', 
        info: 'linear-gradient(135deg, #3B82F6, #2563EB)',
        warning: 'linear-gradient(135deg, #F59E0B, #D97706)'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 4000);
}

// Add CSS animations for intersection observer
const style = document.createElement('style');
style.textContent = `
    .why-us-card, .stat-item, .security-feature, .contact__item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease-out;
    }
    
    .why-us-card.animate-in, .stat-item.animate-in, .security-feature.animate-in, .contact__item.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .why-us-card:nth-child(1) { transition-delay: 0.1s; }
    .why-us-card:nth-child(2) { transition-delay: 0.2s; }
    .why-us-card:nth-child(3) { transition-delay: 0.3s; }
    .why-us-card:nth-child(4) { transition-delay: 0.4s; }
    
    .stat-item:nth-child(1) { transition-delay: 0.1s; }
    .stat-item:nth-child(2) { transition-delay: 0.2s; }
    .stat-item:nth-child(3) { transition-delay: 0.3s; }
    .stat-item:nth-child(4) { transition-delay: 0.4s; }
    
    .security-feature:nth-child(1) { transition-delay: 0.1s; }
    .security-feature:nth-child(2) { transition-delay: 0.2s; }
    .security-feature:nth-child(3) { transition-delay: 0.3s; }
    .security-feature:nth-child(4) { transition-delay: 0.4s; }
    
    .contact__item:nth-child(1) { transition-delay: 0.1s; }
    .contact__item:nth-child(2) { transition-delay: 0.2s; }
    .contact__item:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(style);

// Add parallax effect to hero background
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        const rate = scrolled * -0.5;
        heroSection.style.transform = `translateY(${rate}px)`;
    }
});

// Add interactive effects to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.why-us-card, .contact__item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle scale effect
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Security shield interaction
document.addEventListener('DOMContentLoaded', function() {
    const securityShield = document.querySelector('.security-shield');
    
    if (securityShield) {
        securityShield.addEventListener('click', function() {
            // Add spin effect
            this.style.transform = 'rotate(360deg) scale(1.1)';
            this.style.transition = 'transform 0.8s ease';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.transition = '';
            }, 800);
            
            showNotification('Система безопасности активирована! 🛡️', 'success');
        });
        
        securityShield.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        securityShield.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});

// Add typing effect to main title
function initTypingEffect() {
    const title = document.querySelector('.hero__title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        title.style.opacity = '1';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            title.textContent += text.charAt(i);
            i++;
            if (i > text.length) {
                clearInterval(typeInterval);
            }
        }, 100);
    }
}

// Initialize typing effect after a delay
setTimeout(initTypingEffect, 1000);

// Add particle effect on CTA button click
function createParticles(x, y) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: #f7931a;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            left: ${x}px;
            top: ${y}px;
        `;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 50 + Math.random() * 50;
        
        let posX = x;
        let posY = y;
        let opacity = 1;
        
        const animate = () => {
            posX += Math.cos(angle) * velocity * 0.02;
            posY += Math.sin(angle) * velocity * 0.02;
            opacity -= 0.02;
            
            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

// Enhanced CTA button with particles
document.addEventListener('DOMContentLoaded', function() {
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            createParticles(centerX, centerY);
        });
    }
});

// Add smooth reveal animations for sections
const observeSections = () => {
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 0.8s ease-out';
        sectionObserver.observe(section);
    });
};

// Initialize section observations
document.addEventListener('DOMContentLoaded', observeSections);