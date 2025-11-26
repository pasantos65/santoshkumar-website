// Expanding Flexbox Panels functionality
const panels = document.querySelectorAll('.panel');

function removeActiveClasses() {
    panels.forEach(panel => {
        panel.classList.remove('active');
    });
}

// Touch and Swipe Support for Mobile Devices
let touchStartX = 0;
let touchStartY = 0;
let touchEndX = 0;
let touchEndY = 0;
let isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// Handle panel activation (works for both click and touch)
function activatePanel(panel, e) {
    // Don't toggle if clicking/touching on interactive elements
    if (e.target.tagName === 'INPUT' || 
        e.target.tagName === 'BUTTON' || 
        e.target.tagName === 'TEXTAREA' ||
        e.target.tagName === 'A' ||
        e.target.closest('form')) {
        return;
    }

    // Toggle panel active state
    if (panel.classList.contains('active')) {
        removeActiveClasses();
    } else {
        removeActiveClasses();
        panel.classList.add('active');
        
        // Scroll to top of active panel on mobile
        if (isMobile) {
            setTimeout(() => {
                panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
}

// Click handler for desktop
panels.forEach(panel => {
    panel.addEventListener('click', (e) => {
        if (!isMobile) {
            activatePanel(panel, e);
        }
    });
});

// Touch handlers for mobile
panels.forEach(panel => {
    // Touch start
    panel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    // Touch end
    panel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);
        
        // If it's a tap (not a swipe), activate the panel
        if (absDeltaX < 30 && absDeltaY < 30) {
            activatePanel(panel, e);
        }
    }, { passive: true });
});

// Swipe navigation between panels (when panel is active)
document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
    const activePanel = document.querySelector('.panel.active');
    if (!activePanel) return;
    
    // Don't swipe if touching form elements
    if (e.target.tagName === 'INPUT' || 
        e.target.tagName === 'BUTTON' || 
        e.target.tagName === 'TEXTAREA' ||
        e.target.closest('form')) {
        return;
    }
    
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);
    
    // Minimum swipe distance
    const minSwipeDistance = 50;
    
    // Horizontal swipe (left/right) - navigate between panels
    if (absDeltaX > absDeltaY && absDeltaX > minSwipeDistance) {
        const currentIndex = Array.from(panels).indexOf(activePanel);
        
        if (deltaX > 0 && currentIndex > 0) {
            // Swipe right - go to previous panel
            e.preventDefault();
            removeActiveClasses();
            panels[currentIndex - 1].classList.add('active');
            panels[currentIndex - 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (deltaX < 0 && currentIndex < panels.length - 1) {
            // Swipe left - go to next panel
            e.preventDefault();
            removeActiveClasses();
            panels[currentIndex + 1].classList.add('active');
            panels[currentIndex + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Vertical swipe down - collapse panel
    if (absDeltaY > absDeltaX && absDeltaY > minSwipeDistance && deltaY > 0) {
        const panelContent = activePanel.querySelector('.panel-content');
        if (panelContent && panelContent.scrollTop === 0) {
            // Only collapse if at the top of the content
            e.preventDefault();
            removeActiveClasses();
        }
    }
}, { passive: false });

// Handle form submissions
const meetingForm = document.getElementById('meetingForm');
if (meetingForm) {
    meetingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validate email match
        const email = meetingForm.querySelector('input[name="email"]').value;
        const repeatEmail = meetingForm.querySelector('input[name="repeatEmail"]').value;
        
        if (email !== repeatEmail) {
            alert('Email addresses do not match. Please try again.');
            return;
        }
        
        // Here you would typically send the data to a server
        alert('Thank you for booking! Your meeting request has been submitted. We will contact you shortly.');
        meetingForm.reset();
    });
}

const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing! You will receive weekly tips and updates.');
        newsletterForm.reset();
    });
}

// Auth form tab switching
const tabButtons = document.querySelectorAll('.tab-button');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all tabs
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked tab
        button.classList.add('active');
        
        // Show/hide forms
        const tab = button.getAttribute('data-tab');
        if (tab === 'login') {
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
        } else {
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        }
    });
});

// Handle login form submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Here you would typically validate credentials with a server
        alert('Login functionality would connect to your authentication system.');
    });
}

// Handle register form submission
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get password fields
        const passwordInputs = registerForm.querySelectorAll('input[type="password"]');
        if (passwordInputs.length >= 2) {
            const password = passwordInputs[0].value;
            const confirmPassword = passwordInputs[1].value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match. Please try again.');
                return;
            }
        }
        
        // Here you would typically send registration data to a server
        alert('Registration successful! Please check your email to verify your account.');
        registerForm.reset();
    });
}

// Smooth scroll for panel content
document.querySelectorAll('.panel-content').forEach(content => {
    content.addEventListener('wheel', (e) => {
        e.stopPropagation();
    });
    
    // Better touch scrolling for mobile
    if (isMobile) {
        content.style.webkitOverflowScrolling = 'touch';
        content.style.overflowScrolling = 'touch';
    }
});

// Keyboard navigation (optional enhancement)
document.addEventListener('keydown', (e) => {
    const activePanel = document.querySelector('.panel.active');
    if (!activePanel) return;
    
    const currentIndex = Array.from(panels).indexOf(activePanel);
    
    if (e.key === 'ArrowLeft' && currentIndex > 0) {
        e.preventDefault();
        removeActiveClasses();
        panels[currentIndex - 1].classList.add('active');
    } else if (e.key === 'ArrowRight' && currentIndex < panels.length - 1) {
        e.preventDefault();
        removeActiveClasses();
        panels[currentIndex + 1].classList.add('active');
    } else if (e.key === 'Escape') {
        removeActiveClasses();
    }
});

// Prevent form clicks from collapsing panels
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});

// Prevent zoom on double tap (mobile)
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, { passive: false });

// Prevent pull-to-refresh on mobile
let pullRefreshStartY = 0;
document.addEventListener('touchstart', (e) => {
    pullRefreshStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
    const touchY = e.touches[0].clientY;
    const deltaY = touchY - pullRefreshStartY;
    
    // Prevent pull-to-refresh when scrolling down from top
    if (window.scrollY === 0 && deltaY > 0) {
        const activePanel = document.querySelector('.panel.active');
        if (activePanel) {
            const panelContent = activePanel.querySelector('.panel-content');
            if (panelContent && panelContent.scrollTop === 0) {
                e.preventDefault();
            }
        }
    }
}, { passive: false });

// Initialize - keep first panel active on load
window.addEventListener('load', () => {
    // First panel is already active via HTML class
    // Scroll to top of active panel content
    const activePanel = document.querySelector('.panel.active');
    if (activePanel) {
        const content = activePanel.querySelector('.panel-content');
        if (content) {
            content.scrollTop = 0;
        }
        
        // On mobile, ensure proper viewport
        if (isMobile) {
            activePanel.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
    }
    
    // Add mobile class to body for CSS targeting
    if (isMobile) {
        document.body.classList.add('mobile-device');
    }
});

