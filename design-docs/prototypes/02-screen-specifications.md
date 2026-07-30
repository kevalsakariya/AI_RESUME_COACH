# High-Fidelity Screen Specifications

## Landing/Setup Screen

### Visual Hierarchy
1. **Hero Section** (Top 30% of viewport)
   - Gradient background: Linear gradient from #6366F1 to #8B5CF6 (135deg)
   - Headline: 48px, font-weight 800, letter-spacing -1px, white
   - Subheadline: 18px, font-weight 400, white with 90% opacity
   - CTA Button: 56px height, 24px padding, white text, shadow

2. **Split Content Area** (Remaining 70%)
   - Left Panel (40%): Resume upload zone
   - Right Panel (60%): Configuration sections

### Resume Upload Zone
- **Dimensions**: 100% width, 300px height
- **Background**: #F9FAFB with subtle grid pattern
- **Border**: 3px dashed #D1D5DB, border-radius 16px
- **Upload Icon**: 64x64px, centered, #6366F1
- **Text**: 16px, font-weight 500, #374151
- **Subtext**: 14px, #6B7280
- **Drag State**: Border color #6366F1, background #EEF2FF
- **Success State**: Green border (#10B981), checkmark animation

### Interview Mode Cards
- **Card Dimensions**: 180px height, full width
- **Spacing**: 16px gap between cards
- **Border-radius**: 12px
- **Default State**: White background, 1px solid #E5E7EB
- **Hover State**: Shadow (0 8px 24px rgba(99, 102, 241, 0.15)), translateY -4px
- **Selected State**: Primary color border 2px, background #EEF2FF
- **Icon**: 32x32px, positioned top-left with 16px padding
- **Title**: 16px, font-weight 600, #111827
- **Description**: 14px, #6B7280, line-height 1.5
- **Badge**: 24px height, 8px padding, font-size 11px, uppercase

### Category Grid
- **Grid Layout**: 3 columns, 3 rows (9 categories total)
- **Tile Dimensions**: 120px height, full width
- **Border-radius**: 8px
- **Default State**: White background, 1px solid #E5E7EB
- **Hover State**: Background #F3F4F6
- **Selected State**: Primary color background, white text, checkmark icon
- **Icon**: 24x24px, centered
- **Label**: 14px, font-weight 500, centered

### Footer Action Bar
- **Height**: 80px
- **Background**: White, border-top 1px solid #E5E7EB
- **Progress Indicator**: 24px height, full width
- **Primary Button**: 48px height, 24px padding, full width (max 400px)

---

## Interview Session Screen

### Header
- **Height**: 64px
- **Background**: White with glassmorphism (backdrop-filter: blur(12px))
- **Progress Bar**: 4px height, positioned at bottom
- **Timer**: 16px, font-weight 600, #374151
- **Mode Badge**: 24px height, 8px padding, font-size 12px

### Question Card
- **Dimensions**: Max-width 800px, min-height 200px
- **Background**: White, border-radius 16px
- **Shadow**: (0 4px 16px rgba(0, 0, 0, 0.08))
- **Padding**: 32px
- **Question Number**: 14px, font-weight 600, #6B7280, uppercase
- **Category Badge**: 24px height, 8px padding, font-size 12px
- **Question Text**: 24px, font-weight 500, line-height 1.6, #111827
- **Difficulty Indicator**: 3-dot scale (Easy/Medium/Hard)

### Answer Input Area
- **Dimensions**: Full width, min-height 200px
- **Background**: White, border-radius 12px
- **Border**: 2px solid #E5E7EB
- **Padding**: 20px
- **Text Area**: 16px, line-height 1.6, resize vertical
- **Character Counter**: 12px, #6B7280, bottom-right

### Voice Input Panel
- **Dimensions**: Full width, 60px height (collapsed), 200px (expanded)
- **Background**: #F9FAFB, border-radius 12px
- **Microphone Button**: 48x48px, centered, circular
- **Active State**: Pulse animation, primary color
- **Waveform**: 40px height, centered visualization

### Feedback Panel (Smart/Ultra-Pro Modes)
- **Dimensions**: 320px width, full height (desktop)
- **Background**: White, border-left 1px solid #E5E7EB
- **Shadow**: (0 4px 16px rgba(0, 0, 0, 0.08))
- **Confidence Score**: 120x120px circular progress
- **Key Points**: Checklist with 16px checkmarks
- **Tone Analysis**: Tag cloud with color-coded badges

### Navigation Footer
- **Height**: 72px
- **Background**: White, border-top 1px solid #E5E7EB
- **Question Navigator**: 8px dots, 8px spacing
- **Previous Button**: 40px height, 16px padding
- **Next Button**: 40px height, 24px padding, primary gradient

---

## Interview Results Screen

### Hero Score Section
- **Dimensions**: Full width, 300px height
- **Background**: Gradient from #6366F1 to #8B5CF6
- **Circular Progress**: 200x200px, centered
- **Score Text**: 72px, font-weight 800, white
- **Performance Tier**: 24px, font-weight 600, white
- **Quick Stats**: 4 cards, 200px width each, 80px height

### Performance Breakdown
- **Chart Dimensions**: Full width, 300px height
- **Bar Chart**: Horizontal bars, 40px height each
- **Score Labels**: 16px, font-weight 600, right-aligned
- **Category Labels**: 14px, left-aligned
- **Color Coding**: Green (80-100), Blue (60-79), Yellow (40-59), Red (0-39)

### Strengths & Weaknesses Panels
- **Panel Dimensions**: Full width, auto height
- **Border-radius**: 12px
- **Padding**: 24px
- **Strengths Panel**: Green tint background (#ECFDF5), green border
- **Weaknesses Panel**: Orange tint background (#FFFBEB), orange border
- **Icon**: 24x24px, left-aligned
- **Text**: 16px, font-weight 500
- **Evidence**: 14px, #6B7280, italic

### Question Review Accordion
- **Item Dimensions**: Full width, auto height
- **Header**: 56px height, padding 16px
- **Content**: Padding 16px, background #F9FAFB
- **Question Text**: 16px, font-weight 500
- **User Answer**: 14px, #374151, line-height 1.6
- **AI Feedback**: 14px, #6B7280
- **Expand Animation**: 300ms ease

### Performance Radar (Ultra-Pro Mode)
- **Dimensions**: 400x400px
- **Background**: White
- **Grid**: 5 concentric polygons
- **Data Polygon**: Semi-transparent fill (#6366F1 with 40% opacity)
- **Labels**: 12px, positioned at axis ends
- **Benchmark**: Dashed line overlay

### Improvement Roadmap
- **Timeline Dimensions**: Full width, auto height
- **Timeline Line**: 2px width, #E5E7EB
- **Milestone Markers**: 16px circles, primary color
- **Week Cards**: 200px width, 120px height
- **Background**: White, border-radius 8px
- **Shadow**: Subtle (0 2px 8px rgba(0, 0, 0, 0.08))

---

## Analytics Dashboard Screen

### Header
- **Height**: 64px
- **Background**: White with glassmorphism
- **Date Range Picker**: 200px width, 40px height
- **User Profile**: 40x40px avatar

### Sidebar Navigation
- **Width**: 280px (expanded), 64px (collapsed)
- **Background**: #FAFAFA
- **Navigation Items**: 48px height, 12px padding
- **Active Item**: Primary color accent border 3px
- **Collapse Animation**: 300ms ease

### Hero Metrics Row
- **Card Dimensions**: 280px width, 120px height
- **Background**: White, border-radius 12px
- **Shadow**: (0 2px 8px rgba(0, 0, 0, 0.06))
- **Icon**: 32x32px, colored background circle
- **Metric Value**: 32px, font-weight 700
- **Trend Indicator**: 16px, with arrow icon

### Performance Overview Chart
- **Dimensions**: Full width, 400px height
- **Background**: White, border-radius 12px
- **Line Chart**: 3px line width, smooth curve
- **Area Fill**: Gradient from primary to transparent
- **Grid Lines**: Light gray, horizontal only
- **Tooltip**: Dark background, white text

### Category Breakdown Grid
- **Grid Layout**: 3 columns, 2 rows
- **Card Dimensions**: Full width, 160px height
- **Background**: White, border-radius 12px
- **Category Icon**: 32x32px, colored background
- **Category Name**: 16px, font-weight 600
- **Average Score**: 24px, font-weight 700
- **Mini Chart**: 80px width, 40px height

### Session Timeline
- **Timeline Dimensions**: Full width, auto height
- **Timeline Line**: 2px width, #E5E7EB
- **Session Cards**: Full width, 80px height
- **Background**: White, border-radius 8px
- **Shadow**: Subtle (0 1px 3px rgba(0, 0, 0, 0.08))
- **Date**: 14px, font-weight 500
- **Role**: 16px, font-weight 600
- **Score**: 20px, font-weight 700, color-coded

### Skill Radar & Progress
- **Left Panel (Radar)**: 400x400px
- **Right Panel (Goals)**: Full width, auto height
- **Goal Progress Bars**: 8px height, full width
- **Progress Fill**: Gradient from primary to secondary
- **Target Indicator**: Vertical line marker

---

## Responsive Breakpoints

### Desktop (1920px+)
- Maximum content width: 1400px
- Sidebar: Always visible (280px)
- Charts: Full detail with tooltips
- Grid layouts: 3-4 columns
- Spacing: Generous (24-32px)

### Tablet (1024px - 1919px)
- Maximum content width: 1024px
- Sidebar: Collapsible
- Charts: Responsive width
- Grid layouts: 2-3 columns
- Spacing: Moderate (16-24px)

### Mobile (768px - 1023px)
- Full width content
- Sidebar: Hidden (bottom navigation)
- Charts: Simplified, touch-optimized
- Grid layouts: 1-2 columns
- Spacing: Compact (12-16px)

### Small Mobile (< 768px)
- Full width content
- Bottom navigation bar
- Charts: Minimal, horizontal scroll
- Grid layouts: 1 column
- Spacing: Minimal (8-12px)

---

## Animation Specifications

### Page Transitions
- **Fade In**: 300ms ease-out, opacity 0 to 1
- **Slide Up**: 400ms ease-out, translateY 20px to 0
- **Slide Right**: 300ms ease-out, translateX -20px to 0
- **Scale**: 300ms ease-out, scale 0.95 to 1

### Micro-interactions
- **Button Hover**: 200ms ease, scale 1.02, shadow increase
- **Button Click**: 100ms ease, scale 0.98
- **Card Hover**: 300ms ease, translateY -4px, shadow increase
- **Input Focus**: 200ms ease, border color transition
- **Checkbox**: 200ms ease, scale animation

### Loading States
- **Spinner**: 1s linear rotation
- **Skeleton**: 1.5s ease-in-out shimmer
- **Progress**: 300ms ease, smooth fill

### Success/Error States
- **Checkmark**: 500ms ease, scale + rotation
- **Error Shake**: 400ms ease, translateX oscillation
- **Confetti**: 2s ease, particle animation

---

## Color System

### Primary Colors
- **Primary**: #6366F1 (Indigo 500)
- **Primary Dark**: #4F46E5 (Indigo 600)
- **Primary Light**: #818CF8 (Indigo 400)
- **Secondary**: #8B5CF6 (Violet 500)

### Semantic Colors
- **Success**: #10B981 (Emerald 500)
- **Warning**: #F59E0B (Amber 500)
- **Error**: #EF4444 (Red 500)
- **Info**: #3B82F6 (Blue 500)

### Neutral Colors
- **White**: #FFFFFF
- **Gray 50**: #F9FAFB
- **Gray 100**: #F3F4F6
- **Gray 200**: #E5E7EB
- **Gray 300**: #D1D5DB
- **Gray 400**: #9CA3AF
- **Gray 500**: #6B7280
- **Gray 600**: #4B5563
- **Gray 700**: #374151
- **Gray 800**: #1F2937
- **Gray 900**: #111827

### Gradients
- **Primary Gradient**: Linear gradient from #6366F1 to #8B5CF6 (135deg)
- **Success Gradient**: Linear gradient from #10B981 to #059669 (135deg)
- **Warm Gradient**: Linear gradient from #F59E0B to #D97706 (135deg)

---

## Typography System

### Font Family
- **Primary**: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif
- **Monospace**: "JetBrains Mono", "Fira Code", monospace

### Font Sizes
- **Display 1**: 48px, font-weight 800
- **Display 2**: 36px, font-weight 700
- **Display 3**: 30px, font-weight 700
- **Heading 1**: 24px, font-weight 600
- **Heading 2**: 20px, font-weight 600
- **Heading 3**: 18px, font-weight 600
- **Heading 4**: 16px, font-weight 600
- **Body Large**: 16px, font-weight 400
- **Body**: 14px, font-weight 400
- **Body Small**: 12px, font-weight 400
- **Caption**: 11px, font-weight 400

### Line Heights
- **Tight**: 1.2
- **Normal**: 1.5
- **Relaxed**: 1.75

### Letter Spacing
- **Tight**: -0.5px
- **Normal**: 0
- **Wide**: 0.5px

---

## Spacing System

### Scale (4px base unit)
- **0**: 0px
- **1**: 4px
- **2**: 8px
- **3**: 12px
- **4**: 16px
- **5**: 20px
- **6**: 24px
- **8**: 32px
- **10**: 40px
- **12**: 48px
- **16**: 64px
- **20**: 80px
- **24**: 96px

### Usage
- **Component Padding**: 16-24px
- **Section Spacing**: 32-48px
- **Page Margins**: 24-32px
- **Grid Gaps**: 16-24px
