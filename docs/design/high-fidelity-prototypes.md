# AI Interview Coach - High-Fidelity Prototypes

## Design Philosophy
The AI Interview Coach UI emphasizes clarity, professionalism, and engagement. The design uses a modern aesthetic with subtle gradients, refined typography, and purposeful animations to create an immersive interview preparation experience.

---

## Screen 1: Landing Page - High Fidelity

### Visual Specifications

**Header**
- Background: Glass morphism effect (backdrop-blur-md, bg-white/80)
- Height: 72px
- Logo: 32px height, gradient text (blue-600 to purple-600)
- Navigation: 16px font weight 500, hover state with underline animation
- CTA Buttons: 
  - Login: Text button with border-bottom-2 border-transparent hover:border-blue-600
  - Get Started: Primary button (bg-gradient-to-r from-blue-600 to-purple-600, rounded-full, px-6 py-2.5)

**Hero Section**
- Background: Subtle gradient mesh (blue-50 to purple-50)
- Spacing: py-20 (80px vertical padding)
- Headline: 
  - Font size: 4xl (36px) on mobile, 5xl (48px) on desktop
  - Font weight: 700
  - Line height: 1.2
  - Gradient text: from-blue-600 via-purple-600 to-pink-600
- Subheadline:
  - Font size: lg (18px)
  - Color: gray-600
  - Max width: 600px
  - Line height: 1.6
- CTA Buttons:
  - Primary: Large (px-8 py-4), gradient background, shadow-lg, hover:shadow-xl
  - Secondary: Outline style, hover:bg-gray-50
- Hero Image/Illustration:
  - Right-aligned on desktop, stacked on mobile
  - Subtle floating animation (2s ease-in-out infinite)
  - Glass card effect with interview interface mockup

**Features Section**
- Background: White
- Spacing: py-16 (64px vertical padding)
- Grid: 3 columns on desktop, 1 on mobile
- Feature Cards:
  - Padding: p-6 (24px)
  - Border: border border-gray-100 rounded-2xl
  - Hover: shadow-lg, border-blue-200, transform translateY-2px
  - Icon: 48x48px, gradient background (blue-100 to-purple-100)
  - Title: font-semibold text-lg, text-gray-900
  - Description: text-gray-600 text-sm leading-relaxed

**Footer**
- Background: gray-900
- Text: gray-400
- Spacing: py-8 (32px)
- Links: hover:text-white transition-colors

---

## Screen 2: Interview Setup - High Fidelity

### Visual Specifications

**Progress Stepper**
- Background: White with subtle border-bottom
- Height: 64px
- Steps: 3 circles connected by lines
- Active step: Filled circle with gradient, white checkmark
- Inactive step: Gray circle with number
- Line: Gray-200, filled with gradient for completed steps

**Resume Upload Section**
- Card: White, rounded-2xl, shadow-sm
- Upload Zone:
  - Border: 2px dashed border-gray-300 rounded-xl
  - Background: gray-50 hover:bg-blue-50 transition-colors
  - Padding: p-12 (48px)
  - Icon: 64x64px, cloud upload icon in blue-500
  - Text: "Drop your resume here" (text-lg font-medium)
  - Subtext: "PDF up to 10MB" (text-sm text-gray-500)
  - Button: "Browse Files" (secondary button style)
- Uploaded State:
  - Success icon in green-500
  - File name with truncate
  - Remove button (x icon)

**Configuration Form**
- Card: White, rounded-2xl, shadow-sm
- Section Headers: text-lg font-semibold text-gray-900 mb-4
- Form Groups:
  - Label: text-sm font-medium text-gray-700 mb-2
  - Required fields marked with asterisk
- Job Role Dropdown:
  - Height: 48px
  - Border: border-gray-200 rounded-lg
  - Focus: ring-2 ring-blue-500 border-blue-500
  - Chevron icon on right
- Experience Level:
  - Grid: 2 columns on mobile, 4 on desktop
  - Buttons: h-14 px-4 rounded-lg border-2
  - Selected: border-blue-500 bg-blue-50 text-blue-700
  - Unselected: border-gray-200 hover:border-gray-300
- Interview Mode Cards:
  - Grid: 1 column on mobile, 3 on desktop
  - Card: p-5 rounded-xl border-2 cursor-pointer
  - Selected: border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50
  - Unselected: border-gray-200 hover:border-gray-300
  - Icon: 32x32px in top-right corner
  - Title: font-semibold text-base
  - Description: text-sm text-gray-600 mt-1
