# Responsive Design Specifications

## Breakpoint System

### Breakpoint Definitions

| Breakpoint | Min Width | Max Width | Device Type | Common Devices |
|------------|-----------|-----------|-------------|----------------|
| xs | 320px | 479px | Small Mobile | iPhone SE, small phones |
| sm | 480px | 767px | Mobile | iPhone, Android phones |
| md | 768px | 1023px | Tablet | iPad, tablets |
| lg | 1024px | 1919px | Desktop | Laptops, desktops |
| xl | 1920px | ∞ | Large Desktop | Large monitors, 4K displays |

### CSS Variables

```css
:root {
  --breakpoint-xs: 320px;
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1920px;
}
```

---

## Container Widths

### Responsive Container

| Breakpoint | Max Width | Padding |
|------------|-----------|---------|
| xs | 100% | 12px |
| sm | 100% | 16px |
| md | 728px | 24px |
| lg | 992px | 32px |
| xl | 1200px | 48px |

```css
.container {
  width: 100%;
  margin: 0 auto;
  padding: 0 16px;
}

@media (min-width: 768px) {
  .container {
    max-width: 728px;
    padding: 0 24px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 992px;
    padding: 0 32px;
  }
}

@media (min-width: 1920px) {
  .container {
    max-width: 1200px;
    padding: 0 48px;
  }
}
```

---

## Typography Scale

### Responsive Font Sizes

| Scale | xs | sm | md | lg | xl |
|-------|----|----|----|----|-----|
| Display 1 | 32px | 36px | 42px | 48px | 56px |
| Display 2 | 28px | 32px | 36px | 40px | 48px |
| Display 3 | 24px | 28px | 32px | 36px | 42px |
| Heading 1 | 20px | 22px | 24px | 26px | 28px |
| Heading 2 | 18px | 20px | 22px | 24px | 26px |
| Heading 3 | 16px | 18px | 20px | 22px | 24px |
| Heading 4 | 14px | 16px | 18px | 20px | 22px |
| Body Large | 16px | 16px | 18px | 18px | 20px |
| Body | 14px | 14px | 16px | 16px | 18px |
| Body Small | 12px | 12px | 14px | 14px | 16px |
| Caption | 11px | 11px | 12px | 12px | 14px |

```css
/* Fluid typography using clamp */
h1 {
  font-size: clamp(1.25rem, 2vw + 1rem, 1.75rem);
}

/* Step-based typography */
@media (max-width: 767px) {
  h1 { font-size: 24px; }
  h2 { font-size: 20px; }
  h3 { font-size: 18px; }
}

@media (min-width: 768px) and (max-width: 1023px) {
  h1 { font-size: 28px; }
  h2 { font-size: 24px; }
  h3 { font-size: 20px; }
}

@media (min-width: 1024px) {
  h1 { font-size: 32px; }
  h2 { font-size: 28px; }
  h3 { font-size: 24px; }
}
```

---

## Spacing Scale

### Responsive Spacing

| Space | xs | sm | md | lg | xl |
|-------|----|----|----|----|-----|
| 1 | 4px | 4px | 4px | 4px | 4px |
| 2 | 6px | 8px | 8px | 8px | 8px |
| 3 | 8px | 10px | 12px | 12px | 12px |
| 4 | 10px | 12px | 16px | 16px | 16px |
| 5 | 12px | 16px | 20px | 20px | 20px |
| 6 | 16px | 20px | 24px | 24px | 24px |
| 8 | 20px | 24px | 32px | 32px | 32px |
| 10 | 24px | 32px | 40px | 40px | 40px |
| 12 | 32px | 40px | 48px | 48px | 48px |

```css
/* Component padding */
.card {
  padding: 12px; /* xs */
}

@media (min-width: 768px) {
  .card {
    padding: 16px; /* md */
  }
}

@media (min-width: 1024px) {
  .card {
    padding: 24px; /* lg */
  }
}
```

---

## Grid System

### Responsive Grid

| Breakpoint | Columns | Gap |
|------------|---------|-----|
| xs | 1 | 8px |
| sm | 2 | 12px |
| md | 2 | 16px |
| lg | 3 | 24px |
| xl | 4 | 32px |

