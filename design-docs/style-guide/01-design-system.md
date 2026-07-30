# AI Interview Coach - Design System & Style Guide

## Overview
This comprehensive style guide defines the visual language, components, and patterns used across the AI Interview Coach application. It ensures consistency, accessibility, and a cohesive user experience.

---

## Color Palette

### Primary Colors
The primary colors establish brand identity and guide user attention.

| Color Name | Hex | RGB | Usage |
|-----------|-----|-----|-------|
| Primary | #6366F1 | 99, 102, 241 | Primary actions, links, highlights |
| Primary Dark | #4F46E5 | 79, 70, 229 | Hover states, active elements |
| Primary Light | #818CF8 | 129, 140, 248 | Disabled states, subtle accents |
| Secondary | #8B5CF6 | 139, 92, 246 | Secondary actions, gradients |

### Semantic Colors
Semantic colors communicate meaning and status.

| Color Name | Hex | RGB | Usage |
|-----------|-----|-----|-------|
| Success | #10B981 | 16, 185, 129 | Success states, completed items |
| Success Light | #34D399 | 52, 211, 153 | Success hover states |
| Warning | #F59E0B | 245, 158, 11 | Warnings, attention needed |
| Warning Light | #FBBF24 | 251, 191, 36 | Warning hover states |
| Error | #EF4444 | 239, 68, 68 | Errors, destructive actions |
| Error Light | #F87171 | 248, 113, 113 | Error hover states |
| Info | #3B82F6 | 59, 130, 246 | Information, neutral states |

### Neutral Colors
Neutral colors provide structure and hierarchy.

| Color Name | Hex | RGB | Usage |
|-----------|-----|-----|-------|
| White | #FFFFFF | 255, 255, 255 | Backgrounds, cards |
| Gray 50 | #F9FAFB | 249, 250, 251 | Subtle backgrounds |
| Gray 100 | #F3F4F6 | 243, 244, 246 | Light backgrounds, borders |
| Gray 200 | #E5E7EB | 229, 231, 235 | Borders, dividers |
| Gray 300 | #D1D5DB | 209, 213, 219 | Disabled borders |
| Gray 400 | #9CA3AF | 156, 163, 175 | Disabled text, icons |
| Gray 500 | #6B7280 | 107, 114, 128 | Secondary text |
| Gray 600 | #4B5563 | 75, 85, 99 | Body text |
| Gray 700 | #374151 | 55, 65, 81 | Headings, primary text |
| Gray 800 | #1F2937 | 31, 41, 55 | Dark backgrounds |
| Gray 900 | #111827 | 17, 24, 39 | Very dark backgrounds |

### Gradients
Gradients add depth and visual interest.

| Gradient Name | CSS | Usage |
|---------------|-----|-------|
| Primary Gradient | `linear-gradient(135deg, #6366F1, #8B5CF6)` | Hero sections, primary buttons |
| Success Gradient | `linear-gradient(135deg, #10B981, #059669)` | Success states |
| Warm Gradient | `linear-gradient(135deg, #F59E0B, #D97706)` | Warning states |
| Cool Gradient | `linear-gradient(135deg, #3B82F6, #6366F1)` | Info states |
| Subtle Gradient | `linear-gradient(180deg, #FFFFFF, #F9FAFB)` | Card backgrounds |

### Color Usage Guidelines
- **Primary**: Use for CTAs, links, and interactive elements
- **Success**: Use for completed states, positive feedback
- **Warning**: Use for attention-required states
- **Error**: Use for errors, destructive actions
- **Neutral**: Use for text, borders, backgrounds
- **Gradients**: Use sparingly for emphasis and depth

---

## Typography

### Font Families
```css
/* Primary Font */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Monospace Font */
font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
```

### Type Scale

| Scale | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| Display 1 | 48px | 800 | 1.1 | -0.5px | Hero headlines |
| Display 2 | 36px | 700 | 1.2 | -0.5px | Section headings |
| Display 3 | 30px | 700 | 1.3 | -0.5px | Page titles |
| Heading 1 | 24px | 600 | 1.3 | 0 | Card titles |
| Heading 2 | 20px | 600 | 1.4 | 0 | Subsection titles |
| Heading 3 | 18px | 600 | 1.5 | 0 | Component headings |
| Heading 4 | 16px | 600 | 1.5 | 0 | Small headings |
| Body Large | 16px | 400 | 1.6 | 0 | Body text, important |
| Body | 14px | 400 | 1.6 | 0 | Standard body text |
| Body Small | 12px | 400 | 1.5 | 0 | Secondary text |
| Caption | 11px | 400 | 1.4 | 0.5px | Labels, metadata |

### Typography Hierarchy

#### Headings
- **H1**: Page titles, major sections
- **H2**: Section headings, card titles
- **H3**: Subsection headings, component titles
- **H4**: Small headings, labels

#### Body Text
- **Body Large**: Important content, descriptions
- **Body**: Standard content, paragraphs
- **Body Small**: Secondary information, hints
- **Caption**: Metadata, timestamps, labels

#### Special Text
- **Monospace**: Code, technical terms, data
- **Uppercase**: Badges, labels, navigation items
- **Italic**: Quotes, emphasis, citations

