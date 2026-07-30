# AI Interview Coach - Responsive Design Specifications

## Table of Contents
1. [Breakpoint System](#breakpoint-system)
2. [Layout Strategies](#layout-strategies)
3. [Component Adaptations](#component-adaptations)
4. [Typography Scaling](#typography-scaling)
5. [Touch Optimization](#touch-optimization)
6. [Device-Specific Considerations](#device-specific-considerations)
7. [Testing Guidelines](#testing-guidelines)

---

## Breakpoint System

### Standard Breakpoints

| Breakpoint | Screen Width | CSS Class | Device Context |
|------------|--------------|------------|----------------|
| xs | 0px - 639px | `xs:` | Small phones |
| sm | 640px - 767px | `sm:` | Large phones, portrait tablets |
| md | 768px - 1023px | `md:` | Tablets, small laptops |
| lg | 1024px - 1279px | `lg:` | Desktops, laptops |
| xl | 1280px - 1535px | `xl:` | Large desktops |
| 2xl | 1536px+ | `2xl:` | Extra large screens |

### CSS Variables

```css
:root {
  --breakpoint-xs: 0px;
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}
```

### Media Query Examples

```css
/* Mobile First Approach */
.component {
  /* Mobile styles (default) */
  padding: 16px;
}

@media (min-width: 640px) {
  .component {
    padding: 24px;
  }
}

@media (min-width: 1024px) {
  .component {
    padding: 32px;
  }
}

/* Desktop First Approach */
.component {
  /* Desktop styles (default) */
  padding: 32px;
}

@media (max-width: 1023px) {
  .component {
    padding: 24px;
  }
}

@media (max-width: 639px) {
  .component {
    padding: 16px;
  }
}
```

---

## Layout Strategies

### Container Adaptations

**Mobile (< 640px)**
```css
.container {
  width: 100%;
  padding: 0 16px;
  max-width: 100%;
}
```

**Tablet (640px - 1023px)**
```css
.container {
  width: 100%;
  padding: 0 24px;
  max-width: 768px;
  margin: 0 auto;
}
```

**Desktop (1024px+)**
```css
.container {
  width: 100%;
  padding: 0 32px;
  max-width: 1280px;
  margin: 0 auto;
}
```

### Grid System Adaptations

**Mobile - Single Column**
```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}
```

**Tablet - Two Columns**
```css
@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
}
```

**Desktop - Three/Four Columns**
```css
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
}

@media (min-width: 1280px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Flex Layout Adaptations

**Mobile - Stacked**
```css
.flex-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
```

**Tablet - Horizontal**
```css
@media (min-width: 640px) {
  .flex-container {
    flex-direction: row;
    gap: 24px;
  }
}
```

### Navigation Adaptations

**Mobile - Bottom Navigation**
```css
.nav-mobile {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  padding: 12px 16px;
  background: white;
  border-top: 1px solid var(--color-gray-200);
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.nav-icon {
  width: 24px;
  height: 24px;
}
```

**Desktop - Top Navigation**
```css
@media (min-width: 1024px) {
  .nav-desktop {
    display: flex;
    align-items: center;
    gap: 32px;
  }
  
  .nav-mobile {
    display: none;
  }
  
  .nav-item {
    flex-direction: row;
    font-size: 14px;
  }
}
```

---

## Component Adaptations

### Header

**Mobile**
```css
.header {
  height: 56px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-logo {
  font-size: 18px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.header-menu-button {
  display: block;
}

.header-nav-links {
  display: none;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .header {
    height: 72px;
    padding: 0 32px;
  }
  
  .header-logo {
    font-size: 24px;
  }
  
  .header-menu-button {
    display: none;
  }
  
  .header-nav-links {
    display: flex;
    gap: 24px;
  }
}
```

### Cards

**Mobile**
```css
.card {
  padding: 16px;
  border-radius: 12px;
}

.card-title {
  font-size: 18px;
}

.card-content {
  font-size: 14px;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .card {
    padding: 24px;
    border-radius: 16px;
  }
  
  .card-title {
    font-size: 20px;
  }
  
  .card-content {
    font-size: 16px;
  }
}
```

### Buttons

**Mobile**
```css
.button {
  padding: 12px 20px;
  font-size: 14px;
  min-height: 44px; /* Touch target */
}

.button-full-width {
  width: 100%;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .button {
    padding: 12px 24px;
    font-size: 14px;
  }
  
  .button-full-width {
    width: auto;
  }
}
```

### Forms

**Mobile**
```css
.form-group {
  margin-bottom: 16px;
}

.form-input {
  height: 48px;
  font-size: 16px; /* Prevent zoom on iOS */
}

.form-label {
  font-size: 14px;
  margin-bottom: 8px;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .form-group {
    margin-bottom: 20px;
  }
  
  .form-input {
    height: 48px;
    font-size: 14px;
  }
  
  .form-label {
    font-size: 14px;
    margin-bottom: 8px;
  }
}
```

### Modals

**Mobile**
```css
.modal {
  position: fixed;
  inset: 0;
  padding: 16px;
  display: flex;
  align-items: flex-end; /* Bottom sheet on mobile */
}

.modal-content {
  width: 100%;
  max-height: 80vh;
  border-radius: 20px 20px 0 0;
  overflow-y: auto;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .modal {
    align-items: center;
    justify-content: center;
    padding: 32px;
  }
  
  .modal-content {
    width: 500px;
    max-height: 90vh;
    border-radius: 20px;
  }
}
```

### Tables

**Mobile - Card View**
```css
.table-mobile {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.table-row {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: white;
  border-radius: 12px;
  border: 1px solid var(--color-gray-200);
}

.table-cell {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-gray-100);
}

.table-cell:last-child {
  border-bottom: none;
}

.table-desktop {
  display: none;
}
```

**Desktop - Table View**
```css
@media (min-width: 1024px) {
  .table-mobile {
    display: none;
  }
  
  .table-desktop {
    display: table;
    width: 100%;
    border-collapse: collapse;
  }
  
  .table-row {
    display: table-row;
  }
  
  .table-cell {
    display: table-cell;
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-gray-200);
  }
}
```

---

## Typography Scaling

### Font Size Scale

| Breakpoint | Base Size | H1 | H2 | H3 | Body | Small |
|------------|-----------|----|----|----|------|-------|
| xs | 14px | 28px | 22px | 18px | 14px | 12px |
| sm | 14px | 30px | 24px | 20px | 14px | 12px |
| md | 16px | 32px | 26px | 20px | 16px | 14px |
| lg | 16px | 36px | 28px | 22px | 16px | 14px |
| xl | 16px | 40px | 32px | 24px | 16px | 14px |
| 2xl | 18px | 48px | 36px | 26px | 18px | 16px |

### Line Height Adjustments

**Mobile**
```css
body {
  font-size: 14px;
  line-height: 1.5;
}

h1 {
  font-size: 28px;
  line-height: 1.2;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  body {
    font-size: 16px;
    line-height: 1.6;
  }
  
  h1 {
    font-size: 36px;
    line-height: 1.1;
  }
}
```

### Fluid Typography

```css
/* Fluid font size using clamp() */
h1 {
  font-size: clamp(28px, 5vw, 48px);
}

h2 {
  font-size: clamp(22px, 3vw, 32px);
}

body {
  font-size: clamp(14px, 1.5vw, 16px);
}
```

---

## Touch Optimization

### Touch Target Sizes

**Minimum Standards**
- Buttons: 44x44px minimum
- Links: 44x44px minimum
- Form inputs: 48px height minimum
- Checkboxes/Radios: 44x44px hit area

**Implementation**
```css
.button {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 20px;
}

.touch-target {
  position: relative;
}

.touch-target::after {
  content: '';
  position: absolute;
  inset: -8px; /* Expand hit area */
}
```

### Spacing for Touch

**Mobile**
```css
.touch-friendly {
  padding: 16px;
  gap: 16px;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .touch-friendly {
    padding: 24px;
    gap: 24px;
  }
  
  .button-group {
    flex-direction: row;
    gap: 16px;
  }
}
```

### Swipe Gestures

**Horizontal Swipe**
```css
.swipe-container {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.swipe-item {
  scroll-snap-align: start;
  flex-shrink: 0;
}
```

### Pull to Refresh

```css
.pull-refresh {
  overscroll-behavior-y: contain;
}

.pull-refresh-indicator {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## Device-Specific Considerations

### Mobile Phones (< 640px)

**Layout**
- Single column layouts
- Bottom navigation for main app
- Hamburger menu for secondary navigation
- Full-width buttons
- Stacked form fields

**Interactions**
- Touch-optimized (44px minimum)
- Swipe gestures for navigation
- Pull to refresh
- Long press for context menus

**Performance**
- Optimize images (WebP, lazy loading)
- Minimize JavaScript
- Use CSS animations over JS
- Reduce network requests

**iOS Specific**
```css
/* Prevent zoom on input focus */
input {
  font-size: 16px;
}

/* Safe area for notched devices */
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-top {
  padding-top: env(safe-area-inset-top);
}
```

**Android Specific**
```css
/* Ripple effect */
.button {
  position: relative;
  overflow: hidden;
}

.button::after {
  content: '';
  position: absolute;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  transform: scale(0);
  animation: ripple 0.6s linear;
}

@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}
```

### Tablets (640px - 1023px)

**Layout**
- Two-column grids
- Side navigation
- Larger touch targets
- Optimized for both portrait and landscape

**Interactions**
- Touch and hover support
- Larger tap targets than mobile
- Swipe gestures still useful

**Orientation**
```css
/* Portrait */
@media (max-width: 767px) and (orientation: portrait) {
  .container {
    padding: 0 24px;
  }
}

/* Landscape */
@media (max-width: 1023px) and (orientation: landscape) {
  .container {
    padding: 0 32px;
  }
}
```

### Desktop (1024px+)

**Layout**
- Multi-column grids
- Top navigation
- Hover states enabled
- Larger content areas

**Interactions**
- Hover states for all interactive elements
- Keyboard navigation
- Mouse wheel scrolling
- Drag and drop

**Large Screens (1280px+)**
```css
@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
  
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### Ultra-Wide Screens (1536px+)

```css
@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
  
  body {
    font-size: 18px;
  }
}
```

---

## Screen-Specific Adaptations

### Landing Page

**Mobile**
```css
.hero {
  padding: 80px 16px;
  text-align: center;
}

.hero-title {
  font-size: 28px;
}

.hero-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.feature-grid {
  grid-template-columns: 1fr;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .hero {
    padding: 120px 32px;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 64px;
  }
  
  .hero-title {
    font-size: 48px;
  }
  
  .hero-buttons {
    flex-direction: row;
    gap: 16px;
  }
  
  .feature-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Interview Session

**Mobile**
```css
.session-container {
  padding: 16px;
}

.chat-area {
  height: calc(100vh - 200px);
}

.input-area {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
  background: white;
  border-top: 1px solid var(--color-gray-200);
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .session-container {
    padding: 32px;
    max-width: 1024px;
    margin: 0 auto;
  }
  
  .chat-area {
    height: 500px;
  }
  
  .input-area {
    position: static;
    padding: 0;
    background: transparent;
    border: none;
  }
}
```

### Analytics Dashboard

**Mobile**
```css
.stats-grid {
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.chart-container {
  height: 200px;
}

.table-view {
  display: none;
}

.card-view {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
```

**Desktop**
```css
@media (min-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }
  
  .chart-container {
    height: 300px;
  }
  
  .table-view {
    display: table;
  }
  
  .card-view {
    display: none;
  }
}
```

---

## Testing Guidelines

### Device Testing Matrix

| Device Type | Screen Size | Priority | Test Cases |
|-------------|-------------|----------|------------|
| iPhone SE | 375x667 | High | Basic functionality |
| iPhone 12/13 | 390x844 | High | Touch interactions |
| iPhone 14 Pro Max | 430x932 | Medium | Large screens |
| Android Small | 360x640 | Medium | Compact layouts |
| Android Large | 412x915 | High | Standard Android |
| iPad Mini | 768x1024 | High | Tablet portrait |
| iPad Pro | 1024x1366 | High | Tablet landscape |
| Laptop | 1366x768 | High | Compact desktop |
| Desktop | 1920x1080 | High | Standard desktop |
| Large Desktop | 2560x1440 | Medium | Ultra-wide |

### Browser Testing

**Desktop Browsers**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Mobile Browsers**
- Chrome Mobile
- Safari iOS
- Samsung Internet
- Firefox Mobile

### Testing Checklist

**Layout**
- [ ] No horizontal scroll on mobile
- [ ] Content fits within viewport
- [ ] Text is readable without zooming
- [ ] Images scale properly
- [ ] Grids adapt correctly

**Touch**
- [ ] Touch targets are 44px minimum
- [ ] Buttons respond to touch
- [ ] Swipe gestures work
- [ ] Pull to refresh functions
- [ ] Long press actions work

**Performance**
- [ ] Load time < 3 seconds on 3G
- [ ] Smooth scrolling (60fps)
- [ ] Animations are smooth
- [ ] No layout shifts
- [ ] Images are optimized

**Accessibility**
- [ ] Keyboard navigation works
- [ ] Screen readers function
- [ ] Color contrast meets standards
- [ ] Text can be resized
- [ ] Focus states are visible

### Testing Tools

**Browser DevTools**
- Chrome DevTools Device Mode
- Firefox Responsive Design Mode
- Safari Web Inspector

**Online Tools**
- BrowserStack
- LambdaTest
- Responsinator
- MobileTest.me

**Local Testing**
- Chrome Remote Debugging
- Safari Web Inspector (iOS Simulator)
- Android Studio Emulator

---

## Responsive Design Patterns

### Mobile-First Approach

```css
/* Start with mobile styles */
.component {
  padding: 16px;
  font-size: 14px;
}

/* Add tablet styles */
@media (min-width: 640px) {
  .component {
    padding: 24px;
    font-size: 14px;
  }
}

/* Add desktop styles */
@media (min-width: 1024px) {
  .component {
    padding: 32px;
    font-size: 16px;
  }
}
```

### Container Queries (Future)

```css
.card-container {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    flex-direction: row;
  }
}
```

### Responsive Images

```html
<picture>
  <source media="(min-width: 1024px)" srcset="image-large.webp">
  <source media="(min-width: 640px)" srcset="image-medium.webp">
  <img src="image-small.webp" alt="Description" loading="lazy">
</picture>
```

---

## Performance Optimization

### Critical CSS

```css
/* Load critical CSS inline */
@media (min-width: 1024px) {
  /* Desktop-specific styles can be deferred */
}
```

### Lazy Loading

```html
<img src="placeholder.jpg" 
     data-src="actual-image.jpg" 
     loading="lazy" 
     alt="Description">
```

### Responsive Images

```css
img {
  max-width: 100%;
  height: auto;
}
```

---

## Best Practices

### Do's
- Design mobile-first
- Use relative units (%, em, rem)
- Test on real devices
- Optimize images for mobile
- Use appropriate touch targets
- Consider network conditions
- Test with slow connections

### Don'ts
- Don't use fixed widths
- Don't rely on hover for critical actions
- Don't use tiny fonts on mobile
- Don't ignore landscape orientation
- Don't forget about safe areas
- Don't use large images without optimization
- Don't assume fast internet

---

## Implementation Notes

### Tailwind Responsive Classes

```jsx
<div className="p-4 md:p-6 lg:p-8">
  <h1 className="text-2xl md:text-3xl lg:text-4xl">
    Heading
  </h1>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {/* Content */}
  </div>
</div>
```

### CSS Custom Properties

```css
:root {
  --spacing-mobile: 16px;
  --spacing-tablet: 24px;
  --spacing-desktop: 32px;
}

@media (min-width: 640px) {
  :root {
    --spacing-current: var(--spacing-tablet);
  }
}

@media (min-width: 1024px) {
  :root {
    --spacing-current: var(--spacing-desktop);
  }
}

.component {
  padding: var(--spacing-current);
}
```

---

## Version History

- **v1.0** - Initial responsive design specifications
- Last updated: June 2026