- Category Tags:
  - Grid: 2 columns on mobile, 4 on desktop
  - Tags: px-4 py-2 rounded-full text-sm
  - Selected: bg-blue-600 text-white
  - Unselected: bg-gray-100 text-gray-700 hover:bg-gray-200
- Company Input:
  - Height: 48px
  - Placeholder: "e.g., Google, Amazon, Microsoft"
  - Optional label in gray-400

**Navigation Buttons**
- Fixed bottom on mobile, inline on desktop
- Back: Text button with left arrow icon
- Start Interview: Primary button, full width on mobile, auto on desktop
- Disabled state: opacity-50 cursor-not-allowed

---

## Screen 3: Interview Session - High Fidelity

### Visual Specifications

**Header**
- Background: White with subtle border-bottom
- Height: 64px
- Left: Exit button (text with left arrow, hover:bg-red-50 text-red-600)
- Center: "Interview Session" text-lg font-semibold
- Right: Pause and Settings icons (24x24px, hover:bg-gray-100 rounded-full p-2)

**Progress Bar**
- Background: gray-100 rounded-full h-2
- Fill: Gradient from-blue-600 to-purple-600
- Animation: Smooth transition on progress change
- Text: "Question 3/10" with mode and time indicators

**Chat Interface**
- Background: gray-50 rounded-2xl
- Padding: p-6 (24px)
- Height: 400px with custom scrollbar
- Message Bubbles:
  - Interviewer: 
    - Background: White rounded-2xl rounded-tl-none
    - Shadow-sm
    - Max width: 70%
    - Left-aligned
    - Avatar: 40x40px with gradient background
  - Candidate:
    - Background: Gradient from-blue-600 to-purple-600
    - Text: White
    - Rounded-2xl rounded-tr-none
    - Max width: 70%
    - Right-aligned
  - Typing Indicator: 3 dots animation in gray bubble
- Timestamp: text-xs text-gray-400 mt-1

**Input Area**
- Background: White rounded-2xl shadow-sm
- Padding: p-4 (16px)
- Text Input:
  - Height: auto (min 48px, max 120px)
  - Border: border-gray-200 rounded-xl
  - Focus: ring-2 ring-blue-500
  - Placeholder: "Type your answer or use voice..."
- Voice Button:
  - Circle: 48x48px
  - Background: Gradient when active, gray-100 when inactive
  - Icon: Microphone, animates when listening (pulse effect)
- Notes Button:
  - Circle: 48x48px
  - Background: gray-100 hover:bg-gray-200
  - Icon: Notepad
- Submit Button:
  - Primary button style
  - Disabled when input is empty

**Real-time Feedback Panel**
- Background: Gradient from-blue-50 to-purple-50 rounded-xl
- Border: border-blue-200
- Padding: p-4 (16px)
- Slide-in animation from bottom
- Score Display:
  - Large number: 3xl font-bold
  - Color: Green if >80, Yellow if 60-80, Red if <60
- Feedback Text: text-sm text-gray-700 leading-relaxed
- Improved Answer: Collapsible section with chevron

---

## Screen 4: Interview Results - High Fidelity

### Visual Specifications

**Header**
- Background: White with subtle border-bottom
- Height: 64px
- Left: Back to Dashboard button
- Center: "Interview Results" text-lg font-semibold
- Right: Share and PDF icons

**Score Card**
- Background: White rounded-2xl shadow-lg
- Padding: p-8 (32px)
- Center alignment
- Score Display:
  - Circular progress indicator (SVG)
  - Gradient stroke: from-blue-600 to-purple-600
  - Center text: 5xl font-bold
  - Animation: Count-up from 0 to final score
- Score Label: text-lg text-gray-600
- Performance Badge:
  - Excellent: Green badge with star icon
  - Good: Blue badge with thumbs up
  - Needs Improvement: Orange badge with target icon

**Strengths/Weaknesses Cards**
- Grid: 2 columns on desktop, 1 on mobile
- Card: White rounded-xl shadow-sm
- Padding: p-6 (24px)
- Header: flex items-center gap-2
  - Strengths: Green-600 with check icon
  - Weaknesses: Orange-600 with alert icon
