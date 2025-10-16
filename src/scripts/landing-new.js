// ========================================
// EPICS 360 Landing Page - Carousel Logic
// ========================================

// Track configuration
const tracks = [
    { id: 'orchidarium', name: 'Track Orchidarium', url: 'track-orchidarium.html' },
    { id: 'embung', name: 'Track Embung', url: 'track-embung.html' },
    { id: 'hutan-paping', name: 'Track Hutan Paping', url: 'track-hutan-paping.html' }
];

// Carousel state
let centerIndex = 1; // Start with Embung (center)
let isAnimating = false;

// Position mapping for 3 cards
const positionMap = {
    0: ['hidden-left', 'left', 'center', 'right'],
    1: ['left', 'center', 'right', 'hidden-right'],
    2: ['center', 'right', 'hidden-right', 'hidden-left']
};

// DOM Elements
let cards = [];
let prevBtn = null;
let nextBtn = null;

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎪 Initializing EPICS 360 Carousel...');
    
    // Get DOM elements
    cards = Array.from(document.querySelectorAll('.track-card'));
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    
    if (!cards.length) {
        console.error('❌ No track cards found!');
        return;
    }
    
    // Set initial positions
    updateCardPositions();
    
    // Add event listeners
    setupEventListeners();
    
    console.log('✅ Carousel initialized successfully');
});

// ========================================
// Event Listeners Setup
// ========================================

function setupEventListeners() {
    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', handlePrevClick);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', handleNextClick);
    }
    
    // Card click - navigate to track page
    cards.forEach(card => {
        card.addEventListener('click', handleCardClick);
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyPress);
}

// ========================================
// Navigation Handlers
// ========================================

function handlePrevClick() {
    if (isAnimating) return;
    
    console.log('⬅️ Previous track');
    navigateCarousel('prev');
}

function handleNextClick() {
    if (isAnimating) return;
    
    console.log('➡️ Next track');
    navigateCarousel('next');
}

function handleCardClick(event) {
    const card = event.currentTarget;
    const position = card.getAttribute('data-position');
    
    // Only center card is clickable
    if (position === 'center' && !isAnimating) {
        const trackId = card.getAttribute('data-track');
        const track = tracks.find(t => t.id === trackId);
        
        if (track) {
            console.log('🎯 Navigating to:', track.name);
            navigateToTrack(track.url);
        }
    }
}

function handleKeyPress(event) {
    if (isAnimating) return;
    
    switch(event.key) {
        case 'ArrowLeft':
            event.preventDefault();
            navigateCarousel('prev');
            break;
        case 'ArrowRight':
            event.preventDefault();
            navigateCarousel('next');
            break;
        case 'Enter':
            // Navigate to center track
            const centerCard = cards.find(card => card.getAttribute('data-position') === 'center');
            if (centerCard) {
                handleCardClick({ currentTarget: centerCard });
            }
            break;
    }
}

// ========================================
// Carousel Navigation Logic
// ========================================

function navigateCarousel(direction) {
    if (isAnimating) return;
    
    isAnimating = true;
    
    // Update center index
    if (direction === 'prev') {
        centerIndex = (centerIndex - 1 + tracks.length) % tracks.length;
    } else {
        centerIndex = (centerIndex + 1) % tracks.length;
    }
    
    // Update all card positions with sequential animation
    updateCardPositionsSequential(direction);
    
    // Re-enable navigation after animation completes
    setTimeout(() => {
        isAnimating = false;
    }, 750); // Slightly longer than transition time
}

function updateCardPositions() {
    cards.forEach((card, index) => {
        const position = getCardPosition(index);
        card.setAttribute('data-position', position);
        
        // Add active class to center card
        if (position === 'center') {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

function updateCardPositionsSequential(direction) {
    // Animate cards one by one for smooth effect
    cards.forEach((card, index) => {
        setTimeout(() => {
            const position = getCardPosition(index);
            card.setAttribute('data-position', position);
            
            // Update active class
            if (position === 'center') {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        }, index * 50); // Stagger animation by 50ms
    });
}

function getCardPosition(cardIndex) {
    // Calculate position based on center index
    const diff = cardIndex - centerIndex;
    
    if (diff === 0) return 'center';
    if (diff === -1 || diff === 2) return 'left';
    if (diff === 1 || diff === -2) return 'right';
    if (diff < -1) return 'hidden-left';
    if (diff > 1) return 'hidden-right';
    
    return 'hidden-right';
}

// ========================================
// Navigation to Track Page
// ========================================

function navigateToTrack(url) {
    // Add loading state
    document.body.style.opacity = '0.8';
    document.body.style.pointerEvents = 'none';
    
    // Small delay for smooth transition
    setTimeout(() => {
        window.location.href = url;
    }, 300);
}

// ========================================
// Utility Functions
// ========================================

function debugCarouselState() {
    console.log('🔍 Carousel State:');
    console.log('  Center Index:', centerIndex);
    console.log('  Center Track:', tracks[centerIndex].name);
    
    cards.forEach((card, index) => {
        const position = card.getAttribute('data-position');
        const trackId = card.getAttribute('data-track');
        console.log(`  Card ${index} (${trackId}): ${position}`);
    });
}

// ========================================
// Service Worker Registration (Optional)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('../../sw.js')
            .then(registration => {
                console.log('✅ Service Worker registered:', registration.scope);
            })
            .catch(error => {
                console.log('⚠️ Service Worker registration failed:', error);
            });
    });
}

// ========================================
// Debug Mode (Press 'D' key)
// ========================================

document.addEventListener('keydown', (event) => {
    if (event.key === 'd' || event.key === 'D') {
        debugCarouselState();
    }
});

// ========================================
// Export for debugging
// ========================================

window.carouselDebug = {
    getCurrentTrack: () => tracks[centerIndex],
    getCenterIndex: () => centerIndex,
    navigateTo: (index) => {
        if (index >= 0 && index < tracks.length) {
            centerIndex = index;
            updateCardPositions();
        }
    },
    debugState: debugCarouselState
};
