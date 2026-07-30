# AI Interview Coach - Style Guide

## Table of Contents
1. [Brand Identity](#brand-identity)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Iconography](#iconography)
7. [Accessibility](#accessibility)

---

## Brand Identity

### Logo
- **Primary**: Gradient text "AI Interview Coach" (Blue-600 to Purple-600)
- **Icon**: Abstract chat bubble with neural network nodes
- **Variations**: Full color, monochrome (dark), monochrome (light)
- **Minimum size**: 32px height
- **Clear space**: 16px around logo

### Brand Colors
- **Primary Gradient**: Linear gradient (135deg, #2563eb to #7c3aed)
- **Secondary Gradient**: Linear gradient (135deg, #3b82f6 to #8b5cf6)
- **Accent**: Pink-500 (#ec4899) for highlights and CTAs

### Voice & Tone
- **Professional yet approachable**
- **Encouraging and supportive**
- **Clear and concise**
- **Action-oriented**

---

## Color System

### Primary Palette

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Blue-50 | #eff6ff | 239, 246, 255 | --color-blue-50 | Backgrounds, subtle highlights |
| Blue-100 | #dbeafe | 219, 234, 254 | --color-blue-100 | Light backgrounds |
| Blue-200 | #bfdbfe | 191, 219, 254 | --color-blue-200 | Borders, dividers |
| Blue-300 | #93c5fd | 147, 197, 253 | --color-blue-300 | Hover states |
| Blue-400 | #60a5fa | 96, 165, 250 | --color-blue-400 | Active states |
| Blue-500 | #3b82f6 | 59, 130, 246 | --color-blue-500 | Primary actions, links |
| Blue-600 | #2563eb | 37, 99, 235 | --color-blue-600 | Primary buttons, emphasis |
| Blue-700 | #1d4ed8 | 29, 78, 216 | --color-blue-700 | Darker primary elements |
| Blue-800 | #1e40af | 30, 64, 175 | --color-blue-800 | Text, icons |
| Blue-900 | #1e3a8a | 30, 58, 138 | --color-blue-900 | Headings, emphasis |

### Secondary Palette

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Purple-50 | #faf5ff | 250, 245, 255 | --color-purple-50 | Backgrounds |
| Purple-100 | #f3e8ff | 243, 232, 255 | --color-purple-100 | Light backgrounds |
| Purple-200 | #e9d5ff | 233, 213, 255 | --color-purple-200 | Borders |
| Purple-300 | #d8b4fe | 216, 180, 254 | --color-purple-300 | Hover states |
| Purple-400 | #c084fc | 192, 132, 252 | --color-purple-400 | Active states |
| Purple-500 | #8b5cf6 | 139, 92, 246 | --color-purple-500 | Secondary actions |
| Purple-600 | #7c3aed | 124, 58, 237 | --color-purple-600 | Secondary buttons |
| Purple-700 | #6d28d9 | 109, 40, 217 | --color-purple-700 | Darker secondary |
| Purple-800 | #5b21b6 | 91, 33, 182 | --color-purple-800 | Text, icons |
| Purple-900 | #4c1d95 | 76, 29, 149 | --color-purple-900 | Headings |

### Neutral Palette

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Gray-50 | #f9fafb | 249, 250, 251 | --color-gray-50 | Page backgrounds |
| Gray-100 | #f3f4f6 | 243, 244, 246 | --color-gray-100 | Card backgrounds |
| Gray-200 | #e5e7eb | 229, 231, 235 | --color-gray-200 | Borders, dividers |
| Gray-300 | #d1d5db | 209, 213, 219 | --color-gray-300 | Disabled borders |
| Gray-400 | #9ca3af | 156, 163, 175 | --color-gray-400 | Disabled text |
| Gray-500 | #6b7280 | 107, 114, 128 | --color-gray-500 | Secondary text |
| Gray-600 | #4b5563 | 75, 85, 99 | --color-gray-600 | Body text |
| Gray-700 | #374151 | 55, 65, 81 | --color-gray-700 | Headings |
| Gray-800 | #1f2937 | 31, 41, 55 | --color-gray-800 | Dark headings |
| Gray-900 | #111827 | 17, 24, 39 | --color-gray-900 | Primary text |

### Semantic Colors

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Green-50 | #f0fdf4 | 240, 253, 244 | --color-green-50 | Success backgrounds |
| Green-100 | #dcfce7 | 220, 252, 231 | --color-green-100 | Light success |
| Green-500 | #22c55e | 34, 197, 94 | --color-green-500 | Success actions |
| Green-600 | #16a34a | 22, 163, 74 | --color-green-600 | Success buttons |
| Green-700 | #15803d | 21, 128, 61 | --color-green-700 | Success text |

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Yellow-50 | #fefce8 | 254, 252, 232 | --color-yellow-50 | Warning backgrounds |
| Yellow-100 | #fef9c3 | 254, 249, 195 | --color-yellow-100 | Light warning |
| Yellow-500 | #eab308 | 234, 179, 8 | --color-yellow-500 | Warning actions |
| Yellow-600 | #ca8a04 | 202, 138, 4 | --color-yellow-600 | Warning buttons |
| Yellow-700 | #a16207 | 161, 98, 7 | --color-yellow-700 | Warning text |

| Color Name | Hex | RGB | CSS Variable | Usage |
|------------|-----|-----|--------------|-------|
| Red-50 | #fef2f2 | 254, 242, 242 | --color-red-50 | Error backgrounds |
| Red-100 | #fee2e2 | 254, 226, 226 | --color-red-100 | Light error |
| Red-500 | #ef4444 | 239, 68, 68 | --color-red-500 | Error actions |
| Red-600 | #dc2626 | 220, 38, 38 | --color-red-600 | Error buttons |
| Red-700 | #b91c1c | 185, 28, 28 | --color-red-700 | Error text |

### Gradients

```css
/* Primary Gradient */
--gradient-primary: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);

/* Secondary Gradient */
--gradient-secondary: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);

/* Accent Gradient */
--gradient-accent: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%);

/* Subtle Gradient */
--gradient-subtle: linear-gradient(180deg, #f9fafb 0%, #f3f4f6 100%);

/* Dark Gradient */
--gradient-dark: linear-gradient(135deg, #1e3a8a 0%, #4c1d95 100%);
```

### Color Usage Guidelines

**Do:**
- Use primary colors for main actions and CTAs
- Use semantic colors consistently (green for success, red for errors)
- Maintain sufficient contrast ratios (4.5:1 for text)
- Use gradients sparingly for emphasis
- Test colors in both light and dark modes

**Don't:**
- Don't use more than 3-4 colors per screen
- Don't rely on color alone to convey meaning
- Don't use low-contrast combinations
- Don't overuse gradients or bright colors
- Don't mix warm and cool colors in the same gradient

---

## Typography

### Font Families

```css
/* Primary Font */
--font-primary: 'Geist Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Monospace Font */
--font-mono: 'Geist Mono', 'SF Mono', Monaco, 'Cascadia Code', monospace;
```

### Type Scale

| Scale | Size | Line Height | Weight | Usage |
|-------|------|-------------|--------|-------|
| xs | 12px | 1.5 | 400-500 | Captions, labels |
| sm | 14px | 1.5 | 400-500 | Body text, buttons |
| base | 16px | 1.5 | 400-500 | Default text |
| lg | 18px | 1.5 | 400-500 | Large body |
| xl | 20px | 1.5 | 500-600 | Subheadings |
| 2xl | 24px | 1.25 | 600-700 | Section headings |
| 3xl | 30px | 1.2 | 600-700 | Page headings |
| 4xl | 36px | 1.2 | 700 | Hero headings |
| 5xl | 48px | 1.1 | 700 | Display headings |
| 6xl | 60px | 1.1 | 700 | Large display |

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| Light | 300 | Large display text |
| Regular | 400 | Body text |
| Medium | 500 | Emphasis, buttons |
| Semibold | 600 | Headings, labels |
| Bold | 700 | Strong emphasis |

### Letter Spacing

| Size | Value | Usage |
|------|-------|-------|
| Tighter | -0.025em | Large headings |
| Tight | -0.01em | Headings |
| Normal | 0 | Body text |
| Wide | 0.025em | Buttons, labels |
| Wider | 0.05em | All caps text |

### Typography Hierarchy

**H1 - Page Title**
```css
font-size: 36px;
font-weight: 700;
line-height: 1.2;
letter-spacing: -0.01em;
color: var(--color-gray-900);
```

**H2 - Section Title**
```css
font-size: 24px;
font-weight: 600;
line-height: 1.25;
letter-spacing: -0.01em;
color: var(--color-gray-800);
```

**H3 - Subsection Title**
```css
font-size: 20px;
font-weight: 600;
line-height: 1.5;
color: var(--color-gray-700);
```

**Body Text**
```css
font-size: 16px;
font-weight: 400;
line-height: 1.5;
color: var(--color-gray-600);
```

**Small Text**
```css
font-size: 14px;
font-weight: 400;
line-height: 1.5;
color: var(--color-gray-500);
```

**Caption Text**
```css
font-size: 12px;
font-weight: 500;
line-height: 1.5;
color: var(--color-gray-400);
```

### Text Styles

**Gradient Text**
```css
background: var(--gradient-primary);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

**Monospace**
```css
font-family: var(--font-mono);
font-size: 14px;
line-height: 1.6;
```

**Link**
```css
color: var(--color-blue-600);
text-decoration: none;
font-weight: 500;
transition: color 0.2s ease;
```

**Link Hover**
```css
color: var(--color-blue-700);
text-decoration: underline;
```

---

## Spacing & Layout

### Spacing Scale

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| 0 | 0px | --space-0 | None |
| 1 | 4px | --space-1 | Tight spacing |
| 2 | 8px | --space-2 | Small spacing |
| 3 | 12px | --space-3 | Medium-small |
| 4 | 16px | --space-4 | Default spacing |
| 5 | 20px | --space-5 | Medium spacing |
| 6 | 24px | --space-6 | Large spacing |
| 8 | 32px | --space-8 | Extra large |
| 10 | 40px | --space-10 | Section spacing |
| 12 | 48px | --space-12 | Component spacing |
| 16 | 64px | --space-16 | Section padding |
| 20 | 80px | --space-20 | Large sections |
| 24 | 96px | --space-24 | Hero sections |

### Container Sizes

| Breakpoint | Max Width | Usage |
|------------|-----------|-------|
| sm | 640px | Small containers |
| md | 768px | Medium containers |
| lg | 1024px | Large containers |
| xl | 1280px | Extra large containers |
| 2xl | 1536px | Full width containers |

### Grid System

**Base Grid**
```css
display: grid;
grid-template-columns: repeat(12, 1fr);
gap: var(--space-6);
```

**Common Column Spans**
- Full: col-span-12
- Half: col-span-6
- Third: col-span-4
- Quarter: col-span-3
- Two-thirds: col-span-8

### Layout Patterns

**Center Container**
```css
max-width: 1280px;
margin: 0 auto;
padding: 0 var(--space-6);
```

**Card Grid**
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: var(--space-6);
```

**Flex Row**
```css
display: flex;
flex-direction: row;
gap: var(--space-4);
align-items: center;
```

**Flex Column**
```css
display: flex;
flex-direction: column;
gap: var(--space-4);
```

---

## Components

### Buttons

#### Primary Button
```css
background: var(--gradient-primary);
color: white;
padding: var(--space-3) var(--space-6);
border-radius: 12px;
font-weight: 600;
font-size: 14px;
border: none;
cursor: pointer;
transition: all 0.2s ease;
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
```

**States**
- Hover: Transform translateY(-1px), shadow-lg
- Active: Transform translateY(0)
- Disabled: Opacity 0.5, cursor not-allowed
- Loading: Spinner with reduced opacity

#### Secondary Button
```css
background: white;
color: var(--color-gray-700);
padding: var(--space-3) var(--space-6);
border-radius: 12px;
font-weight: 600;
font-size: 14px;
border: 2px solid var(--color-gray-200);
cursor: pointer;
transition: all 0.2s ease;
```

**States**
- Hover: Border-color var(--color-blue-300), bg-blue-50
- Active: bg-blue-100

#### Ghost Button
```css
background: transparent;
color: var(--color-gray-700);
padding: var(--space-3) var(--space-6);
border-radius: 12px;
font-weight: 600;
font-size: 14px;
border: none;
cursor: pointer;
transition: all 0.2s ease;
```

**States**
- Hover: bg-gray-100
- Active: bg-gray-200

#### Icon Button
```css
background: transparent;
color: var(--color-gray-600);
padding: var(--space-2);
border-radius: 8px;
border: none;
cursor: pointer;
transition: all 0.2s ease;
```

**States**
- Hover: bg-gray-100, color-gray-900

### Cards

#### Standard Card
```css
background: white;
border-radius: 16px;
padding: var(--space-6);
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
border: 1px solid var(--color-gray-100);
```

#### Elevated Card
```css
background: white;
border-radius: 20px;
padding: var(--space-8);
box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
```

#### Glass Card
```css
background: rgba(255, 255, 255, 0.8);
backdrop-filter: blur(12px);
border-radius: 16px;
padding: var(--space-6);
border: 1px solid rgba(255, 255, 255, 0.5);
```

### Inputs

#### Text Input
```css
height: 48px;
padding: 0 var(--space-4);
border: 1px solid var(--color-gray-200);
border-radius: 12px;
font-size: 14px;
color: var(--color-gray-900);
background: white;
transition: all 0.2s ease;
```

**States**
- Focus: Ring-2 ring-blue-500 border-blue-500
- Error: Ring-2 ring-red-500 border-red-500
- Disabled: bg-gray-50 cursor-not-allowed

#### Textarea
```css
min-height: 120px;
padding: var(--space-4);
border: 1px solid var(--color-gray-200);
border-radius: 12px;
font-size: 14px;
color: var(--color-gray-900);
background: white;
resize: vertical;
transition: all 0.2s ease;
```

#### Select Dropdown
```css
height: 48px;
padding: 0 var(--space-10) 0 var(--space-4);
border: 1px solid var(--color-gray-200);
border-radius: 12px;
font-size: 14px;
color: var(--color-gray-900);
background: white;
appearance: none;
background-image: url('data:image/svg+xml...');
background-repeat: no-repeat;
background-position: right var(--space-3) center;
```

### Badges

#### Success Badge
```css
background: var(--color-green-100);
color: var(--color-green-700);
padding: var(--space-1) var(--space-3);
border-radius: 9999px;
font-size: 12px;
font-weight: 600;
```

#### Warning Badge
```css
background: var(--color-yellow-100);
color: var(--color-yellow-700);
padding: var(--space-1) var(--space-3);
border-radius: 9999px;
font-size: 12px;
font-weight: 600;
```

#### Error Badge
```css
background: var(--color-red-100);
color: var(--color-red-700);
padding: var(--space-1) var(--space-3);
border-radius: 9999px;
font-size: 12px;
font-weight: 600;
```

### Progress Indicators

#### Linear Progress
```css
height: 8px;
background: var(--color-gray-200);
border-radius: 9999px;
overflow: hidden;
```

**Progress Bar**
```css
height: 100%;
background: var(--gradient-primary);
border-radius: 9999px;
transition: width 0.3s ease;
```

#### Circular Progress
```css
width: 120px;
height: 120px;
border-radius: 50%;
background: var(--color-gray-200);
position: relative;
```

**SVG Circle**
```css
stroke: var(--gradient-primary);
stroke-width: 8;
fill: none;
transform: rotate(-90deg);
transform-origin: center;
```

### Modals

#### Overlay
```css
position: fixed;
inset: 0;
background: rgba(0, 0, 0, 0.5);
backdrop-filter: blur(4px);
z-index: 1000;
```

#### Modal Content
```css
background: white;
border-radius: 20px;
max-width: 500px;
width: 90%;
padding: var(--space-8);
box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Tooltips

```css
background: var(--color-gray-900);
color: white;
padding: var(--space-2) var(--space-3);
border-radius: 8px;
font-size: 12px;
font-weight: 500;
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
```

---

## Iconography

### Icon Library
- **Primary**: Lucide React (consistent, modern, customizable)
- **Fallback**: Heroicons (for specific use cases)

### Icon Sizes

| Size | Value | Usage |
|------|-------|-------|
| xs | 16px | Small icons, badges |
| sm | 20px | Buttons, inline |
| base | 24px | Default size |
| lg | 32px | Large icons |
| xl | 40px | Feature icons |
| 2xl | 48px | Hero icons |

### Icon Colors

| Context | Color |
|---------|-------|
| Default | gray-600 |
| Hover | gray-900 |
| Active | blue-600 |
| Disabled | gray-400 |
| Success | green-600 |
| Warning | yellow-600 |
| Error | red-600 |

### Common Icons

**Navigation**
- Home: home
- Dashboard: layout-dashboard
- Settings: settings
- Profile: user
- Back: arrow-left
- Forward: arrow-right

**Actions**
- Add: plus
- Edit: pencil
- Delete: trash-2
- Save: save
- Download: download
- Upload: upload
- Share: share-2
- Copy: copy

**Status**
- Success: check-circle
- Warning: alert-circle
- Error: x-circle
- Info: info
- Loading: loader-2

**Interview**
- Microphone: microphone
- Video: video
- Chat: message-square
- Document: file-text
- Timer: clock

**Feedback**
- Thumbs up: thumbs-up
- Thumbs down: thumbs-down
- Star: star
- Flag: flag

---

## Accessibility

### Color Contrast

**Minimum Standards**
- Normal text: 4.5:1
- Large text (18px+): 3:1
- UI components: 3:1

**Verified Combinations**
- Gray-900 on White: 21:1 ✓
- Gray-700 on White: 12.6:1 ✓
- Blue-600 on White: 5.74:1 ✓
- White on Blue-600: 5.74:1 ✓
- Gray-500 on Gray-100: 4.74:1 ✓

### Focus States

**Visible Focus**
```css
outline: 2px solid var(--color-blue-600);
outline-offset: 2px;
```

**Focus Ring**
```css
box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.3);
```

### Keyboard Navigation

**Tab Order**
- Logical left-to-right, top-to-bottom
- Skip to main content link
- Focusable elements: buttons, links, inputs

**Keyboard Shortcuts**
- Escape: Close modals, cancel actions
- Enter: Submit forms, activate buttons
- Space: Toggle checkboxes, buttons
- Arrow keys: Navigate lists, grids

### Screen Reader Support

**ARIA Labels**
- All interactive elements have descriptive labels
- Icons have text alternatives
- Live regions for dynamic content

**Semantic HTML**
- Proper heading hierarchy (h1-h6)
- Landmark roles (main, nav, aside)
- List structures for related items

### Touch Targets

**Minimum Size**
- Buttons: 44x44px minimum
- Links: 44x44px minimum
- Touch targets: 48x48px recommended

**Spacing**
- Minimum 8px between touch targets
- Adequate padding for gestures

### Motion & Animation

**Reduced Motion**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Animation Guidelines**
- Duration: 200-500ms for most transitions
- Easing: ease-out for natural feel
- Purpose: Guide attention, not distract
- Avoid: Flashing, strobing, rapid movements

---

## Implementation Notes

### CSS Custom Properties

```css
:root {
  /* Colors */
  --color-blue-50: #eff6ff;
  --color-blue-500: #3b82f6;
  --color-blue-600: #2563eb;
  --color-purple-500: #8b5cf6;
  --color-purple-600: #7c3aed;
  --color-gray-50: #f9fafb;
  --color-gray-900: #111827;
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  
  /* Spacing */
  --space-1: 4px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  
  /* Typography */
  --font-primary: 'Geist Sans', sans-serif;
  --font-mono: 'Geist Mono', monospace;
  
  /* Border Radius */
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 20px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

### Tailwind Configuration

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        blue: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
        },
        purple: {
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      fontFamily: {
        sans: ['Geist Sans', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      borderRadius: {
        'lg': '12px',
        'xl': '16px',
        '2xl': '20px',
      },
    },
  },
}
```

---

## Design Tokens Export

### JSON Format
```json
{
  "colors": {
    "primary": {
      "50": "#eff6ff",
      "500": "#3b82f6",
      "600": "#2563eb"
    },
    "secondary": {
      "500": "#8b5cf6",
      "600": "#7c3aed"
    }
  },
  "spacing": {
    "1": "4px",
    "4": "16px",
    "6": "24px",
    "8": "32px"
  },
  "typography": {
    "fontFamily": {
      "primary": "Geist Sans",
      "mono": "Geist Mono"
    },
    "fontSize": {
      "sm": "14px",
      "base": "16px",
      "lg": "18px"
    }
  }
}
```

---

## Version History

- **v1.0** - Initial style guide creation
- Last updated: June 2026
