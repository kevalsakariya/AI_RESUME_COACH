# AI Interview Coach - Animations & Interactions

## Table of Contents
1. [Animation Principles](#animation-principles)
2. [Micro-interactions](#micro-interactions)
3. [Page Transitions](#page-transitions)
4. [Component Animations](#component-animations)
5. [Loading States](#loading-states)
6. [Gesture Interactions](#gesture-interactions)
7. [Performance Guidelines](#performance-guidelines)

---

## Animation Principles

### Core Philosophy
Animations should enhance user experience, not distract. Every animation must serve a purpose: guide attention, provide feedback, or create continuity.

### Key Principles

**Purposeful**
- Each animation has a clear function
- No decorative-only animations
- Supports user goals

**Performant**
- 60fps target on all devices
- GPU-accelerated properties (transform, opacity)
- Minimal layout thrashing

**Natural**
- Follows physical laws (easing)
- Respects user preferences (reduced motion)
- Feels responsive, not sluggish

**Consistent**
- Standardized durations and easing
- Predictable behavior across app
- Cohesive motion language

---

## Micro-interactions

### Button Interactions

**Hover State**
```css
.button {
  transition: all 0.2s ease-out;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 12px -4px rgba(0, 0, 0, 0.15);
}
```

**Active/Press State**
```css
.button:active {
  transform: translateY(0);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.1s ease-out;
}
```

**Loading State**
```css
.button.loading {
  position: relative;
  color: transparent;
}

.button.loading::after {
  content: '';
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

**Success State**
```css
.button.success {
  background: var(--color-green-600);
  animation: success-pulse 0.5s ease-out;
}

@keyframes success-pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
```

### Input Interactions

**Focus Animation**
```css
.input {
  transition: all 0.2s ease-out;
  border: 1px solid var(--color-gray-200);
}

.input:focus {
  border-color: var(--color-blue-500);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  transform: translateY(-1px);
}
```

**Label Float Animation**
```css
.input-label {
  transition: all 0.2s ease-out;
  transform: translateY(0);
}

.input:focus + .input-label,
.input:not(:placeholder-shown) + .input-label {
  transform: translateY(-24px) scale(0.85);
  color: var(--color-blue-600);
}
```

**Error Shake Animation**
```css
.input.error {
  animation: shake 0.5s ease-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-4px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}
```

### Card Interactions

**Hover Lift**
```css
.card {
  transition: all 0.3s ease-out;
  transform: translateY(0);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

**Click Ripple**
```css
.card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%);
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.4s ease-out;
}

.card:active::after {
  opacity: 1;
  transform: scale(1.5);
}
```

### Link Interactions

**Underline Animation**
```css
.link {
  position: relative;
  text-decoration: none;
}

.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-blue-600);
  transition: width 0.3s ease-out;
}

.link:hover::after {
  width: 100%;
}
```

---

## Page Transitions

### Fade In
```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.page-enter {
  animation: fadeIn 0.3s ease-out;
}
```

### Slide Up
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

.page-enter {
  animation: slideUp 0.4s ease-out;
}
```

### Slide In (Side)
```css
@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.page-enter {
  animation: slideInRight 0.4s ease-out;
}
```

### Staggered Children
```css
.stagger-enter {
  opacity: 0;
  transform: translateY(20px);
}

.stagger-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: all 0.4s ease-out;
}

/* Apply with delays */
.stagger-enter:nth-child(1) { transition-delay: 0ms; }
.stagger-enter:nth-child(2) { transition-delay: 50ms; }
.stagger-enter:nth-child(3) { transition-delay: 100ms; }
.stagger-enter:nth-child(4) { transition-delay: 150ms; }
```

---

## Component Animations

### Modal

**Backdrop Fade**
```css
.modal-backdrop {
  opacity: 0;
  transition: opacity 0.3s ease-out;
}

.modal-backdrop.active {
  opacity: 1;
}
```

**Modal Scale**
```css
.modal-content {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
  transition: all 0.3s ease-out;
}

.modal-content.active {
  opacity: 1;
  transform: scale(1) translateY(0);
}
```

### Dropdown

**Expand Animation**
```css
.dropdown-menu {
  opacity: 0;
  transform: translateY(-10px) scale(0.95);
  transform-origin: top;
  transition: all 0.2s ease-out;
  pointer-events: none;
}

.dropdown-menu.active {
  opacity: 1;
  transform: translateY(0) scale(1);
  pointer-events: auto;
}
```

### Accordion

**Content Expand**
```css
.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
}

.accordion-content.active {
  max-height: 500px;
}
```

**Icon Rotate**
```css
.accordion-icon {
  transition: transform 0.3s ease-out;
}

.accordion-icon.active {
  transform: rotate(180deg);
}
```

### Tabs

**Indicator Slide**
```css
.tab-indicator {
  transition: all 0.3s ease-out;
}
```

### Progress Bar

**Fill Animation**
```css
.progress-fill {
  width: 0%;
  transition: width 0.5s ease-out;
}

.progress-fill.active {
  width: var(--progress);
}
```

### Circular Progress

**Stroke Animation**
```css
.progress-circle {
  stroke-dasharray: 283;
  stroke-dashoffset: 283;
  transition: stroke-dashoffset 1s ease-out;
}

.progress-circle.active {
  stroke-dashoffset: var(--offset);
}
```

### Tooltip

**Fade & Scale**
```css
.tooltip {
  opacity: 0;
  transform: scale(0.9);
  transition: all 0.2s ease-out;
  pointer-events: none;
}

.tooltip.visible {
  opacity: 1;
  transform: scale(1);
  pointer-events: auto;
}
```

### Toast Notification

**Slide In**
```css
.toast {
  transform: translateX(100%);
  transition: transform 0.3s ease-out;
}

.toast.visible {
  transform: translateX(0);
}

.toast.hiding {
  transform: translateX(100%);
}
```

---

## Loading States

### Skeleton Loading

**Shimmer Effect**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-gray-200) 0%,
    var(--color-gray-100) 50%,
    var(--color-gray-200) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### Spinner

**Standard Spinner**
```css
.spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--color-gray-200);
  border-top-color: var(--color-blue-600);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

**Pulse Spinner**
```css
.spinner-pulse {
  width: 24px;
  height: 24px;
  background: var(--color-blue-600);
  border-radius: 50%;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  50% {
    transform: scale(1);
    opacity: 1;
  }
}
```

### Dots Loading

**Three Dots**
```css
.dots-loading {
  display: flex;
  gap: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  background: var(--color-blue-600);
  border-radius: 50%;
  animation: dots 1.4s ease-in-out infinite;
}

.dot:nth-child(1) { animation-delay: 0s; }
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes dots {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}
```

---

## Gesture Interactions

### Swipe Actions

**Swipe Threshold**
```javascript
const SWIPE_THRESHOLD = 50;
let startX = 0;
let currentX = 0;

element.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

element.addEventListener('touchmove', (e) => {
  currentX = e.touches[0].clientX;
  const diff = currentX - startX;
  
  // Visual feedback
  element.style.transform = `translateX(${diff}px)`;
});

element.addEventListener('touchend', () => {
  const diff = currentX - startX;
  
  if (Math.abs(diff) > SWIPE_THRESHOLD) {
    // Trigger action
    if (diff > 0) {
      handleSwipeRight();
    } else {
      handleSwipeLeft();
    }
  } else {
    // Reset
    element.style.transform = 'translateX(0)';
  }
});
```

### Pull to Refresh

**Indicator Animation**
```css
.pull-refresh-indicator {
  transform: translateY(-100%);
  transition: transform 0.3s ease-out;
}

.pull-refresh-indicator.active {
  transform: translateY(0);
}

.pull-refresh-spinner {
  opacity: 0;
  transition: opacity 0.3s ease-out;
}

.pull-refresh-spinner.active {
  opacity: 1;
  animation: spin 0.8s linear infinite;
}
```

### Long Press

**Visual Feedback**
```css
.long-press-target {
  transition: all 0.2s ease-out;
}

.long-press-target:active {
  transform: scale(0.95);
  opacity: 0.8;
}

.long-press-target.pressing {
  background: var(--color-blue-50);
  border-color: var(--color-blue-300);
}
```

---

## Interview-Specific Animations

### Chat Message Animation

**Message Slide In**
```css
.message {
  opacity: 0;
  transform: translateY(10px);
  animation: messageIn 0.3s ease-out forwards;
}

.message.interviewer {
  animation-delay: 0ms;
}

.message.candidate {
  animation-delay: 100ms;
}

@keyframes messageIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### Typing Indicator

**Bouncing Dots**
```css
.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 12px 16px;
  background: var(--color-gray-100);
  border-radius: 16px;
  width: fit-content;
}

.typing-dot {
  width: 8px;
  height: 8px;
  background: var(--color-gray-400);
  border-radius: 50%;
  animation: typing 1.4s ease-in-out infinite;
}

.typing-dot:nth-child(1) { animation-delay: 0s; }
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-8px);
  }
}
```

### Voice Recording Animation

**Pulse Effect**
```css
.voice-recording {
  position: relative;
}

.voice-recording::before {
  content: '';
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: var(--color-red-500);
  opacity: 0.3;
  animation: voicePulse 1.5s ease-out infinite;
}

@keyframes voicePulse {
  0% {
    transform: scale(1);
    opacity: 0.3;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}
```

### Score Animation

**Count Up**
```javascript
function animateScore(element, targetScore, duration = 1000) {
  const startTime = performance.now();
  const startScore = 0;
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentScore = Math.round(startScore + (targetScore - startScore) * eased);
    
    element.textContent = currentScore;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}
```

### Feedback Panel Animation

**Slide Up with Fade**
```css
.feedback-panel {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.4s ease-out;
}

.feedback-panel.visible {
  opacity: 1;
  transform: translateY(0);
}
```

---

## Performance Guidelines

### Animation Performance

**Use GPU-Accelerated Properties**
```css
/* Good - GPU accelerated */
.element {
  transform: translateX(100px);
  opacity: 0.5;
}

/* Avoid - Causes layout reflow */
.element {
  left: 100px;
  width: 200px;
}
```

**Will-Change Optimization**
```css
.animated-element {
  will-change: transform, opacity;
}

/* Remove when not animating */
.animated-element:not(.animating) {
  will-change: auto;
}
```

### Reduced Motion Support

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Animation Duration Standards

| Interaction Type | Duration | Easing |
|------------------|----------|--------|
| Micro-interactions | 150-200ms | ease-out |
| Component transitions | 200-300ms | ease-out |
| Page transitions | 300-400ms | ease-out |
| Loading states | 500-1000ms | ease-in-out |
| Complex animations | 400-600ms | ease-in-out |

### Easing Functions

**Standard Easing**
```css
/* ease-out - Fast start, slow end (most common) */
transition: all 0.3s ease-out;

/* ease-in-out - Smooth start and end */
transition: all 0.3s ease-in-out;

/* ease-in - Slow start, fast end */
transition: all 0.3s ease-in;
```

**Custom Easing**
```css
/* Cubic-bezier for more control */
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

/* Bounce effect */
transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Animation Best Practices

**Do:**
- Use CSS animations for simple transitions
- Use requestAnimationFrame for complex JS animations
- Test on low-end devices
- Provide fallbacks for unsupported features
- Respect user's reduced motion preference

**Don't:**
- Animate layout properties (width, height, top, left)
- Use JavaScript for simple CSS transitions
- Chain too many animations
- Animate continuously without user interaction
- Ignore performance on mobile devices

---

## Animation Library Recommendations

### CSS Animation Libraries
- **Framer Motion** (React) - Declarative animations
- **AutoAnimate** - Automatic layout animations
- **Animate.css** - Pre-built CSS animations

### JavaScript Animation Libraries
- **GSAP** - Powerful, feature-rich
- **Anime.js** - Lightweight, flexible
- **Lottie** - JSON-based animations

### Icon Animation Libraries
- **Lottie React** - Animated icons
- **React Icons** - Static icon sets
- **Lucide React** - Current choice (static)

---

## Implementation Examples

### React with Framer Motion

```jsx
import { motion } from 'framer-motion';

const Card = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    {children}
  </motion.div>
);
```

### Staggered List Animation

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item, i) => (
    <motion.div key={i} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## Testing Animations

### Performance Testing
- Use Chrome DevTools Performance tab
- Monitor frame rate (target 60fps)
- Check for layout thrashing
- Test on low-end devices

### Accessibility Testing
- Test with screen readers
- Verify reduced motion support
- Check keyboard navigation
- Ensure animations don't cause seizures

### Cross-Browser Testing
- Test in Chrome, Firefox, Safari, Edge
- Verify mobile browsers
- Check older browser support
- Test on different devices

---

## Animation Checklist

Before implementing any animation:

- [ ] Does it serve a clear purpose?
- [ ] Is the duration appropriate?
- [ ] Is the easing natural?
- [ ] Does it respect reduced motion?
- [ ] Is it performant (60fps)?
- [ ] Does it work on mobile?
- [ ] Is it accessible?
- [ ] Is it consistent with other animations?

---

## Version History

- **v1.0** - Initial animation and interaction patterns
- Last updated: June 2026
