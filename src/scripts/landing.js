// EPICS 360 Landing Page - Redesigned with Carousel Functionality

// Track data for carousel
const trackMembers = [
    { name: "Track Orchidarium", role: "Anggrek Collection Experience" },
    { name: "Track Embung", role: "Lake Garden Virtual Tour" },
    { name: "Track Hutan Paping", role: "Forest Trail Adventure" }
];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize elements
    const cards = document.querySelectorAll(".card");
    const dots = document.querySelectorAll(".dot");
    const memberName = document.querySelector(".member-name");
    const memberRole = document.querySelector(".member-role");
    const leftArrow = document.querySelector(".nav-arrow.left");
    const rightArrow = document.querySelector(".nav-arrow.right");
    const nextButton = document.getElementById("nextButtonImage");
    const prevButton = document.getElementById("prevButtonImage");

    let currentIndex = 1; // Start with Embung (center)
    let isAnimating = false;

    // Check if all required elements exist
    if (!cards.length) {
        console.warn('Cards not found');
        return;
    }

    function updateCarousel(newIndex) {
        if (isAnimating) return;
        isAnimating = true;

        currentIndex = (newIndex + cards.length) % cards.length;

        cards.forEach((card, i) => {
            const offset = (i - currentIndex + cards.length) % cards.length;

            card.classList.remove(
                "center",
                "left-1",
                "left-2",
                "right-1",
                "right-2",
                "hidden"
            );

            if (offset === 0) {
                card.classList.add("center");
            } else if (offset === 1) {
                card.classList.add("right-1");
            } else if (offset === 2) {
                card.classList.add("right-2");
            } else if (offset === cards.length - 1) {
                card.classList.add("left-1");
            } else if (offset === cards.length - 2) {
                card.classList.add("left-2");
            } else {
                card.classList.add("hidden");
            }
        });

        // Update dots
        if (dots.length) {
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentIndex);
                if (i === currentIndex) {
                    dot.style.background = "rgba(255,255,255,0.9)";
                } else {
                    dot.style.background = "rgba(255,255,255,0.5)";
                }
            });
        }

        // Update track info with fade effect
        if (memberName && memberRole) {
            memberName.style.opacity = "0";
            memberRole.style.opacity = "0";

            setTimeout(() => {
                memberName.textContent = trackMembers[currentIndex].name;
                memberRole.textContent = trackMembers[currentIndex].role;
                memberName.style.opacity = "1";
                memberRole.style.opacity = "1";
            }, 300);
        }

        setTimeout(() => {
            isAnimating = false;
        }, 800);
    }

    // Track selection function for navigation
    function selectTrack(trackId) {
        try {
            // Add loading animation
            const trackElement = document.querySelector(`[onclick="selectTrack('${trackId}')"]`);
            if (trackElement) {
                trackElement.classList.add('loading');
            }

            // Simulate loading delay for smooth transition
            setTimeout(() => {
                switch(trackId) {
                    case 'embung':
                        window.location.href = 'track-embung.html';
                        break;
                    case 'hutan-paping':
                        window.location.href = 'track-hutan-paping.html';
                        break;
                    case 'orchidarium':
                        window.location.href = 'track-orchidarium.html';
                        break;
                    default:
                        console.log('Unknown track:', trackId);
                }
            }, 500);
        } catch (error) {
            console.error('Error selecting track:', error);
        }
    }

    function selectCurrentTrack() {
        const trackIds = ['orchidarium', 'embung', 'hutan-paping'];
        const currentTrackId = trackIds[currentIndex];
        
        // Add visual feedback
        const centerCard = document.querySelector('.card.center');
        if (centerCard) {
            centerCard.style.transform += ' scale(1.05)';
            setTimeout(() => {
                centerCard.style.transform = centerCard.style.transform.replace(' scale(1.05)', '');
            }, 200);
        }
        
        selectTrack(currentTrackId);
    }

    // Event Listeners with error handling
    if (leftArrow) {
        leftArrow.addEventListener("click", () => {
            updateCarousel(currentIndex - 1);
        });
    }

    if (rightArrow) {
        rightArrow.addEventListener("click", () => {
            updateCarousel(currentIndex + 1);
        });
    }

    if (prevButton) {
        prevButton.addEventListener("click", () => {
            updateCarousel(currentIndex - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            updateCarousel(currentIndex + 1);
        });
    }

    // Dots event listeners
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            updateCarousel(i);
        });
    });

    // Cards event listeners
    cards.forEach((card, i) => {
        card.addEventListener("click", () => {
            if (i === currentIndex) {
                selectCurrentTrack();
            } else {
                updateCarousel(i);
            }
        });
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") {
            updateCarousel(currentIndex - 1);
        } else if (e.key === "ArrowRight") {
            updateCarousel(currentIndex + 1);
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectCurrentTrack();
        }
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                updateCarousel(currentIndex + 1);
            } else {
                updateCarousel(currentIndex - 1);
            }
        }
    }

    // Initialize carousel
    updateCarousel(1); // Start with Embung
    
    console.log('🎮 EPICS 360 Landing Page initialized successfully');
    console.log('⌨️ Use arrow keys for navigation, Enter to select, Double-click for info');

    // Make selectTrack globally available
    window.selectTrack = selectTrack;
});

