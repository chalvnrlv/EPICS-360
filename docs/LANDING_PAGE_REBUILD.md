# EPICS 360 Landing Page - Rebuild Summary

## ✅ Completed Implementation

### 🎨 **New Landing Page Design**
A modern, carousel-based landing page with smooth animations and responsive design following all specifications.

---

## 📁 Files Created/Modified

### 1. **landing.html** (Completely Rebuilt)
- Clean semantic HTML structure
- Three track cards: Orchidarium, Embung, Hutan Paping
- SVG navigation buttons inline
- Mascot layers (front and back)
- Responsive meta viewport

### 2. **landing.css** (Completely Rebuilt)
- CSS Custom Properties for easy theming
- Responsive breakpoints:
  - Mobile: < 768px (center card only)
  - Tablet: >= 768px (all cards visible, side cards 70% opacity)
  - Desktop: >= 1024px (mascot visible)
- Smooth GPU-accelerated transitions (700ms ease-out)
- Card position transforms:
  - Center: `translateX(-50%) scale(1)` 
  - Left: `translateX(calc(-150% - 3rem)) scale(0.85)` 
  - Right: `translateX(calc(50% + 3rem)) scale(0.85)` 
  - Hidden positions for off-screen cards
- Z-index layering: Center (30), Side (10), Hidden (0)
- Hover effects with scale(1.1) on navigation buttons

### 3. **landing-new.js** (New JavaScript File)
- Vanilla JavaScript carousel implementation
- State management with `centerIndex` and `isAnimating`
- Sequential card animation (staggered by 50ms)
- Keyboard navigation (Arrow keys, Enter)
- Click to navigate to track pages
- Debug mode (press 'D' key)
- Service Worker registration

---

## 🎯 Core Features Implemented

✅ **Carousel System**
- 3 track cards with dynamic positioning
- Only center card is large, clickable, full opacity
- Side cards at 85% scale, 70% opacity
- Hidden cards off-screen for smooth rotation

✅ **Smooth Animations**
- Individual card transitions (not all at once)
- 700ms ease-out transforms
- Staggered animation timing (50ms delay between cards)
- GPU acceleration with `translateZ(0)` and `backface-visibility: hidden`

✅ **Responsive Design**
- **Mobile**: Single center card visible
- **Tablet**: All three cards with proper 3rem spacing
- **Desktop**: Mascot character visible, larger cards

✅ **Navigation**
- Previous/Next circular buttons with white SVG arrows
- Hover scale effect (1.1x)
- Keyboard support (Arrow keys)
- Disabled state when animating

✅ **Mascot Character**
- Back layer (z-index: 20) - behind center card
- Front layer (z-index: 35) - in front of center card
- Hidden on mobile, visible on desktop (1024px+)
- Positioned at center of carousel

---

## 🎨 Design Specifications Met

### Colors
- Background: `#FFDD44` (yellow)
- Card border: `#1D3DA0` (dark blue)
- Card label: `rgba(149, 171, 254, 0.8)` (light blue with transparency)
- Navigation buttons: `#96A9E9` (soft blue)
- Text: White on cards, `#262626` on subtitle

### Typography
- Font: DynaPuff (400, 500, 600 weights)
- Title: Clamp(3rem, 8vw, 6rem) - responsive sizing
- Subtitle: Clamp(1rem, 2.5vw, 1.5rem)

### Spacing
- Card gap: 3rem between cards
- Container padding: Responsive (2rem → 4rem)
- Navigation buttons: 80px circles on desktop, 60px on mobile

---

## 🔧 Technical Implementation

### JavaScript Architecture
```javascript
// State management
let centerIndex = 1;  // Track center position
let isAnimating = false;  // Prevent rapid clicks

// Position calculation
function getCardPosition(cardIndex) {
    const diff = cardIndex - centerIndex;
    // Returns: center, left, right, hidden-left, hidden-right
}

// Sequential animation
function updateCardPositionsSequential(direction) {
    cards.forEach((card, index) => {
        setTimeout(() => {
            // Update position
        }, index * 50);  // Stagger by 50ms
    });
}
```

### CSS Transitions
```css
transition: transform 700ms ease-out, 
            opacity 700ms ease-out;
transform: translateZ(0);
backface-visibility: hidden;
```

---

## 🚀 How to Use

### Navigation
1. **Click** navigation buttons (← →)
2. **Use keyboard**: Arrow Left/Right
3. **Click center card** to navigate to track page
4. **Press 'D'** for debug info in console

### Development
```bash
# Start development server
npm start

# Opens at http://localhost:3000
```

---

## 📱 Responsive Breakpoints

| Screen Size | Cards Visible | Mascot | Card Size |
|------------|---------------|--------|-----------|
| < 768px    | Center only   | Hidden | 300x400px |
| 768px+     | All 3 cards   | Hidden | 420x520px |
| 1024px+    | All 3 cards   | Visible| 480x580px |

---

## 🎬 Animation Details

### Card Movement
- **Direction**: Sequential, not simultaneous
- **Timing**: 700ms with ease-out
- **Stagger**: 50ms delay between cards
- **GPU**: Hardware-accelerated transforms

### Hover Effects
- Navigation buttons: Scale 1.0 → 1.1 (300ms)
- Center card: Scale 1.0 → 1.03 with enhanced shadow

---

## 🐛 Debug Features

### Console Commands
```javascript
// Check current state
window.carouselDebug.debugState();

// Get current track
window.carouselDebug.getCurrentTrack();

// Jump to specific track
window.carouselDebug.navigateTo(0);  // Orchidarium
window.carouselDebug.navigateTo(1);  // Embung  
window.carouselDebug.navigateTo(2);  // Hutan Paping
```

---

## ♿ Accessibility

✅ Keyboard navigation
✅ Focus indicators
✅ ARIA labels on buttons
✅ Reduced motion support
✅ Semantic HTML structure

---

## 🔗 Integration

### Track Navigation
When clicking center card:
- Smooth opacity fade (300ms)
- Navigates to respective track page:
  - `track-orchidarium.html`
  - `track-embung.html`
  - `track-hutan-paping.html`

### Asset Requirements Met
✅ Track images (3): orchidarium.png, embung.png, hutan-paping.png
✅ Mascot layers: mascot-frame-back.png, mascot-frame-front.png
✅ Navigation: SVG arrows inline (no external files needed)
✅ Responsive images with proper sizing

---

## 🎨 Visual Hierarchy

```
Z-Index Layers:
40 - Title & Navigation Buttons
35 - Mascot Front Layer
30 - Center Card (clickable)
25 - Carousel Container
20 - Mascot Back Layer
10 - Side Cards
0  - Hidden Cards
```

---

## ✨ Key Improvements

1. **Pure Vanilla JS** - No frameworks, lightweight
2. **Sequential Animation** - Cards move one by one
3. **GPU Acceleration** - Smooth 60fps transitions
4. **Mobile-First** - Progressive enhancement
5. **Semantic HTML** - Clean, accessible structure
6. **Modern CSS** - Custom properties, flexbox
7. **Keyboard Support** - Full accessibility
8. **Debug Mode** - Easy development

---

## 📝 Notes

- Default center track: **Embung** (index 1)
- Animation lock: 750ms (prevents spam clicking)
- Card stagger: 50ms for smooth sequential effect
- Service Worker: Auto-registers for offline support
- Mascot positioning: Centered between cards

---

## 🎉 Result

A beautiful, modern, carousel-based landing page with:
- Smooth animations ✨
- Responsive design 📱
- Keyboard navigation ⌨️
- Clean code structure 🧹
- Production-ready implementation 🚀
