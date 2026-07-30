# High-Fidelity Component Library

## Component Overview
This document provides detailed specifications for all UI components used across the AI Interview Coach application. Each component includes visual specifications, interaction states, accessibility requirements, and implementation notes.

---

## Navigation Components

### Primary Header
**Purpose**: Main navigation and branding
**Dimensions**: Height 64px (desktop), 56px (tablet), 48px (mobile)

**Visual Specifications**:
- Background: Glassmorphism effect (backdrop-filter: blur(12px))
- Background color: rgba(255, 255, 255, 0.8) with subtle gradient
- Border: Bottom border 1px solid rgba(0, 0, 0, 0.06)
- Shadow: Subtle drop shadow (0 2px 8px rgba(0, 0, 0, 0.04))

**Layout**:
- Logo: Left-aligned, 32px height
- Navigation: Center-aligned (desktop only)
- User actions: Right-aligned

**States**:
- Default: Full opacity
- Scrolled: Increased shadow, reduced opacity
- Mobile: Hamburger menu trigger

**Typography**:
- Logo: 20px, font-weight 700, letter-spacing -0.5px

---

### Secondary Navigation (Sidebar)
**Purpose**: Dashboard and settings navigation
**Dimensions**: Width 280px (expanded), 64px (collapsed)

**Visual Specifications**:
- Background: White with subtle gray tint (#FAFAFA)
- Border: Right border 1px solid rgba(0, 0, 0, 0.06)
- Active item: Left accent border 3px, background tint

**Navigation Items**:
- Height: 48px per item
- Padding: 12px 16px
- Icon: 20px, left-aligned
- Text: 14px, font-weight 500
- Badge: Optional, right-aligned

**States**:
- Default: Gray text (#6B7280), gray icon
- Hover: Background #F3F4F6, text #111827
- Active: Primary color text, accent border
- Focus: Blue outline 2px

---

### Progress Indicator
**Purpose**: Show user progress through multi-step flows
**Dimensions**: Height 4px (horizontal), 48px (vertical)

**Horizontal Version**:
- Background: Light gray (#E5E7EB)
- Progress: Gradient fill (primary to secondary color)
- Animation: Smooth transition (300ms ease-out)
- Labels: Step numbers below with connecting lines

**Vertical Version**:
- Circle indicators: 32px diameter
- Connecting line: 2px width
- Active step: Filled circle with pulse animation
- Completed steps: Checkmark icon

---

## Form Components

### Primary Button
**Purpose**: Main call-to-action actions
**Dimensions**: Height 44px (desktop), 40px (tablet), 36px (mobile)
**Padding**: 16px 24px (desktop), 12px 20px (tablet/mobile)

**Visual Specifications**:
- Background: Primary gradient (135deg, #6366F1 to #8B5CF6)
- Border: None
- Border-radius: 8px
- Shadow: Subtle lift (0 4px 12px rgba(99, 102, 241, 0.3))

**Typography**:
- Font-size: 15px (desktop), 14px (tablet/mobile)
- Font-weight: 600
- Color: White
- Letter-spacing: 0.5px

**States**:
- Default: Full gradient, shadow
- Hover: Brighter gradient, increased shadow (0 6px 16px)
- Active: Scale 0.98, reduced shadow
- Disabled: Gray gradient (#9CA3AF), no shadow, cursor not-allowed
- Loading: Spinner icon, text hidden

---

### Secondary Button
**Purpose**: Secondary actions and alternatives
**Dimensions**: Same as Primary Button

**Visual Specifications**:
- Background: White
- Border: 2px solid primary color (#6366F1)
- Border-radius: 8px
- Shadow: None

**Typography**:
- Same as Primary Button
- Color: Primary color (#6366F1)

**States**:
- Default: White background, primary border
- Hover: Light primary tint (#EEF2FF)
- Active: Scale 0.98
- Disabled: Gray border (#D1D5DB), gray text

---

### Text Input
**Purpose**: Single-line text input
**Dimensions**: Height 44px (desktop), 40px (tablet), 36px (mobile)

**Visual Specifications**:
- Background: White
- Border: 2px solid #E5E7EB
- Border-radius: 8px
- Padding: 12px 16px
- Transition: Border-color 200ms ease

**Typography**:
- Font-size: 15px (desktop), 14px (tablet/mobile)
- Color: #111827
- Placeholder: #9CA3AF

**States**:
- Default: Gray border
- Focus: Primary color border (#6366F1), shadow (0 0 0 3px rgba(99, 102, 241, 0.1))
- Error: Red border (#EF4444), error message below
- Disabled: Gray background (#F9FAFB), gray border

**Variants**:
- With icon: Icon left-aligned, 20px, padding adjusted
- With suffix: Suffix right-aligned (e.g., "years", "months")

---

### Text Area
**Purpose**: Multi-line text input
**Dimensions**: Min-height 120px, auto-expand

**Visual Specifications**:
- Same as Text Input
- Resize: Vertical only
- Line-height: 1.6

**Features**:
- Character counter: Bottom-right, gray text
- Auto-expand: Grows as user types (max-height 400px)
- Rich text toolbar: Optional, above input

---

### Select Dropdown
**Purpose**: Single-select from options
**Dimensions**: Same as Text Input

**Visual Specifications**:
- Same as Text Input
- Chevron icon: Right-aligned, 16px
- Dropdown: Absolute position, z-index 100

**Dropdown Panel**:
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 8px
- Shadow: (0 8px 24px rgba(0, 0, 0, 0.12))
- Max-height: 300px, overflow-y auto

**Option Items**:
- Height: 40px
- Padding: 10px 16px
- Hover: Background #F3F4F6
- Selected: Checkmark icon, primary color text

---

### Checkbox
**Purpose**: Multi-select options
**Dimensions**: 20x20px box

**Visual Specifications**:
- Border: 2px solid #D1D5DB
- Border-radius: 4px
- Background: White

**States**:
- Default: Gray border
- Hover: Primary color border
- Checked: Primary color background, white checkmark
- Focus: Blue outline 2px
- Disabled: Gray background, gray border

**Label**:
- Spacing: 8px from checkbox
- Font-size: 14px
- Color: #374151

---

### Radio Button
**Purpose**: Single-select from options
**Dimensions**: 20x20px circle

**Visual Specifications**:
- Border: 2px solid #D1D5DB
- Border-radius: 50%
- Background: White

**States**:
- Default: Gray border
- Hover: Primary color border
- Selected: Primary color border, inner dot 8px
- Focus: Blue outline 2px
- Disabled: Gray background, gray border

---

### Toggle Switch
**Purpose**: Binary on/off options
**Dimensions**: 44x24px

**Visual Specifications**:
- Background: #E5E7EB (off), #6366F1 (on)
- Border-radius: 12px
- Thumb: 20x20px circle, white, shadow

**States**:
- Off: Gray background, thumb left
- On: Primary background, thumb right
- Disabled: Reduced opacity

**Animation**:
- Thumb slides: 200ms ease
- Background fades: 200ms ease

---

## Card Components

### Base Card
**Purpose**: Container for content grouping
**Dimensions**: Variable, min-height 100px

**Visual Specifications**:
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 12px
- Shadow: (0 1px 3px rgba(0, 0, 0, 0.08))
- Padding: 24px

**States**:
- Default: Subtle shadow
- Hover: Increased shadow (0 4px 12px rgba(0, 0, 0, 0.12))
- Active: Scale 0.99
- Disabled: Reduced opacity

---

### Interactive Card
**Purpose**: Clickable content containers
**Dimensions**: Variable

**Visual Specifications**:
- Same as Base Card
- Cursor: Pointer
- Transition: All 200ms ease

**States**:
- Default: Subtle shadow, border
- Hover: Lift effect (translateY -2px), increased shadow
- Active: Scale 0.98
- Selected: Primary color border, background tint

---

### Metric Card
**Purpose**: Display key metrics and statistics
**Dimensions**: Variable, typically 200x120px

**Visual Specifications**:
- Background: White with gradient tint
- Border: None
- Border-radius: 16px
- Shadow: (0 2px 8px rgba(0, 0, 0, 0.06))

**Content Layout**:
- Icon: Top-left, 32x32px, colored background
- Value: Large number, 28px, font-weight 700
- Label: Small text, 12px, uppercase, gray
- Trend: Bottom-right, arrow icon + percentage

**Color Variants**:
- Blue: #6366F1
- Green: #10B981
- Orange: #F59E0B
- Red: #EF4444
- Purple: #8B5CF6

---

### Question Card
**Purpose**: Display interview questions
**Dimensions**: Full width, min-height 200px

**Visual Specifications**:
- Background: White
- Border: 2px solid #E5E7EB
- Border-radius: 16px
- Shadow: (0 4px 16px rgba(0, 0, 0, 0.08))

**Content Layout**:
- Header: Question number, category badge, difficulty indicator
- Body: Question text, 18px, line-height 1.6
- Footer: Time suggestion, action buttons

**States**:
- Current: Primary color border, subtle background tint
- Answered: Green border, checkmark indicator
- Skipped: Orange border, warning icon
- Unanswered: Gray border

---

## Feedback Components

### Toast Notification
**Purpose**: Temporary feedback messages
**Dimensions**: Auto width, max 400px, height 48px

**Visual Specifications**:
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 8px
- Shadow: (0 8px 24px rgba(0, 0, 0, 0.16))
- Position: Fixed, top-right or bottom-center

**Content Layout**:
- Icon: Left, 20px, color-coded
- Message: Center, 14px
- Action: Right, button (optional)
- Close: Right, X icon

**Variants**:
- Success: Green icon (#10B981)
- Error: Red icon (#EF4444)
- Warning: Orange icon (#F59E0B)
- Info: Blue icon (#6366F1)

**Animation**:
- Enter: Slide in from right (300ms ease)
- Exit: Slide out to right (300ms ease)
- Auto-dismiss: 5 seconds

---

### Modal Dialog
**Purpose**: Focused user interactions
**Dimensions**: Max width 600px, auto height

**Visual Specifications**:
- Background: White
- Border-radius: 16px
- Shadow: (0 16px 48px rgba(0, 0, 0, 0.24))
- Overlay: Black with 60% opacity

**Content Layout**:
- Header: Title + close button
- Body: Scrollable content
- Footer: Action buttons (right-aligned)

**Animation**:
- Overlay: Fade in (200ms)
- Modal: Scale up from 0.9 to 1 (300ms ease)

---

### Tooltip
**Purpose**: Contextual information
**Dimensions**: Auto width, max 250px

**Visual Specifications**:
- Background: #1F2937 (dark gray)
- Border-radius: 6px
- Padding: 8px 12px
- Shadow: (0 4px 12px rgba(0, 0, 0, 0.16))

**Typography**:
- Font-size: 13px
- Color: White
- Line-height: 1.4

**Positioning**:
- Arrow: 8px, pointing to trigger
- Offset: 8px from trigger
- Z-index: 1000

---

## Progress Components

### Linear Progress Bar
**Purpose**: Show completion percentage
**Dimensions**: Height 8px, full width

**Visual Specifications**:
- Background: #E5E7EB
- Border-radius: 4px
- Progress: Gradient fill (primary to secondary)
- Animation: Smooth transition (300ms ease)

**Variants**:
- Determinate: Shows specific percentage
- Indeterminate: Animated striped pattern
- Buffer: Shows buffer range (lighter color)

---

### Circular Progress
**Purpose**: Show score or completion
**Dimensions**: 120x120px (default), scalable

**Visual Specifications**:
- Background circle: Light gray (#E5E7EB)
- Progress circle: Gradient stroke
- Center text: Large number, percentage

**Animation**:
- Initial load: Stroke draws from 0 to target (1s ease)
- Updates: Smooth transition (300ms)

---

### Step Progress
**Purpose**: Multi-step process indicator
**Dimensions**: Horizontal or vertical

**Horizontal Version**:
- Step circles: 40px diameter
- Connecting lines: 2px height
- Labels: Below circles
- Active step: Filled circle with pulse
- Completed: Checkmark icon

**Vertical Version**:
- Step circles: 32px diameter
- Connecting lines: 2px width
- Labels: Right of circles
- Active: Filled circle with accent border

---

## Data Display Components

### Table
**Purpose**: Structured data display
**Dimensions**: Full width, auto height

**Visual Specifications**:
- Background: White
- Border: 1px solid #E5E7EB
- Border-radius: 8px
- Header: Light gray background (#F9FAFB)

**Typography**:
- Header: 12px, uppercase, font-weight 600, gray
- Body: 14px, regular

**States**:
- Row hover: Light gray background (#F9FAFB)
- Row selected: Primary tint background
- Sortable: Clickable headers with sort icons

---

### Badge
**Purpose**: Status indicators and labels
**Dimensions**: Auto width, height 24px

**Visual Specifications**:
- Border-radius: 12px
- Padding: 4px 12px
- Font-size: 12px
- Font-weight: 600

**Variants**:
- Default: Gray background, gray text
- Primary: Primary background, white text
- Success: Green background, white text
- Warning: Orange background, white text
- Error: Red background, white text

---

### Avatar
**Purpose**: User profile images
**Dimensions**: 32x32px (small), 40x40px (medium), 48x48px (large)

**Visual Specifications**:
- Border-radius: 50%
- Border: 2px solid white
- Shadow: Subtle (0 2px 4px rgba(0, 0, 0, 0.1))

**Fallback**:
- Initials: Centered, white text
- Background: Random color from palette

**Group Avatar**:
- Overlapping circles
- Max 4 visible
- "+N" indicator for additional

---

## Interactive Components

### Accordion
**Purpose**: Expandable content sections
**Dimensions**: Full width, auto height

**Visual Specifications**:
- Header: Clickable, height 48px
- Content: Expandable, smooth transition
- Border: 1px solid #E5E7EB
- Border-radius: 8px

**States**:
- Collapsed: Chevron pointing right
- Expanded: Chevron pointing down, content visible
- Animation: Height transition (300ms ease)

---

### Tabs
**Purpose**: Content switching
**Dimensions**: Full width, height 48px

**Visual Specifications**:
- Background: White
- Border-bottom: 2px solid #E5E7EB
- Tab: Height 48px, padding 0 24px

**States**:
- Default: Gray text, no border
- Hover: Primary color text
- Active: Primary color text, bottom border 2px
- Focus: Blue outline

---

### Slider
**Purpose**: Range selection
**Dimensions**: Height 8px track, 20x20px thumb

**Visual Specifications**:
- Track: Light gray (#E5E7EB)
- Fill: Primary color gradient
- Thumb: White circle, shadow
- Border-radius: 4px

**States**:
- Default: Subtle shadow
- Hover: Thumb grows to 24px
- Active: Thumb scale 1.2
- Focus: Blue outline

---

### File Upload Zone
**Purpose**: Drag-and-drop file upload
**Dimensions**: Min-height 200px, full width

**Visual Specifications**:
- Background: Light gray (#F9FAFB)
- Border: 2px dashed #D1D5DB
- Border-radius: 12px
- Dashed pattern: Animated when dragging

**States**:
- Default: Gray border, centered content
- Drag over: Primary color border, background tint
- Error: Red border, error message
- Success: Green border, file preview

**Content**:
- Icon: 48x48px, centered
- Text: "Drop files here or click to browse"
- Subtext: File types and size limit

---

## Chart Components

### Line Chart
**Purpose**: Trends over time
**Dimensions**: Variable, min 300x200px

**Visual Specifications**:
- Background: White
- Grid: Light gray lines
- Line: 2px width, smooth curve
- Points: 4px circles on data points
- Area: Optional gradient fill below line

**Interactions**:
- Hover: Tooltip with data point info
- Click: Select data point
- Zoom: Pinch to zoom (touch)

---

### Bar Chart
**Purpose**: Category comparisons
**Dimensions**: Variable, min 300x200px

**Visual Specifications**:
- Background: White
- Bars: Rounded corners, gradient fill
- Labels: Below bars
- Values: Above bars (optional)

**Interactions**:
- Hover: Bar highlight, tooltip
- Click: Select bar
- Sort: Click header to sort

---

### Radar Chart
**Purpose**: Multi-dimensional comparison
**Dimensions**: 400x400px (square)

**Visual Specifications**:
- Background: White
- Grid: Concentric polygons
- Axes: Lines from center
- Data: Filled polygon with stroke
- Labels: At axis ends

**Interactions**:
- Hover: Point highlight, tooltip
- Toggle: Show/hide datasets

---

## Accessibility Notes

All components must include:
- Keyboard navigation support
- ARIA labels and roles
- Focus indicators (2px minimum)
- Screen reader announcements
- Color contrast WCAG AA compliant
- Reduced motion support
- High contrast mode support
