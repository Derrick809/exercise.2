# Derry Movie Box - Visual Design Guide

## 🎨 Design System Overview

This document describes the visual design and layout of the Derry Movie Box Netflix-style landing page.

---

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                    NAVIGATION BAR                        │
│  [Logo] [Search Bar ─────────────] [Nav Links]         │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    HERO BANNER                           │
│                                                          │
│  [Featured Movie Info]        [Movie Poster/Background] │
│  • Title                                                 │
│  • Description                                           │
│  • [Play] [More Info] buttons                           │
│                                                          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ 🔥 Trending Now                                          │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐          │
│ │Movie │ │Movie │ │Movie │ │Movie │ │Movie │ ...      │
│ │Card  │ │Card  │ │Card  │ │Card  │ │Card  │          │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ ⭐ Popular                                               │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐          │
│ │Movie │ │Movie │ │Movie │ │Movie │ │Movie │ ...      │
│ │Card  │ │Card  │ │Card  │ │Card  │ │Card  │          │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ 🏆 Top Rated                                             │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐          │
│ │Movie │ │Movie │ │Movie │ │Movie │ │Movie │ ...      │
│ │Card  │ │Card  │ │Card  │ │Card  │ │Card  │          │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘          │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                      FOOTER                              │
│  About | Quick Links | Data Source                       │
└─────────────────────────────────────────────────────────┘
```

---

## 🎬 Navigation Bar Details

```
┌─────────────────────────────────────────────────────────┐
│ ▶ Derry    [Search Box ────────] [Home] [Trending]    │
│ Movie Box                                [Top Rated]     │
└─────────────────────────────────────────────────────────┘
```

### Elements:
- **Logo**: Red play button + "Derry Movie Box" text
- **Search Bar**: Input field with search icon button
- **Nav Links**: Home, Trending, Top Rated
- **Sticky**: Stays at top while scrolling

---

## 🎯 Hero Banner Details

```
┌──────────────────────────────────────────────────────────┐
│                                                           │
│  Movie Title                     [Movie Background]      │
│  ═════════════════════════════════════════════════════   │
│                                                           │
│  Movie description goes here...                           │
│  Lorem ipsum dolor sit amet, consectetur adipiscing      │
│  elit, sed do eiusmod tempor incididunt ut labore.       │
│                                                           │
│  [▶ Play]  [ⓘ More Info]                                │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Design:
- Full viewport height
- Background image with gradient overlay
- Text on left side, image on right
- Large, bold title
- Descriptive text
- Two action buttons

---

## 🎬 Movie Card Design

```
Normal State:
┌────────────┐
│            │
│   Movie    │  180x270px
│   Poster   │
│            │
└────────────┘

Hover State:
┌────────────┐
│  ▶ Play    │  (Overlay appears)
│   Movie    │  
│   Poster   │  (Card scales up)
│  Title     │  (Info slides up)
│  ⭐ 8.5/10 │
│  2024      │
└────────────┘
```

### Card Features:
- Size: 180px × 270px
- Rounded corners
- Shadow effect
- Hover: Scale 1.08x
- Hover: Show overlay with play button
- Hover: Show title and rating
- Lazy loading images

---

## 📱 Responsive Breakpoints

### Desktop (1201px+)
```
Full layout with all features
- Wide search bar
- All navigation visible
- Large movie cards (180px)
- 6-7 cards per row
```

### Tablet (769px - 1200px)
```
Adjusted layout
- Compact search
- Simplified navigation
- Medium cards (150px)
- 4-5 cards per row
```

### Mobile (480px - 768px)
```
Mobile optimized
- Stacked layout
- Small cards (120px)
- 2-3 cards per row
- Single column search results
```

### Small Mobile (<480px)
```
Minimal layout
- Minimal navigation
- Tiny cards (100px)
- 2 cards per row
- Essential features only
```

---

## 🎨 Color Usage

### Primary Colors
- **#E50914** (Red) - Buttons, highlights, accents
- **#141414** (Dark) - Main background
- **#0f0f0f** (Darker) - Secondary backgrounds

### Text Colors
- **#ffffff** (White) - Primary text
- **#b3b3b3** (Gray) - Secondary text
- **#E50914** (Red) - Highlighted text

### Usage Examples
```
Background:      #141414 (Dark gray-black)
Cards:           #0f0f0f (Darker background)
Buttons:         #E50914 (Bright red)
Button Hover:    #f40612 (Darker red)
Main Text:       #ffffff (White)
Meta Text:       #b3b3b3 (Medium gray)
Borders:         rgba(229,9,20,0.1) (Red with opacity)
```

