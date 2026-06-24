/* script.js */
// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth Scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = contactForm.querySelector('input[placeholder="Your Name"]').value;
        const email = contactForm.querySelector('input[placeholder="Your Email"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            formMessage.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for reaching out! I\'ll get back to you soon.';
            formMessage.style.color = '#2c7da0';
            contactForm.reset();
            
            // Clear message after 5 seconds
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 5000);
        } else {
            formMessage.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill in all fields.';
            formMessage.style.color = '#e74c3c';
            
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 3000);
        }
    });
}

// Add animation on scroll (reveal elements)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .project-card, .cert-card, .skill-category, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add typing effect to hero greeting (optional)
const heroGreeting = document.querySelector('.hero-greeting');
if (heroGreeting && heroGreeting.innerText === "Hello, I'm") {
    // Already set, but we can add a subtle animation
    heroGreeting.style.opacity = '0';
    setTimeout(() => {
        heroGreeting.style.transition = 'opacity 0.5s';
        heroGreeting.style.opacity = '1';
    }, 100);
}

// Add current year to footer
const footer = document.querySelector('.footer p');
if (footer) {
    const year = new Date().getFullYear();
    footer.innerHTML = footer.innerHTML.replace('2026', year);
}

// Skill tags interactive click feedback
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        // Optional: Show alert or tooltip
        console.log(`Skill selected: ${tag.innerText}`);
        // Add a temporary highlight effect
        tag.style.transform = 'scale(1.05)';
        setTimeout(() => {
            tag.style.transform = '';
        }, 200);
    });
});

// Project card hover effect enhancement
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Download resume functionality (optional)
const addResumeButton = () => {
    const heroButtons = document.querySelector('.hero-buttons');
    if (heroButtons && !document.querySelector('.btn-resume')) {
        const resumeBtn = document.createElement('a');

        resumeBtn.href = 'Tavalam_Kavya_Resume.pdf';  // ✅ file
        resumeBtn.className = 'btn-secondary btn-resume';
        resumeBtn.style.marginLeft = '0';
        resumeBtn.innerHTML = '<i class="fas fa-download"></i> Resume';

        resumeBtn.setAttribute('download', 'Tavalam_Kavya_Resume.pdf'); // ✅ IMPORTANT

        heroButtons.appendChild(resumeBtn);
    }
};
addResumeButton();

// Initialize any tooltips or additional features
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded - Kavya Tavalam');
    
    // Add active class to nav links based on scroll position
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Add active link styling
const style = document.createElement('style');
style.textContent = `
    .nav-links a.active {
        color: #2c7da0;
        font-weight: 700;
    }
`;
document.head.appendChild(style);