### Typography Guidelines
- Use **Display** scales for hero sections and major headlines
- Use **Heading** scales for section and component titles
- Use **Body** scales for content and descriptions
- Use **Caption** scale for metadata and labels
- Maintain consistent line heights for readability
- Use letter spacing sparingly for emphasis
- Avoid mixing more than 3 font sizes in one component

---

## Spacing System

### Spacing Scale (4px base unit)

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| space-0 | 0px | `--space-0` | No spacing |
| space-1 | 4px | `--space-1` | Micro spacing |
| space-2 | 8px | `--space-2` | Tight spacing |
| space-3 | 12px | `--space-3` | Compact spacing |
| space-4 | 16px | `--space-4` | Default spacing |
| space-5 | 20px | `--space-5` | Medium spacing |
| space-6 | 24px | `--space-6` | Comfortable spacing |
| space-8 | 32px | `--space-8` | Spacious spacing |
| space-10 | 40px | `--space-10` | Large spacing |
| space-12 | 48px | `--space-12` | Extra large spacing |
| space-16 | 64px | `--space-16` | Section spacing |
| space-20 | 80px | `--space-20` | Major section spacing |
| space-24 | 96px | `--space-24` | Page-level spacing |

### Spacing Usage

#### Component Padding
- **Small components**: 8-12px (space-2 to space-3)
- **Medium components**: 16-20px (space-4 to space-5)
- **Large components**: 24-32px (space-6 to space-8)

#### Section Spacing
- **Between sections**: 32-48px (space-8 to space-12)
- **Between components**: 16-24px (space-4 to space-6)

#### Page Margins
- **Desktop**: 24-32px (space-6 to space-8)
- **Tablet**: 16-24px (space-4 to space-6)
- **Mobile**: 12-16px (space-3 to space-4)

#### Grid Gaps
- **Tight grids**: 8-12px (space-2 to space-3)
- **Standard grids**: 16-24px (space-4 to space-6)
- **Loose grids**: 24-32px (space-6 to space-8)

---

## Border Radius

### Radius Scale

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| radius-none | 0px | `--radius-none` | Sharp edges |
| radius-sm | 4px | `--radius-sm` | Small elements |
| radius-md | 8px | `--radius-md` | Standard elements |
| radius-lg | 12px | `--radius-lg` | Cards, buttons |
| radius-xl | 16px | `--radius-xl` | Large cards |
| radius-2xl | 24px | `--radius-2xl` | Hero elements |
| radius-full | 9999px | `--radius-full` | Circles, pills |

### Radius Usage Guidelines
- **radius-sm**: Badges, tags, small inputs
- **radius-md**: Standard buttons, inputs, cards
- **radius-lg**: Large cards, modals
- **radius-xl**: Hero cards, major containers
- **radius-full**: Avatars, circular buttons, pills

---

## Shadows

### Shadow Scale

| Token | Value | CSS Variable | Usage |
|-------|-------|--------------|-------|
| shadow-none | none | `--shadow-none` | No shadow |
| shadow-sm | `0 1px 2px rgba(0, 0, 0, 0.05)` | `--shadow-sm` | Subtle elevation |
| shadow-md | `0 4px 6px rgba(0, 0, 0, 0.07)` | `--shadow-md` | Standard elevation |
| shadow-lg | `0 10px 15px rgba(0, 0, 0, 0.1)` | `--shadow-lg` | High elevation |
| shadow-xl | `0 20px 25px rgba(0, 0, 0, 0.15)` | `--shadow-xl` | Very high elevation |
| shadow-2xl | `0 25px 50px rgba(0, 0, 0, 0.25)` | `--shadow-2xl` | Maximum elevation |

### Shadow Usage Guidelines
- **shadow-sm**: Subtle hover states, small elements
- **shadow-md**: Cards, buttons, standard elevation
- **shadow-lg**: Modals, dropdowns, high elevation
- **shadow-xl**: Hero elements, very high elevation
- **shadow-2xl**: Special effects, maximum elevation

---

## Iconography

### Icon System
- **Library**: Lucide Icons (recommended)
- **Size**: 16px, 20px, 24px, 32px, 48px
- **Stroke**: 2px (default), 1.5px (detailed)
- **Color**: Inherit from text color

### Icon Sizes

| Size | Value | Usage |
|------|-------|-------|
| xs | 16px | Small buttons, inline icons |
| sm | 20px | Standard buttons, list items |
| md | 24px | Navigation, card icons |
| lg | 32px | Large buttons, hero icons |
| xl | 48px | Hero sections, feature icons |

### Icon Guidelines
- Use consistent stroke width (2px)
- Maintain consistent color with text
- Use appropriate size for context
- Ensure adequate padding around icons
- Provide text labels for icon-only buttons

---

## Layout System

### Container Widths

| Breakpoint | Max Width | Usage |
|------------|-----------|-------|
| Mobile | 100% | Full width |
| Tablet | 768px | Tablet content |
| Desktop | 1024px | Desktop content |
| Large Desktop | 1280px | Large desktop content |
| Ultra Wide | 1440px | Ultra wide content |