// Global error handling
window.addEventListener('error', function(e) {
    console.error('🚨 JavaScript error:', e.error);
    // Don't let errors break the page
    return false;
});

// Service Worker registration (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('../sw.js')
            .then(function(registration) {
                console.log('✅ SW registered successfully');
            })
            .catch(function(registrationError) {
                console.log('❌ SW registration failed: ', registrationError);
            });
    });
}

function updateCarousel(newIndex) {
    if (isAnimating) return;
    isAnimating = true;

    currentIndex = (newIndex + cards.length) % cards.length;

    cards.forEach((card, i) => {
        const offset = (i - currentIndex + cards.length) % cards.length;

        card.classList.remove(
            "center",
            "left-1",
            "left-2",
            "right-1",
            "right-2",
            "hidden"
        );

        if (offset === 0) {
            card.classList.add("center");
        } else if (offset === 1) {
            card.classList.add("right-1");
        } else if (offset === 2) {
            card.classList.add("right-2");
        } else if (offset === cards.length - 1) {
            card.classList.add("left-1");
        } else if (offset === cards.length - 2) {
            card.classList.add("left-2");
        } else {
            card.classList.add("hidden");
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    // Update track info with fade effect
    if (memberName && memberRole) {
        memberName.style.opacity = "0";
        memberRole.style.opacity = "0";

        setTimeout(() => {
            memberName.textContent = trackMembers[currentIndex].name;
            memberRole.textContent = trackMembers[currentIndex].role;
            memberName.style.opacity = "1";
            memberRole.style.opacity = "1";
        }, 300);
    }

    setTimeout(() => {
        isAnimating = false;
    }, 800);
}

// Track selection function for navigation
function selectTrack(trackId) {
    // Add loading animation
    const trackElement = document.querySelector(`[onclick="selectTrack('${trackId}')"]`);
    if (trackElement) {
        trackElement.classList.add('loading');
    }

    // Simulate loading delay for smooth transition
    setTimeout(() => {
        switch(trackId) {
            case 'embung':
                window.location.href = 'track-embung.html';
                break;
            case 'hutan-paping':
                window.location.href = 'track-hutan-paping.html';
                break;
            case 'orchidarium':
                window.location.href = 'track-orchidarium.html';
                break;
            default:
                console.log('Unknown track:', trackId);
        }
    }, 500);
}

function selectCurrentTrack() {
    const trackIds = ['orchidarium', 'embung', 'hutan-paping'];
    const currentTrackId = trackIds[currentIndex];
    
    // Add visual feedback
    const centerCard = document.querySelector('.card.center');
    if (centerCard) {
        centerCard.style.transform += ' scale(1.05)';
        setTimeout(() => {
            centerCard.style.transform = centerCard.style.transform.replace(' scale(1.05)', '');
        }, 200);
    }
    
    selectTrack(currentTrackId);
}

// Event Listeners
if (leftArrow) {
    leftArrow.addEventListener("click", () => {
        updateCarousel(currentIndex - 1);
    });
}

if (rightArrow) {
    rightArrow.addEventListener("click", () => {
        updateCarousel(currentIndex + 1);
    });
}

if (prevButton) {
    prevButton.addEventListener("click", () => {
        updateCarousel(currentIndex - 1);
    });
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        updateCarousel(currentIndex + 1);
    });
}

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        updateCarousel(i);
    });
});

cards.forEach((card, i) => {
    card.addEventListener("click", () => {
        if (i === currentIndex) {
            selectCurrentTrack();
        } else {
            updateCarousel(i);
        }
    });
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        updateCarousel(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
        updateCarousel(currentIndex + 1);
    } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectCurrentTrack();
    }
});