```css
.grid {
  display: grid;
  gap: 8px;
  grid-template-columns: 1fr;
}

@media (min-width: 480px) {
  .grid {
    gap: 12px;
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 768px) {
  .grid {
    gap: 16px;
  }
}

@media (min-width: 1024px) {
  .grid {
    gap: 24px;
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1920px) {
  .grid {
    gap: 32px;
    grid-template-columns: repeat(4, 1fr);
  }
}
```

---

## Component Adaptations

### Navigation

#### Desktop (lg+)
- **Layout**: Horizontal header with sidebar
- **Sidebar**: Always visible, 280px width
- **Menu**: Full navigation with labels
- **User Profile**: Avatar with dropdown

#### Tablet (md)
- **Layout**: Horizontal header with collapsible sidebar
- **Sidebar**: Collapsible to icons only (64px)
- **Menu**: Navigation with tooltips
- **User Profile**: Avatar with dropdown

#### Mobile (sm, xs)
- **Layout**: Compact header with bottom navigation
- **Sidebar**: Hidden, accessible via hamburger menu
- **Menu**: Bottom navigation bar (4 items)
- **User Profile**: Avatar in header

```css
/* Desktop sidebar */
.sidebar {
  width: 280px;
  display: flex;
}

/* Tablet sidebar */
@media (max-width: 1023px) {
  .sidebar {
    width: 64px;
  }
  .sidebar-label {
    display: none;
  }
}

/* Mobile sidebar */
@media (max-width: 767px) {
  .sidebar {
    display: none;
  }
  .bottom-nav {
    display: flex;
  }
}
```

---

### Buttons

#### Desktop (lg+)
- **Height**: 44px
- **Padding**: 16px 24px
- **Font Size**: 15px

#### Tablet (md)
- **Height**: 40px
- **Padding**: 12px 20px
- **Font Size**: 14px

#### Mobile (sm, xs)
- **Height**: 36px
- **Padding**: 12px 16px
- **Font Size**: 14px

```css
.button {
  height: 44px;
  padding: 16px 24px;
  font-size: 15px;
}

@media (max-width: 1023px) {
  .button {
    height: 40px;
    padding: 12px 20px;
    font-size: 14px;
  }
}

@media (max-width: 767px) {
  .button {
    height: 36px;
    padding: 12px 16px;
  }
}
```

---

### Cards

#### Desktop (lg+)
- **Padding**: 24px
- **Border Radius**: 12px
- **Shadow**: Medium
- **Grid**: 3-4 columns

#### Tablet (md)
- **Padding**: 20px
- **Border Radius**: 12px
- **Shadow**: Light
- **Grid**: 2-3 columns

#### Mobile (sm, xs)
- **Padding**: 16px
- **Border Radius**: 8px
- **Shadow**: Subtle
- **Grid**: 1-2 columns

```css
.card {
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
}

@media (max-width: 1023px) {
  .card {
    padding: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }
}

@media (max-width: 767px) {
  .card {
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
}
```

---

### Forms

#### Desktop (lg+)
- **Input Height**: 44px
- **Label Position**: Above input
- **Layout**: Multi-column (2-3 columns)
- **Spacing**: 24px between fields

#### Tablet (md)
- **Input Height**: 40px
- **Label Position**: Above input
- **Layout**: Single or 2-column
- **Spacing**: 20px between fields

#### Mobile (sm, xs)
- **Input Height**: 36px
- **Label Position**: Above input
- **Layout**: Single column
- **Spacing**: 16px between fields

```css
.form-group {
  margin-bottom: 24px;
}

.input {
  height: 44px;
}

@media (max-width: 1023px) {
  .form-group {
    margin-bottom: 20px;
  }
  .input {
    height: 40px;
  }
}

@media (max-width: 767px) {
  .form-group {
    margin-bottom: 16px;
  }
  .input {
    height: 36px;
  }
}
```

---

### Modals

#### Desktop (lg+)
- **Max Width**: 600px
- **Position**: Centered
- **Animation**: Scale in from 0.9
- **Backdrop**: Semi-transparent overlay

#### Tablet (md)
- **Max Width**: 500px
- **Position**: Centered
- **Animation**: Scale in from 0.9
- **Backdrop**: Semi-transparent overlay

#### Mobile (sm, xs)
- **Max Width**: 100%
- **Position**: Bottom sheet
- **Animation**: Slide up from bottom
- **Backdrop**: Semi-transparent overlay