### Grid System

#### 12-Column Grid
- **Columns**: 12 equal columns
- **Gutter**: 16px (desktop), 12px (tablet), 8px (mobile)
- **Usage**: Standard layouts, card grids

#### Flexbox
- **Direction**: Row (default), Column
- **Wrap**: Wrap (default), No-wrap
- **Justify**: Flex-start, Center, Flex-end, Space-between
- **Align**: Stretch (default), Center, Flex-start

### Layout Patterns

#### Split Layout
- **Ratio**: 40/60, 50/50, 60/40
- **Gap**: 24px (desktop), 16px (tablet), 12px (mobile)
- **Usage**: Setup screens, comparison views

#### Card Grid
- **Columns**: 2, 3, 4 (responsive)
- **Gap**: 24px (desktop), 16px (tablet), 12px (mobile)
- **Usage**: Category grids, metric cards

#### Stacked Layout
- **Spacing**: 32px between sections
- **Usage**: Forms, questionnaires

---

## Component States

### Button States

| State | Background | Border | Text | Shadow |
|-------|------------|--------|------|--------|
| Default | Primary gradient | None | White | Subtle |
| Hover | Lighter gradient | None | White | Increased |
| Active | Darker gradient | None | White | Reduced |
| Disabled | Gray gradient | None | White | None |
| Loading | Primary gradient | None | White | Spinner |

### Input States

| State | Background | Border | Text | Shadow |
|-------|------------|--------|------|--------|
| Default | White | Gray 200 | Gray 700 | None |
| Focus | White | Primary | Gray 700 | Focus ring |
| Error | White | Error | Gray 700 | None |
| Disabled | Gray 50 | Gray 300 | Gray 400 | None |

### Card States

| State | Background | Border | Shadow | Transform |
|-------|------------|--------|--------|-----------|
| Default | White | Gray 200 | Subtle | None |
| Hover | White | Primary | Medium | Lift |
| Active | White | Primary | Subtle | Scale down |
| Disabled | Gray 50 | Gray 200 | None | None |

---

## Accessibility

### Color Contrast
- **WCAG AA**: 4.5:1 for normal text, 3:1 for large text
- **WCAG AAA**: 7:1 for normal text, 4.5:1 for large text
- **Primary on White**: 4.5:1 (AA compliant)
- **Gray on White**: 7:1+ (AAA compliant)

### Focus States
- **Outline**: 2px solid primary color
- **Offset**: 2px from element
- **Radius**: Match element radius
- **Visibility**: Always visible on keyboard navigation

### Screen Reader Support
- **ARIA Labels**: All interactive elements
- **Live Regions**: Dynamic content updates
- **Roles**: Semantic HTML elements
- **Descriptions**: Complex components

### Reduced Motion
- **Preference**: Respect `prefers-reduced-motion`
- **Fallback**: Disable animations when preferred
- **Duration**: Keep under 300ms when enabled

### Keyboard Navigation
- **Tab Order**: Logical flow
- **Shortcuts**: Common patterns (Enter, Escape)
- **Focus Management**: Modal dialogs
- **Skip Links**: Jump to main content

---

## Responsive Design

### Breakpoints

| Breakpoint | Min Width | Max Width | Device |
|------------|-----------|-----------|--------|
| Mobile | 320px | 767px | Phones |
| Tablet | 768px | 1023px | Tablets |
| Desktop | 1024px | 1919px | Laptops, Desktops |
| Large Desktop | 1920px | ∞ | Large screens |

### Responsive Patterns

#### Typography Scale
- **Desktop**: Full scale
- **Tablet**: -1 step (Display 2 → Display 3)
- **Mobile**: -2 steps (Display 2 → Heading 1)

#### Spacing Scale
- **Desktop**: Full scale
- **Tablet**: -1 step (space-8 → space-6)
- **Mobile**: -2 steps (space-8 → space-4)

#### Component Adaptation
- **Grid**: 4 columns → 3 columns → 2 columns → 1 column
- **Navigation**: Sidebar → Bottom bar → Hamburger
- **Modals**: Centered → Bottom sheet
- **Tables**: Full → Horizontal scroll → Card view

---

## Animation Principles

### Animation Duration
- **Micro**: 100-150ms (button clicks, hover)
- **Short**: 200-300ms (transitions, state changes)
- **Medium**: 300-500ms (page transitions, modals)
- **Long**: 500-1000ms (complex animations)

### Easing Functions
- **Ease-out**: Fast start, slow end (natural feel)
- **Ease-in-out**: Smooth start and end (balanced)
- **Ease-in**: Slow start, fast end (rare use)
- **Linear**: Constant speed (loading spinners)

### Animation Types
- **Fade**: Opacity changes (subtle)
- **Slide**: Position changes (directional)
- **Scale**: Size changes (emphasis)
- **Rotate**: Rotation (icons, loaders)
- **Spring**: Bouncy effects (playful)

### Performance
- **GPU Accelerated**: Transform, opacity
- **Avoid**: Layout thrashing, paint
- **Will-change**: Hint for complex animations
- **Reduce Motion**: Respect user preferences
