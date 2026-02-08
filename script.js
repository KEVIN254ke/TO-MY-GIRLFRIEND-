// Set current year in footer
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Add subtle animation to game cards on scroll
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

// Animate game cards
document.querySelectorAll('.game-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Heart animation on hover
const heartIcon = document.querySelector('.heart-icon');
heartIcon.addEventListener('mouseover', () => {
    heartIcon.style.transform = 'scale(1.2)';
    heartIcon.style.transition = 'transform 0.3s ease';
});

heartIcon.addEventListener('mouseout', () => {
    heartIcon.style.transform = 'scale(1)';
});

// Add click effect to game cards
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', function(e) {
        // Only trigger if not clicking on a button
        if (!e.target.closest('.btn')) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px)';
            }, 150);
        }
    });
});

// Add confetti effect on "Play Now" button click
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.textContent.includes('Play Now')) {
            e.preventDefault();
            
            // Create confetti effect
            for (let i = 0; i < 20; i++) {
                const confetti = document.createElement('div');
                confetti.innerHTML = ['❤️', '🎮', '✨', '⭐', '🎯'][Math.floor(Math.random() * 5)];
                confetti.style.position = 'fixed';
                confetti.style.fontSize = '20px';
                confetti.style.left = Math.random() * window.innerWidth + 'px';
                confetti.style.top = '-30px';
                confetti.style.zIndex = '9999';
                confetti.style.pointerEvents = 'none';
                document.body.appendChild(confetti);
                
                // Animate confetti
                const animation = confetti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: 1000 + Math.random() * 1000,
                    easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
                });
                
                // Remove confetti after animation
                animation.onfinish = () => {
                    confetti.remove();
                };
            }
            
            // Show a playful alert
            setTimeout(() => {
                const messages = [
                    "Shirley would love this game! 🎮",
                    "Loading fun for Shirley... ⏳",
                    "Get ready for some Shirley-approved gaming! ✨",
                    "This game was made with Shirley in mind! 💖"
                ];
                alert(messages[Math.floor(Math.random() * messages.length)]);
            }, 500);
        }
    });
});

// Add a fun typing effect to the hero text
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero h1');
    const originalText = heroTitle.innerHTML;
    
    // Reset to blank
    heroTitle.innerHTML = '';
    
    // Type out the text character by character
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.innerHTML += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);
});