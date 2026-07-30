# Animation & Interaction Patterns

## Animation Principles

### Core Principles
1. **Purposeful**: Every animation should serve a clear purpose
2. **Performant**: Use GPU-accelerated properties (transform, opacity)
3. **Natural**: Follow physics and real-world motion
4. **Accessible**: Respect `prefers-reduced-motion` preference
5. **Consistent**: Maintain consistent timing and easing across the app

### Performance Guidelines
- **Use**: Transform (translate, scale, rotate), Opacity
- **Avoid**: Width, height, top, left (causes layout thrashing)
- **Will-change**: Hint for complex animations
- **Contain**: Isolate animated elements
- **Duration**: Keep under 500ms for UI animations

---

## Animation Timing

### Duration Scale

| Duration | Use Case | Easing |
|----------|----------|--------|
| 100ms | Micro-interactions (button clicks) | ease-out |
| 150ms | Hover states, focus transitions | ease-out |
| 200ms | State changes, toggles | ease-in-out |
| 300ms | Page transitions, modals | ease-out |
| 400ms | Complex transitions | ease-in-out |
| 500ms | Hero animations | ease-out |
| 1000ms | Loading animations | linear |

### Easing Functions

```css
/* Ease-out - Fast start, slow end (most natural) */
ease-out: cubic-bezier(0.215, 0.61, 0.355, 1)

/* Ease-in-out - Smooth start and end */
ease-in-out: cubic-bezier(0.645, 0.045, 0.355, 1)

/* Ease-in - Slow start, fast end (rare use) */
ease-in: cubic-bezier(0.55, 0.055, 0.675, 0.19)

/* Linear - Constant speed (loading spinners) */
linear: cubic-bezier(0, 0, 1, 1)

/* Spring - Bouncy effect (playful) */
spring: cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

---

## Page Transitions

### Fade In
**Use Case**: Initial page load, content appearance
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Opacity 0 → 1

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Slide Up
**Use Case**: Content sections, modals
**Duration**: 400ms
**Easing**: ease-out
**Properties**: Opacity 0 → 1, translateY 20px → 0

```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Slide Right
**Use Case**: Next question, forward navigation
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateX -20px → 0, Opacity 0 → 1