```css
.modal-dialog {
  max-width: 600px;
  margin: auto;
}

@media (max-width: 767px) {
  .modal-dialog {
    max-width: 100%;
    margin: 0;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    border-radius: 16px 16px 0 0;
  }
}
```

---

### Tables

#### Desktop (lg+)
- **Layout**: Full table with all columns
- **Padding**: 16px cells
- **Font Size**: 14px
- **Actions**: Inline buttons

#### Tablet (md)
- **Layout**: Table with horizontal scroll
- **Padding**: 12px cells
- **Font Size**: 13px
- **Actions**: Dropdown menu

#### Mobile (sm, xs)
- **Layout**: Card view (table → cards)
- **Padding**: 16px cards
- **Font Size**: 14px
- **Actions**: Bottom of card

```css
.table {
  display: table;
}

@media (max-width: 767px) {
  .table {
    display: block;
  }
  
  .table-row {
    display: block;
    margin-bottom: 16px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 16px;
  }
  
  .table-cell {
    display: block;
    padding: 8px 0;
  }
}
```

---

## Screen-Specific Adaptations

### Landing/Setup Screen

#### Desktop (lg+)
- **Layout**: Split 40/60
- **Resume Upload**: Left panel, 300px height
- **Configuration**: Right panel, full height
- **Mode Cards**: Horizontal, 3 cards
- **Category Grid**: 3x3 grid
- **Hero**: Full width with gradient

#### Tablet (md)
- **Layout**: Stacked vertical
- **Resume Upload**: Top, 250px height
- **Configuration**: Below, full width
- **Mode Cards**: Horizontal scroll
- **Category Grid**: 2x3 grid
- **Hero**: Simplified

#### Mobile (sm, xs)
- **Layout**: Single column
- **Resume Upload**: Compact, 200px height
- **Configuration**: Accordions
- **Mode Cards**: Vertical stack
- **Category Grid**: 2 columns, horizontal scroll
- **Hero**: Headline only

---

### Interview Session Screen

#### Desktop (lg+)
- **Layout**: Centered with feedback panel
- **Question Card**: 800px max-width
- **Feedback Panel**: Right side, 320px width
- **Voice Panel**: Expanded by default
- **Navigation**: Full footer

#### Tablet (md)
- **Layout**: Centered, slide-in feedback
- **Question Card**: Full width
- **Feedback Panel**: Drawer from right
- **Voice Panel**: Collapsible
- **Navigation**: Compact footer

#### Mobile (sm, xs)
- **Layout**: Stacked, bottom sheet feedback
- **Question Card**: Full width
- **Feedback Panel**: Bottom sheet
- **Voice Panel**: Modal overlay
- **Navigation**: Sticky bottom bar

---

### Interview Results Screen

#### Desktop (lg+)
- **Layout**: Two-column (60/40)
- **Hero Score**: Full width, 300px height
- **Performance Chart**: Full width, 400px height
- **Radar Chart**: Right panel, 400x400px
- **Question Review**: Accordion, full width

#### Tablet (md)
- **Layout**: Stacked
- **Hero Score**: Full width, 250px height
- **Performance Chart**: Full width, 300px height
- **Radar Chart**: Smaller or modal
- **Question Review**: Full width cards

#### Mobile (sm, xs)
- **Layout**: Single column
- **Hero Score**: Compact, 200px height
- **Performance Chart**: Vertical bars
- **Radar Chart**: Tap to expand
- **Question Review**: Full width cards

---

### Analytics Dashboard Screen

#### Desktop (lg+)
- **Layout**: Sidebar + main content
- **Sidebar**: Always visible, 280px
- **Metrics Row**: 4 cards, horizontal
- **Charts**: Full detail with tooltips
- **Category Grid**: 3x2 grid
- **Timeline**: Full width

#### Tablet (md)
- **Layout**: Collapsible sidebar + main content
- **Sidebar**: Collapsible to icons
- **Metrics Row**: 2x2 grid
- **Charts**: Responsive width
- **Category Grid**: 2x3 grid
- **Timeline**: Compact

#### Mobile (sm, xs)
- **Layout**: Bottom nav + main content
- **Sidebar**: Hidden
- **Metrics Row**: Horizontal scroll
- **Charts**: Simplified, touch-optimized
- **Category Grid**: 2 columns, scroll
- **Timeline**: Card-based