// Touch support
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            updateCarousel(currentIndex + 1);
        } else {
            updateCarousel(currentIndex - 1);
        }
    }
}

// Show track information modal
function showTrackInfo(trackId) {
    const trackInfo = {
        'embung': {
            title: 'Track Embung',
            description: 'Nikmati ketenangan area embung dengan pemandangan air yang menyejukkan dan suasana yang damai.',
            scenes: '51 Scene',
            duration: '~30 Menit',
            highlights: ['Pemandangan danau', 'Area rekreasi', 'Flora air']
        },
        'hutan-paping': {
            title: 'Track Hutan Paping',
            description: 'Jelajahi keanekaragaman hayati di area hutan paping yang eksotis dengan berbagai spesies tumbuhan langka.',
            scenes: '55 Scene',
            duration: '~40 Menit',
            highlights: ['Pohon paping raksasa', 'Keanekaragaman flora', 'Habitat alami']
        },
        'orchidarium': {
            title: 'Track Orchidarium',
            description: 'Temukan keindahan koleksi anggrek langka di rumah kaca orchidarium yang menakjubkan.',
            scenes: '70 Scene',
            duration: '~25 Menit',
            highlights: ['Anggrek langka', 'Rumah kaca modern', 'Koleksi eksotis']
        }
    };

    const info = trackInfo[trackId];
    if (!info) return;

    const modal = document.createElement('div');
    modal.className = 'info-modal-overlay';
    modal.innerHTML = `
        <div class="info-modal-content">
            <div class="info-modal-header">
                <h3>${info.title}</h3>
                <button class="info-modal-close" onclick="closeInfoModal()">&times;</button>
            </div>
            <div class="info-modal-body">
                <p>${info.description}</p>
                <div class="info-stats">
                    <div class="info-stat">
                        <strong>📍 ${info.scenes}</strong>
                    </div>
                    <div class="info-stat">
                        <strong>⏱️ ${info.duration}</strong>
                    </div>
                </div>
                <div class="info-highlights">
                    <h4>Highlights:</h4>
                    <ul>
                        ${info.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="info-modal-footer">
                <button class="btn-secondary" onclick="closeInfoModal()">Tutup</button>
                <button class="btn-primary" onclick="selectTrack('${trackId}')">Mulai Tour</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles if not exists
    if (!document.getElementById('info-modal-styles')) {
        addInfoModalStyles();
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeInfoModal();
        }
    });
}

function closeInfoModal() {
    const modal = document.querySelector('.info-modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function addInfoModalStyles() {
    const styles = document.createElement('style');
    styles.id = 'info-modal-styles';
    styles.textContent = `
        .info-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .info-modal-content {
            background: white;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            overflow: hidden;
            animation: slideIn 0.3s ease;
        }
        
        .info-modal-header {
            padding: 20px;
            background: #ffdd44;
            color: #262626;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .info-modal-header h3 {
            margin: 0;
            font-size: 1.5rem;
            font-weight: 600;
        }
        
        .info-modal-close {
            background: none;
            border: none;
            color: #262626;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        
        .info-modal-close:hover {
            background: rgba(0,0,0,0.1);
        }
        
        .info-modal-body {
            padding: 20px;
            line-height: 1.6;
            color: #333;
        }
        
        .info-stats {
            display: flex;
            gap: 20px;
            margin: 15px 0;
        }
        
        .info-stat {
            background: #f0f0f0;
            padding: 10px;
            border-radius: 8px;
            text-align: center;
            flex: 1;
        }
        
        .info-highlights {
            margin-top: 20px;
        }
        
        .info-highlights h4 {
            margin: 0 0 10px 0;
            color: #262626;
        }
        
        .info-highlights ul {
            margin: 0;
            padding-left: 20px;
        }
        
        .info-highlights li {
            margin-bottom: 5px;
        }
        
        .info-modal-footer {
            padding: 20px;
            display: flex;
            gap: 10px;
            justify-content: flex-end;
            background: #f8f9fa;
        }
        
        .btn-primary, .btn-secondary {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .btn-primary {
            background: #ffdd44;
            color: #262626;
        }
        
        .btn-primary:hover {
            background: #ffcc00;
            transform: translateY(-2px);
        }
        
        .btn-secondary {
            background: #6c757d;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #5a6268;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(styles);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel
    updateCarousel(1); // Start with Embung
    
    // Add double-click to show info
    cards.forEach((card, index) => {
        card.addEventListener('dblclick', function() {
            const trackIds = ['orchidarium', 'embung', 'hutan-paping'];
            showTrackInfo(trackIds[index]);
        });
        
        // Add context menu for track info
        card.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            const trackIds = ['orchidarium', 'embung', 'hutan-paping'];
            showTrackInfo(trackIds[index]);
        });
    });
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            console.warn('Failed to load image:', this.src);
        });
        
        // Set initial opacity
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
    
    console.log('🎮 EPICS 360 Landing Page initialized');
    console.log('⌨️ Use arrow keys for navigation, Enter to select, Double-click for info');
});