```css
@keyframes slideRight {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

### Slide Left
**Use Case**: Previous question, back navigation
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateX 20px → 0, Opacity 0 → 1

```css
@keyframes slideLeft {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
```

### Scale In
**Use Case**: Modals, overlays
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Scale 0.9 → 1, Opacity 0 → 1

```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

---

## Micro-Interactions

### Button Hover
**Use Case**: Button hover states
**Duration**: 200ms
**Easing**: ease-out
**Properties**: Scale 1 → 1.02, Shadow increase

```css
.button:hover {
  transform: scale(1.02);
  box-shadow: 0 6px 16px rgba(99, 102, 241, 0.4);
  transition: all 200ms ease-out;
}
```

### Button Click
**Use Case**: Button active state
**Duration**: 100ms
**Easing**: ease-out
**Properties**: Scale 1 → 0.98

```css
.button:active {
  transform: scale(0.98);
  transition: transform 100ms ease-out;
}
```

### Card Hover
**Use Case**: Card hover effects
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateY 0 → -4px, Shadow increase

```css
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transition: all 300ms ease-out;
}
```

### Input Focus
**Use Case**: Input field focus
**Duration**: 200ms
**Easing**: ease-out
**Properties**: Border color, Box shadow

```css
.input:focus {
  border-color: #6366F1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  transition: all 200ms ease-out;
}
```

### Checkbox Animation
**Use Case**: Checkbox selection
**Duration**: 200ms
**Easing**: spring
**Properties**: Scale 0.8 → 1, Background color

```css
.checkbox:checked {
  background-color: #6366F1;
  transform: scale(1);
  animation: checkboxPop 200ms cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes checkboxPop {
  0% { transform: scale(0.8); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}
```

---

## Loading Animations

### Spinner
**Use Case**: Generic loading state
**Duration**: 1s (infinite)
**Easing**: linear
**Properties**: Rotate 0deg → 360deg

```css
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```

### Pulse
**Use Case**: Loading indicators, active states
**Duration**: 2s (infinite)
**Easing**: ease-in-out
**Properties**: Opacity 1 → 0.5 → 1, Scale 1 → 1.05 → 1

```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.05);
  }
}

.pulse {
  animation: pulse 2s ease-in-out infinite;
}
```

### Skeleton Shimmer
**Use Case**: Content placeholder
**Duration**: 1.5s (infinite)
**Easing**: linear
**Properties**: Background position

```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s linear infinite;
}
```

### Progress Bar Fill
**Use Case**: Determinate progress
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Width 0% → target%

```css
.progress-bar {
  transition: width 300ms ease-out;
}
```

---

## Success/Error States

### Checkmark Animation
**Use Case**: Success confirmation
**Duration**: 500ms
**Easing**: ease-out
**Properties**: Scale + Rotation, Stroke draw

```css
@keyframes checkmark {
  0% {
    transform: scale(0) rotate(-45deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotate(-45deg);
    opacity: 1;
  }
  100% {
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
}

.checkmark {
  animation: checkmark 500ms ease-out;
}
```

### Error Shake
**Use Case**: Error indication
**Duration**: 400ms
**Easing**: ease-in-out
**Properties**: TranslateX oscillation

```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.error {
  animation: shake 400ms ease-in-out;
}
```

### Confetti
**Use Case**: Celebration (interview complete)
**Duration**: 2s
**Easing**: ease-out
**Properties**: Particle explosion, gravity

```css
@keyframes confetti {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(720deg);
    opacity: 0;
  }
}

.confetti {
  animation: confetti 2s ease-out forwards;
}
```

---

## Component-Specific Animations

### Accordion Expand
**Use Case**: Accordion panels
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Height, Opacity

```css
.accordion-content {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  transition: max-height 300ms ease-out, opacity 300ms ease-out;
}

.accordion-content.expanded {
  max-height: 500px;
  opacity: 1;
}
```

### Modal Open
**Use Case**: Modal dialog appearance
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Scale, Opacity, Backdrop

```css
.modal-overlay {
  opacity: 0;
  transition: opacity 200ms ease-out;
}

.modal-overlay.open {
  opacity: 1;
}

.modal-dialog {
  transform: scale(0.9);
  opacity: 0;
  transition: transform 300ms ease-out, opacity 300ms ease-out;
}

.modal-dialog.open {
  transform: scale(1);
  opacity: 1;
}
```

### Toast Slide In
**Use Case**: Toast notifications
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateX, Opacity

```css
.toast {
  transform: translateX(100%);
  opacity: 0;
  transition: transform 300ms ease-out, opacity 300ms ease-out;
}

.toast.visible {
  transform: translateX(0);
  opacity: 1;
}
```

### Tab Switch
**Use Case**: Tab content transition
**Duration**: 200ms
**Easing**: ease-out
**Properties**: Opacity, TranslateY

```css
.tab-panel {
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}

.tab-panel.active {
  opacity: 1;
  transform: translateY(0);
}
```

### Dropdown Open
**Use Case**: Dropdown menu
**Duration**: 200ms
**Easing**: ease-out
**Properties**: Opacity, Scale, TranslateY

```css
.dropdown-menu {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
  transition: opacity 200ms ease-out, transform 200ms ease-out;
}

.dropdown-menu.open {
  opacity: 1;
  transform: scale(1) translateY(0);
}
```

---

## Interview-Specific Animations

### Question Transition
**Use Case**: Moving between questions
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Slide direction based on navigation

```css
.question-card.next {
  animation: slideRight 300ms ease-out;
}

.question-card.previous {
  animation: slideLeft 300ms ease-out;
}
```

### Score Counter
**Use Case**: Displaying final score
**Duration**: 1.5s
**Easing**: ease-out
**Properties**: Counter increment

```css
@keyframes countUp {
  from { opacity: 0; transform: scale(0.5); }
  to { opacity: 1; transform: scale(1); }
}

.score-display {
  animation: countUp 1.5s ease-out;
}
```

### Progress Bar Update
**Use Case**: Interview progress
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Width percentage

```css
.progress-fill {
  transition: width 300ms ease-out;
}
```

### Voice Waveform
**Use Case**: Voice input active state
**Duration**: 1s (infinite)
**Easing**: ease-in-out
**Properties**: Height oscillation

```css
@keyframes wave {
  0%, 100% { height: 10px; }
  50% { height: 30px; }
}

.waveform-bar {
  animation: wave 1s ease-in-out infinite;
}

/* Staggered animation for multiple bars */
.waveform-bar:nth-child(1) { animation-delay: 0s; }
.waveform-bar:nth-child(2) { animation-delay: 0.1s; }
.waveform-bar:nth-child(3) { animation-delay: 0.2s; }
```

### Feedback Panel Slide
**Use Case**: Real-time feedback panel
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateX (desktop), TranslateY (mobile)

```css
.feedback-panel {
  transform: translateX(100%);
  transition: transform 300ms ease-out;
}

.feedback-panel.visible {
  transform: translateX(0);
}

@media (max-width: 768px) {
  .feedback-panel {
    transform: translateY(100%);
  }
  
  .feedback-panel.visible {
    transform: translateY(0);
  }
}
```

---

## Chart Animations

### Line Chart Draw
**Use Case**: Line chart appearance
**Duration**: 1s
**Easing**: ease-out
**Properties**: Stroke-dashoffset

```css
.line-chart-path {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  animation: drawLine 1s ease-out forwards;
}

@keyframes drawLine {
  to { stroke-dashoffset: 0; }
}
```

### Bar Chart Grow
**Use Case**: Bar chart appearance
**Duration**: 600ms
**Easing**: ease-out
**Properties**: Height, staggered

```css
.bar {
  height: 0;
  transition: height 600ms ease-out;
}

.bar.visible {
  height: var(--target-height);
}

/* Staggered animation */
.bar:nth-child(1) { transition-delay: 0ms; }
.bar:nth-child(2) { transition-delay: 100ms; }
.bar:nth-child(3) { transition-delay: 200ms; }
```

### Radar Chart Draw
**Use Case**: Radar chart appearance
**Duration**: 800ms
**Easing**: ease-out
**Properties**: Stroke-dashoffset, Opacity

```css
.radar-polygon {
  stroke-dasharray: 1000;
  stroke-dashoffset: 1000;
  opacity: 0;
  animation: drawRadar 800ms ease-out forwards;
}

@keyframes drawRadar {
  to {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}
```

---

## Scroll Animations

### Scroll Reveal
**Use Case**: Elements appearing on scroll
**Duration**: 400ms
**Easing**: ease-out
**Properties**: Opacity, TranslateY
**Trigger**: Intersection Observer

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 400ms ease-out, transform 400ms ease-out;
}

