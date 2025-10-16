# Mascot Position Quick Reference

## 🎯 Current Settings

### Position & Scale
```css
/* Mascot appears at top-right corner of center card */
/* Scaled down to 40% of original size */

Base (Mobile hidden): 120px right, 180px up, 40% scale
Tablet (≥768px):      130px right, 190px up, 40% scale
Desktop (≥1024px):    150px right, 200px up, 40% scale
```

---

## 📐 Visual Layout

```
Desktop View:
┌────────────────────────────────────────────────┐
│ EPICS 360                                      │
│ Kebun Raya...                                  │
│                                                │
│                                      🐻        │ ← Mascot
│                                    (40% size)  │    40% scale
│                                                │    Top-right
│                                                │    corner
│     ┌────────────┐  ┌────────────┐  ┌────────────┐
│     │            │  │            │  │            │
│     │    Left    │  │   CENTER   │  │   Right    │
│     │    Card    │  │    CARD    │  │    Card    │
│     │            │  │            │  │            │
│     └────────────┘  └────────────┘  └────────────┘
│                                                │
│           ← prev          next →               │
└────────────────────────────────────────────────┘
```

---

## ⚙️ Quick Adjustments

### Move Mascot Further Right
```css
transform: translate(-50%, -50%) translate(180px, -180px) scale(0.4);
                                          ↑ +30px more
```

### Move Mascot Higher
```css
transform: translate(-50%, -50%) translate(120px, -220px) scale(0.4);
                                                  ↑ -40px more
```

### Make Mascot Bigger (50%)
```css
transform: translate(-50%, -50%) translate(120px, -180px) scale(0.5);
                                                          ↑ 0.5 = 50%
```

### Make Mascot Smaller (30%)
```css
transform: translate(-50%, -50%) translate(120px, -180px) scale(0.3);
                                                          ↑ 0.3 = 30%
```

---

## 🔍 Where to Edit

**File**: `src/styles/landing.css`

**Lines to modify**:
1. Line ~105: Base mascot styles
2. Line ~340: Tablet styles (768px+)
3. Line ~380: Desktop styles (1024px+)

---

## 📱 Responsive Behavior

| Screen | Mascot Visible? | Scale | Position |
|--------|----------------|-------|----------|
| Mobile (< 768px) | ❌ Hidden | - | - |
| Tablet (768px+) | ✅ Visible | 40% | 130px right, 190px up |
| Desktop (1024px+) | ✅ Visible | 40% | 150px right, 200px up |

---

## 🎨 Z-Index Layers

```
Top → Bottom:
┌─────────────────────────────────┐
│ 37: Mascot Front (Top layer)   │
│ 36: Mascot Back                │
│ 35: Navigation buttons         │
│ 30: Active center card         │
│ 25: Carousel container         │
│ 20: Side cards                 │
└─────────────────────────────────┘
```

Mascot appears **ABOVE** all cards

---

## ✅ Quick Test

1. Open landing page
2. On desktop (≥1024px), mascot should appear at top-right of center card
3. Should be small (40% of original)
4. Should not block card interactions
5. On mobile, mascot should be hidden

---

**Need to revert?** Change transform to:
```css
transform: translate(-50%, -50%);
/* And adjust z-index back to 20 */
```