// Prevent right-click on images (optional)
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Error handling for track navigation
window.addEventListener('error', function(e) {
    console.error('🚨 Navigation error:', e.error);
});

// Service Worker registration (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('../sw.js')
            .then(function(registration) {
                console.log('✅ SW registered successfully');
            })
            .catch(function(registrationError) {
                console.log('❌ SW registration failed: ', registrationError);
            });
    });
}

// Navigation functions
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    highlightTrack(currentTrackIndex);
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    highlightTrack(currentTrackIndex);
}

function highlightTrack(index) {
    // Remove all highlight classes
    document.querySelectorAll('.track-item').forEach(item => {
        item.classList.remove('highlighted');
    });
    
    // Add highlight to current track
    const trackContainers = document.querySelectorAll('.track-item');
    if (trackContainers[index]) {
        trackContainers[index].classList.add('highlighted');
        
        // Add visual emphasis
        trackContainers[index].style.transform = 'scale(1.08)';
        trackContainers[index].style.filter = 'brightness(1.2)';
        
        // Reset after animation
        setTimeout(() => {
            trackContainers[index].style.transform = '';
            trackContainers[index].style.filter = '';
        }, 300);
    }
}

// Show track information modal
function showTrackInfo(trackId) {
    const trackInfo = {
        'embung': {
            title: 'Track Embung',
            description: 'Nikmati ketenangan area embung dengan pemandangan air yang menyejukkan dan suasana yang damai.',
            scenes: '51 Scene',
            duration: '~30 Menit',
            highlights: ['Pemandangan danau', 'Area rekreasi', 'Flora air']
        },
        'hutan-paping': {
            title: 'Track Hutan Paping',
            description: 'Jelajahi keanekaragaman hayati di area hutan paping yang eksotis dengan berbagai spesies tumbuhan langka.',
            scenes: '55 Scene',
            duration: '~40 Menit',
            highlights: ['Pohon paping raksasa', 'Keanekaragaman flora', 'Habitat alami']
        },
        'orchidarium': {
            title: 'Track Orchidarium',
            description: 'Temukan keindahan koleksi anggrek langka di rumah kaca orchidarium yang menakjubkan.',
            scenes: '70 Scene',
            duration: '~25 Menit',
            highlights: ['Anggrek langka', 'Rumah kaca modern', 'Koleksi eksotis']
        }
    };

    const info = trackInfo[trackId];
    if (!info) return;

    const modal = document.createElement('div');
    modal.className = 'info-modal-overlay';
    modal.innerHTML = `
        <div class="info-modal-content">
            <div class="info-modal-header">
                <h3>${info.title}</h3>
                <button class="info-modal-close" onclick="closeInfoModal()">&times;</button>
            </div>
            <div class="info-modal-body">
                <p>${info.description}</p>
                <div class="info-stats">
                    <div class="info-stat">
                        <strong>📍 ${info.scenes}</strong>
                    </div>
                    <div class="info-stat">
                        <strong>⏱️ ${info.duration}</strong>
                    </div>
                </div>
                <div class="info-highlights">
                    <h4>Highlights:</h4>
                    <ul>
                        ${info.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                    </ul>
                </div>
            </div>
            <div class="info-modal-footer">
                <button class="btn-secondary" onclick="closeInfoModal()">Tutup</button>
                <button class="btn-primary" onclick="selectTrack('${trackId}')">Mulai Tour</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles if not exists
    if (!document.getElementById('info-modal-styles')) {
        addInfoModalStyles();
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeInfoModal();
        }
    });
}

function closeInfoModal() {
    const modal = document.querySelector('.info-modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function addInfoModalStyles() {
    const styles = document.createElement('style');
    styles.id = 'info-modal-styles';
    styles.textContent = `
        .info-modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .info-modal-content {
            background: white;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            overflow: hidden;
            animation: slideIn 0.3s ease;
        }
        
        .info-modal-header {
            padding: 20px;
            background: #ffdd44;
            color: #262626;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .info-modal-header h3 {
            margin: 0;
            font-size: 1.5rem;
            font-weight: 600;
        }
        
        .info-modal-close {
            background: none;
            border: none;
            color: #262626;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background 0.3s ease;
        }
        
        .info-modal-close:hover {
            background: rgba(0,0,0,0.1);
        }
        
        .info-modal-body {
            padding: 20px;
            line-height: 1.6;
            color: #333;
        }
        
        .info-stats {
            display: flex;
            gap: 20px;
            margin: 15px 0;
        }
        
        .info-stat {
            background: #f0f0f0;
            padding: 10px;
            border-radius: 8px;
            text-align: center;
            flex: 1;
        }
        
        .info-highlights {
            margin-top: 20px;
        }
        
        .info-highlights h4 {
            margin: 0 0 10px 0;
            color: #262626;
        }
        
        .info-highlights ul {
            margin: 0;
            padding-left: 20px;
        }
        
        .info-highlights li {
            margin-bottom: 5px;
        }
        
        .info-modal-footer {
            padding: 20px;
            display: flex;
            gap: 10px;
            justify-content: flex-end;
            background: #f8f9fa;
        }
        
        .btn-primary, .btn-secondary {
            padding: 10px 20px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .btn-primary {
            background: #ffdd44;
            color: #262626;
        }
        
        .btn-primary:hover {
            background: #ffcc00;
            transform: translateY(-2px);
        }
        
        .btn-secondary {
            background: #6c757d;
            color: white;
        }
        
        .btn-secondary:hover {
            background: #5a6268;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(styles);
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Add navigation button event listeners
    const nextButton = document.getElementById('nextButtonImage');
    const prevButton = document.getElementById('prevButtonImage');
    
    if (nextButton) {
        nextButton.addEventListener('click', nextTrack);
    }
    
    if (prevButton) {
        prevButton.addEventListener('click', prevTrack);
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                nextTrack();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                prevTrack();
                break;
            case 'Enter':
            case ' ':
                selectTrack(tracks[currentTrackIndex]);
                e.preventDefault();
                break;
            case 'Escape':
                closeInfoModal();
                break;
        }
    });
    
    // Add double-click to show info
    document.querySelectorAll('.track-item').forEach((item, index) => {
        item.addEventListener('dblclick', function() {
            showTrackInfo(tracks[index]);
        });
        
        // Add context menu for track info
        item.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            showTrackInfo(tracks[index]);
        });
    });
    
    // Initial highlight
    highlightTrack(currentTrackIndex);
    
    // Add loading animation for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.src = '../assets/icons/link.png'; // Fallback image
            this.style.opacity = '0.5';
        });
        
        // Set initial opacity
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });
    
    console.log('🎮 EPICS 360 Landing Page initialized');
    console.log('⌨️ Use arrow keys for navigation, Enter to select, Double-click for info');
});

// Prevent right-click on images (optional)
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// Track analytics (optional)
function trackSelection(trackId) {
    console.log('🎯 Track selected:', trackId);
    // You can implement analytics tracking here
    if (typeof gtag !== 'undefined') {
        gtag('event', 'track_selection', {
            'track_name': trackId,
            'page_title': 'Landing Page'
        });
    }
}

// Error handling for track navigation
window.addEventListener('error', function(e) {
    console.error('🚨 Navigation error:', e.error);
    
    // Show user-friendly error message
    const errorModal = document.createElement('div');
    errorModal.className = 'error-modal';
    errorModal.innerHTML = `
        <div class="error-content">
            <h3>⚠️ Terjadi Kesalahan</h3>
            <p>Maaf, terjadi kesalahan saat memuat halaman. Silakan coba lagi.</p>
            <button onclick="location.reload()">Muat Ulang</button>
        </div>
    `;
    document.body.appendChild(errorModal);
});

// Service Worker registration (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('../sw.js')
            .then(function(registration) {
                console.log('✅ SW registered successfully');
            })
            .catch(function(registrationError) {
                console.log('❌ SW registration failed: ', registrationError);
            });
    });
}