---

## ✨ Animation Details

### Navbar Animations
```
On Scroll:
Transparent → Darker background
Light style → Heavier shadow
Time: 0.3s
Easing: ease
```

### Card Hover Animations
```
Scale: 1.0 → 1.08
Shadow: Small → Large
Time: 0.3s
Overlay: 0% → 100% opacity
Info: translateY(20px) → translateY(0)
```

### Button Hover Animations
```
Background: Primary → Darker
Scale: 1.0 → 1.05
Time: 0.3s
```

### Modal Animations
```
Fade In: opacity 0 → 1
Slide Up: translateY(50px) → 0
Time: 0.3s
Easing: ease
```

---

## 🔤 Typography

### Font Family
- System fonts: `-apple-system, BlinkMacSystemFont, 'Segoe UI'`
- Fallback: `'Helvetica', 'Arial', sans-serif`

### Font Sizes
```
Logo:              1.5rem (24px)
Hero Title:        4rem (64px) desktop
                   2rem (32px) mobile
Hero Description:  1.2rem (19px) desktop
                   0.95rem (15px) mobile
Section Title:     2rem (32px) desktop
                   1.3rem (21px) mobile
Card Title:        0.9rem (14px)
Button Text:       1rem (16px)
Footer Text:       0.9rem (14px)
```

### Font Weights
- Regular: 400
- Medium: 500
- Semi-bold: 600
- Bold: 700
- Extra Bold: 900 (Logo)

---

## 📦 Modal Design

```
┌──────────────────────────────────┐
│  [X]                             │  Close button (top-right)
├──────────────────────────────────┤
│                                  │
│        Movie Poster Image        │  Large poster (responsive)
│                                  │
├──────────────────────────────────┤
│  Movie Title                     │
│  ⭐ 8.5/10                       │  Rating
│  Beautiful description of movie  │  Description
│  that spans multiple lines...    │
│                                  │
│  Release Date: 2024-01-15        │  Info grid
│  Rating: 8.5/10                  │
└──────────────────────────────────┘
```

### Modal Features:
- Dark background overlay
- Centered card
- Close button on top-right
- Responsive max-width (600px)
- Smooth animations
- Click outside to close

---

## 🔍 Search Results Layout

### Grid View
```
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│Movie │ │Movie │ │Movie │ │Movie │
│Card  │ │Card  │ │Card  │ │Card  │
└──────┘ └──────┘ └──────┘ └──────┘

┌──────┐ ┌──────┐ ┌──────┐
│Movie │ │Movie │ │Movie │
│Card  │ │Card  │ │Card  │
└──────┘ └──────┘ └──────┘
```

- Grid layout (auto-fit)
- Min card width: 150px
- Responsive columns
- Equal spacing
- Full width utilization

---

## 🎬 Interaction Flow

### User Journey 1: Browse Movies
```
User Opens App
    ↓
Navbar loads (sticky at top)
    ↓
Hero banner displays (featured movie)
    ↓
Movie sections load with API data
    ↓
User scrolls and explores
    ↓
Navbar darkens on scroll
    ↓
User sees animated cards on hover
```

### User Journey 2: Search
```
User types in search bar
    ↓
User presses Enter or clicks search
    ↓
Results load in grid
    ↓
Page scrolls to results
    ↓
User clicks movie for details
    ↓
Modal opens with information
```

### User Journey 3: View Details
```
User clicks movie card or button
    ↓
Modal opens with animation
    ↓
User sees:
- Poster image
- Title
- Rating
- Release date
- Description
    ↓
User clicks close button or outside
    ↓
Modal closes smoothly
```

---

## 🔧 Spacing Guidelines

### Padding
- Container padding: 2rem
- Section padding: 3rem (top/bottom)
- Card padding: 1rem
- Button padding: 0.875rem 2rem

### Margins
- Section margins: 3rem
- Card gaps: 0.5rem
- Feature gaps: 1.5rem

### Gaps
- Navbar items: 2rem
- Feature grid: 1.5rem
- Tech stack: 1rem

---

## ✅ Design Consistency

All elements maintain:
- Consistent color scheme
- Similar padding and margins
- Smooth transitions (0.3s)
- Proper z-index layering
- Accessibility standards
- Mobile-first approach

---

*This design guide ensures consistent and beautiful UI across the entire application.*