- List Items:
  - Icon: Check or alert icon in left
  - Text: text-gray-700
  - Hover: bg-gray-50 rounded-lg p-2

**Question Analysis**
- Card: White rounded-xl shadow-sm
- Padding: p-6 (24px)
- Header: text-lg font-semibold
- Question Items:
  - Border-bottom border-gray-100
  - Padding: py-4 (16px)
  - Question preview: truncate to 2 lines
  - Score badge: Right-aligned, color-coded
  - Expand button: Chevron icon rotates on click
- Expanded State:
  - Full question text
  - Your answer
  - Feedback
  - Improved answer suggestion
  - Action buttons: Practice this question again

**Action Buttons**
- Grid: 3 columns on desktop, 1 on mobile
- Practice Again: Primary button
- Download Report: Secondary button with download icon
- Share Results: Outline button with share icon

---

## Screen 5: Analytics Dashboard - High Fidelity

### Visual Specifications

**Header**
- Background: White with subtle border-bottom
- Height: 72px
- Left: Logo with gradient text
- Right: New Interview button (primary) and Settings icon

**Navigation Tabs**
- Background: White
- Border-bottom: border-gray-200
- Tabs: 4 tabs with icons
- Active: Border-bottom-2 border-blue-600 text-blue-600
- Inactive: text-gray-500 hover:text-gray-700

**Stats Cards**
- Grid: 4 columns on desktop, 2 on tablet, 1 on mobile
- Card: White rounded-xl shadow-sm
- Padding: p-6 (24px)
- Icon: 32x32px in top-right corner, colored background
- Label: text-sm text-gray-500 font-medium
- Value: 3xl font-bold text-gray-900
- Trend: Small percentage change with up/down arrow

**Charts**
- Card: White rounded-xl shadow-sm
- Padding: p-6 (24px)
- Header: text-lg font-semibold
- Chart Area:
  - Height: 300px
  - Grid lines: light gray
  - Data points: Gradient fill
  - Tooltip: Dark background with white text
- Legend: Bottom with color indicators

**Recent Interviews Table**
- Card: White rounded-xl shadow-sm
- Padding: p-6 (24px)
- Header: text-lg font-semibold
- Table:
  - Headers: text-sm font-semibold text-gray-500 uppercase
  - Rows: hover:bg-gray-50
  - Cells: text-sm text-gray-700
- Status Badges:
  - Completed: Green
  - In Progress: Blue
  - Failed: Red
- Action Buttons: View icon (hover:bg-blue-50 text-blue-600)

---

## Screen 6: User Profile - High Fidelity

### Visual Specifications

**Header**
- Background: White with subtle border-bottom
- Height: 64px
- Left: Back to Dashboard
- Center: "Profile" text-lg font-semibold
- Right: Save Changes button (primary)

**Profile Card**
- Card: White rounded-2xl shadow-sm
- Padding: p-8 (32px)
- Avatar Upload:
  - Circle: 120x120px
  - Background: Gradient from-gray-100 to-gray-200
  - Icon: Camera in center
  - Hover: Overlay with "Change Photo" text
- Form Fields:
  - Label: text-sm font-medium text-gray-700
  - Input: h-12 border-gray-200 rounded-lg
  - Focus: ring-2 ring-blue-500

**Preferences Section**
- Card: White rounded-2xl shadow-sm
- Padding: p-6 (24px)
- Header: text-lg font-semibold mb-6
- Toggle Switches:
  - Height: 48px
  - Background: gray-200 rounded-full
  - Active: bg-blue-600
  - Thumb: White circle with shadow
  - Label: text-sm font-medium text-gray-700
- Dropdowns:
  - Same style as form inputs
  - Chevron icon on right

**Saved Resumes**
- Card: White rounded-2xl shadow-sm
- Padding: p-6 (24px)
- Header: text-lg font-semibold mb-4
- Resume Items:
  - Flex row with PDF icon
  - File name and upload date
  - Delete button (red hover)
- Upload Button:
  - Dashed border
  - Centered text and icon
  - Hover: bg-blue-50 border-blue-300

**Danger Zone**
- Card: White rounded-2xl shadow-sm border-red-200
- Padding: p-6 (24px)
- Background: red-50
- Delete Account Button:
  - Red text with red border
  - Hover: bg-red-600 text-white