.scroll-reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### Parallax
**Use Case**: Background parallax effect
**Duration**: Real-time
**Easing**: linear
**Properties**: TranslateY based on scroll position

```css
.parallax {
  transform: translateY(calc(var(--scroll) * 0.5px));
}
```

---

## Gesture Animations

### Swipe to Delete
**Use Case**: Mobile list items
**Duration**: 300ms
**Easing**: ease-out
**Properties**: TranslateX

```css
.list-item {
  transform: translateX(0);
  transition: transform 300ms ease-out;
}

.list-item.swiping {
  transform: translateX(-80px);
}

.list-item.deleted {
  transform: translateX(-100%);
  opacity: 0;
}
```

### Pull to Refresh
**Use Case**: Content refresh
**Duration**: 300ms
**Easing**: ease-out
**Properties**: Rotate, Scale

```css
.refresh-indicator {
  transform: rotate(0deg) scale(0);
  transition: transform 300ms ease-out;
}

.refresh-indicator.pulling {
  transform: rotate(180deg) scale(1);
}

.refresh-indicator.refreshing {
  animation: spin 1s linear infinite;
}
```

---

## Accessibility Considerations

### Reduced Motion
Respect user's motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Focus Visible
Ensure focus indicators are visible:

```css
:focus-visible {
  outline: 2px solid #6366F1;
  outline-offset: 2px;
}
```

### Animation Controls
Provide controls for users:

- Pause/play buttons for auto-playing animations
- Disable animation options in settings
- Skip animation buttons for long sequences

---

## Performance Best Practices

### GPU Acceleration
Use transform and opacity for smooth animations:

```css
/* Good - GPU accelerated */
.element {
  transform: translateX(100px);
  opacity: 0.5;
}

/* Avoid - Causes layout thrashing */
.element {
  left: 100px;
  width: 200px;
}
```

### Will-Change
Hint for complex animations:

```css
.complex-animation {
  will-change: transform, opacity;
}
```

### Containment
Isolate animated elements:

```css
.animated-container {
  contain: layout style paint;
}
```

### Request Animation Frame
Use for JavaScript animations:

```javascript
function animate() {
  // Animation logic
  requestAnimationFrame(animate);
}
```

---

## Animation Library Recommendations

### CSS Animations
- Use for simple, state-based animations
- Good for hover, focus, and transitions
- Performance: Excellent

### JavaScript Libraries
- **Framer Motion**: React animations
- **GSAP**: Complex timeline animations
- **Anime.js**: Lightweight animation library
- **Lottie**: JSON-based animations

### When to Use Each
- **CSS**: Simple transitions, hover states
- **Framer Motion**: React component animations
- **GSAP**: Complex sequences, scroll animations
- **Anime.js**: Cross-platform, lightweight needs
- **Lottie**: Complex, designed animations