---

## Touch Targets

### Minimum Touch Target Sizes

| Element | Minimum Size | Recommended Size |
|---------|--------------|------------------|
| Buttons | 44x44px | 48x48px |
| Links | 44x44px | 48x48px |
| Checkboxes | 44x44px | 48x48px |
| Radio Buttons | 44x44px | 48x48px |
| Toggles | 44x24px | 48x28px |
| Icons | 44x44px | 48x48px |

```css
/* Ensure touch targets meet minimum size */
.button {
  min-height: 44px;
  min-width: 44px;
}

/* Increase touch target for small icons */
.icon-button {
  padding: 12px; /* Increases touch target */
}

.icon-button svg {
  width: 20px;
  height: 20px;
}
```

---

## Orientation Handling

### Landscape vs Portrait

#### Portrait (Mobile)
- **Layout**: Single column, vertical scroll
- **Navigation**: Bottom bar
- **Modals**: Bottom sheets
- **Keyboards**: Avoid covering inputs

#### Landscape (Mobile)
- **Layout**: Compact, horizontal scroll
- **Navigation**: Compact header
- **Modals**: Centered dialogs
- **Keyboards**: Adjust viewport

```css
@media (orientation: landscape) and (max-height: 500px) {
  .modal-dialog {
    max-height: 90vh;
    overflow-y: auto;
  }
  
  .bottom-nav {
    display: none;
  }
  
  .header-nav {
    display: flex;
  }
}
```

---

## Safe Areas

### Notch and Home Indicator Support

```css
/* Safe area insets for modern devices */
.container {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

/* Bottom navigation with home indicator */
.bottom-nav {
  padding-bottom: calc(16px + env(safe-area-inset-bottom));
}
```

---

## Performance Considerations

### Responsive Images

```css
/* Responsive image loading */
img {
  max-width: 100%;
  height: auto;
}

/* Use srcset for different resolutions */
<img 
  src="image-800.jpg"
  srcset="image-400.jpg 400w,
          image-800.jpg 800w,
          image-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px,
         (max-width: 1200px) 800px,
         1200px"
  alt="Description"
>
```

### Lazy Loading

```css
/* Lazy load below-the-fold content */
.lazy-load {
  content-visibility: auto;
  contain-intrinsic-size: 0 500px;
}
```

### Critical CSS

```css
/* Load critical CSS first */
@media (max-width: 767px) {
  /* Mobile-first critical styles */
}

@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles - can be lazy loaded */
}
```

---

## Testing Strategy

### Device Testing
- **Real Devices**: Test on actual devices when possible
- **Browser DevTools**: Use device emulation for quick testing
- **Viewport Testing**: Test at multiple viewport sizes
- **Orientation Testing**: Test both portrait and landscape

### Breakpoint Testing
- **xs (320px)**: Small phones
- **sm (480px)**: Standard phones
- **md (768px)**: Tablets
- **lg (1024px)**: Laptops
- **xl (1920px)**: Large monitors

### Accessibility Testing
- **Keyboard Navigation**: Test tab order at all breakpoints
- **Screen Readers**: Test with NVDA/JAWS at all breakpoints
- **Touch Targets**: Verify minimum sizes on mobile
- **Text Scaling**: Test with 200% text zoom

---

## Best Practices

### Mobile-First Approach
1. **Start with mobile styles**: Design for smallest screen first
2. **Progressive enhancement**: Add features for larger screens
3. **Performance priority**: Optimize for mobile constraints
4. **Touch optimization**: Prioritize touch interactions

### Fluid Typography
1. **Use clamp()**: Fluid scaling between min and max
2. **Relative units**: Use rem/em for accessibility
3. **Line height**: Maintain readable line heights
4. **Font loading**: Optimize web font loading

### Flexible Layouts
1. **Flexbox**: Use for one-dimensional layouts
2. **Grid**: Use for two-dimensional layouts
3. **Percentage widths**: Avoid fixed widths
4. **Max-width constraints**: Prevent overly wide content

### Performance
1. **Minimize requests**: Combine assets when possible
2. **Optimize images**: Use appropriate formats and sizes
3. **Lazy loading**: Load content as needed
4. **Code splitting**: Split JavaScript by route