- Sign Out Button:
  - Gray text
  - Hover: bg-gray-100

---

## Component Specifications

### Buttons

**Primary Button**
- Background: Linear gradient (135deg, #2563eb to #7c3aed)
- Text: White, font-semibold
- Padding: px-6 py-3 (24px height)
- Border-radius: 12px
- Shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- Hover: Shadow-lg, transform translateY-1px
- Active: Transform translateY-0
- Disabled: Opacity-50, cursor-not-allowed

**Secondary Button**
- Background: White
- Border: 2px solid border-gray-200
- Text: Gray-700, font-semibold
- Padding: px-6 py-3
- Border-radius: 12px
- Hover: Border-blue-300, bg-blue-50
- Active: bg-blue-100

**Ghost Button**
- Background: Transparent
- Text: Gray-700
- Hover: bg-gray-100
- Active: bg-gray-200

### Cards

**Standard Card**
- Background: White
- Border-radius: 16px
- Shadow: 0 1px 3px rgba(0, 0, 0, 0.1)
- Padding: p-6 (24px)
- Hover: Shadow-md

**Elevated Card**
- Background: White
- Border-radius: 20px
- Shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1)
- Padding: p-8 (32px)

### Inputs

**Text Input**
- Height: 48px
- Border: 1px solid border-gray-200
- Border-radius: 12px
- Padding: px-4
- Font-size: text-sm
- Focus: Ring-2 ring-blue-500 border-blue-500
- Error: Ring-2 ring-red-500 border-red-500

**Select Dropdown**
- Same as text input
- Chevron icon on right (16x16px)
- Custom dropdown with search functionality

### Badges

**Success Badge**
- Background: green-100
- Text: green-700
- Padding: px-3 py-1
- Border-radius: 9999px
- Font-size: text-xs font-semibold

**Warning Badge**
- Background: yellow-100
- Text: yellow-700
- Same dimensions as success

**Error Badge**
- Background: red-100
- Text: red-700
- Same dimensions as success

---

## Color System

### Primary Colors
- Blue-500: #3b82f6
- Blue-600: #2563eb
- Blue-700: #1d4ed8

### Secondary Colors
- Purple-500: #8b5cf6
- Purple-600: #7c3aed
- Purple-700: #6d28d9

### Neutral Colors
- Gray-50: #f9fafb
- Gray-100: #f3f4f6
- Gray-200: #e5e7eb
- Gray-300: #d1d5db
- Gray-400: #9ca3af
- Gray-500: #6b7280
- Gray-600: #4b5563
- Gray-700: #374151
- Gray-800: #1f2937
- Gray-900: #111827

### Semantic Colors
- Success: Green-500 (#22c55e), Green-600 (#16a34a)
- Warning: Yellow-500 (#eab308), Yellow-600 (#ca8a04)
- Error: Red-500 (#ef4444), Red-600 (#dc2626)
- Info: Blue-500 (#3b82f6), Blue-600 (#2563eb)

---

## Typography Scale

### Font Family
- Primary: Geist Sans (variable font)
- Monospace: Geist Mono (for code/technical content)

### Font Sizes
- xs: 12px (0.75rem)
- sm: 14px (0.875rem)
- base: 16px (1rem)
- lg: 18px (1.125rem)
- xl: 20px (1.25rem)
- 2xl: 24px (1.5rem)
- 3xl: 30px (1.875rem)
- 4xl: 36px (2.25rem)
- 5xl: 48px (3rem)
- 6xl: 60px (3.75rem)

### Font Weights
- normal: 400
- medium: 500
--semibold: 600
- bold: 700

### Line Heights
- tight: 1.25
- normal: 1.5
- relaxed: 1.75

---

## Spacing Scale

- 0: 0px
- 1: 4px
- 2: 8px
- 3: 12px
- 4: 16px
- 5: 20px
- 6: 24px
- 8: 32px
- 10: 40px
- 12: 48px
- 16: 64px
- 20: 80px
- 24: 96px

---

## Border Radius

- sm: 4px
- base: 8px
- lg: 12px
- xl: 16px
- 2xl: 20px
- full: 9999px

---

## Shadows

- sm: 0 1px 2px rgba(0, 0, 0, 0.05)
- base: 0 1px 3px rgba(0, 0, 0, 0.1)
- md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
- 2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25)
