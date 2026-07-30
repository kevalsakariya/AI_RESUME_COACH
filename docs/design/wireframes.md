# AI Interview Coach - Wireframes

## Overview
This document outlines the wireframe structure for the AI Interview Coach application, focusing on user flow, layout hierarchy, and core functionality placement.

---

## Screen 1: Landing Page

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [Logo] AI Interview Coach        [Login] [Get Started] │
├─────────────────────────────────────────────────────────┤
│                                                         │
│           Hero Section                                  │
│                                                         │
│    "Master Your Next Interview with AI"                │
│                                                         │
│    Practice real interview questions with              │
│    intelligent feedback and personalized coaching       │
│                                                         │
│    [Start Free Practice]  [Watch Demo]                 │
│                                                         │
│    [Feature Preview Image]                              │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  Features Section                                       │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐       │
│  │   Icon      │ │   Icon      │ │   Icon      │       │
│  │  Real-time  │ │  Multi-mode │ │  Analytics  │       │
│  │  Feedback   │ │  Practice   │ │  Dashboard  │       │
│  └─────────────┘ └─────────────┘ └─────────────┘       │
├─────────────────────────────────────────────────────────┤
│  Footer                                                 │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Navigation**: Logo left, auth buttons right
- **Hero**: Centered headline, subheadline, dual CTA buttons
- **Feature Grid**: 3-column layout with icons and descriptions
- **Footer**: Links, copyright, social icons

---

## Screen 2: Interview Setup

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [Logo] AI Interview Coach    [Dashboard] [Profile]     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Step 1 of 3: Upload Resume                             │
│  ┌─────────────────────────────────────────────────┐   │
│  │                                                 │   │
│  │        [Drag & Drop Zone]                       │   │
│  │                                                 │   │
│  │    Drop your resume here or click to upload      │   │
│  │                                                 │   │
│  │         [Browse Files]                          │   │
│  │                                                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  Step 2 of 3: Configure Interview                       │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Job Role: [Dropdown ▼]                        │   │
│  │  Experience: [Entry] [Mid] [Senior] [Lead]      │   │
│  │  Mode: [Normal] [Smart] [Ultra-Pro]             │   │
│  │  Categories: [ ] [ ] [ ] [ ] [ ] [ ]            │   │
│  │  Company: [Optional input]                       │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Back]                    [Start Interview →]         │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Progress Indicator**: Step navigation at top
- **Resume Upload**: Large drag-and-drop zone with visual feedback
- **Configuration Form**: Grouped controls with clear labels
- **Mode Selection**: Cards with descriptions for each mode
- **Category Tags**: Selectable pill buttons
- **Navigation**: Back and primary action buttons

---

## Screen 3: Interview Session

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [← Exit]  Interview Session    [⏸ Pause] [Settings]   │
│                                                         │
│  Progress: Question 3/10  [████████░░░░░░░]           │
│  Mode: Smart • Time: 12:34                              │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Interviewer                                    │   │
│  │  ┌─────────────────────────────────────────┐     │   │
│  │  │ Tell me about a challenging project    │     │   │
│  │  │ you led and how you handled conflicts. │     │   │
│  │  └─────────────────────────────────────────┘     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Your Answer                                    │   │
│  │  ┌─────────────────────────────────────────┐     │   │
│  │  │ [Type your answer here...]              │     │   │
│  │  │                                         │     │   │
│  │  └─────────────────────────────────────────┘     │   │
│  │  [🎤 Voice] [📝 Notes] [Submit →]               │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Real-time Feedback (Smart Mode)                │   │
│  │  Score: 85/100                                   │   │
│  │  Good structure! Consider adding specific...    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Header**: Exit, pause, settings controls
- **Progress Bar**: Visual question progress indicator
- **Chat Interface**: Distinct interviewer/candidate message bubbles
- **Input Area**: Text input with voice and notes options
- **Feedback Panel**: Real-time evaluation (mode-dependent)
- **Timer**: Session duration tracking

---

## Screen 4: Interview Results

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [← Dashboard]  Interview Results    [Share] [PDF]     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Overall Score                                  │   │
│  │                                                 │   │
│  │           87/100                                 │   │
│  │                                                 │   │
│  │  [Circular Progress Indicator]                   │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌──────────────────────┐ ┌──────────────────────────┐  │
│  │  Strengths           │ │  Areas for Improvement  │  │
│  │  ✓ Technical depth   │ │ ! Communication clarity │  │
│  │  ✓ Problem solving   │ │ ! STAR method usage     │  │
│  │  ✓ Leadership        │ │ ! Specific examples     │  │
│  └──────────────────────┘ └──────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Question-by-Question Analysis                   │   │
│  │                                                 │   │
│  │  Q1: Tell me about yourself                      │   │
│  │  Score: 92/100  [View Details ▼]                 │   │
│  │                                                 │   │
│  │  Q2: Challenging project                         │   │
│  │  Score: 78/100  [View Details ▼]                 │   │
│  │                                                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Practice Again]  [Download Report]  [Share Results]   │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Score Display**: Large, prominent overall score with visual indicator
- **Strengths/Weaknesses**: Side-by-side comparison cards
- **Detailed Analysis**: Expandable question breakdown
- **Action Buttons**: Multiple post-interview options
- **Export Options**: PDF download and sharing capabilities

---

## Screen 5: Analytics Dashboard

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [Logo] Dashboard    [New Interview] [Settings] [Profile]│
├─────────────────────────────────────────────────────────┤
│  [Overview] [Progress] [History] [Settings]             │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ Total    │ │ Average  │ │ Completed│ │ Best     │   │
│  │ 12       │ │ Score    │ │ Sessions │ │ Mode     │   │
│  │          │ │ 85/100   │ │ 45       │ │ Smart    │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
│                                                         │
│  ┌─────────────────────────────┐ ┌───────────────────┐  │
│  │  Score Trend Over Time       │ │  Interviews by    │  │
│  │  [Line Chart]                │ │  Mode             │  │
│  └─────────────────────────────┘ │  [Donut Chart]     │  │
│                                 └───────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Recent Interviews                              │   │
│  │                                                 │   │
│  │  Date    Role          Mode    Score    Actions │   │
│  │  ─────────────────────────────────────────────  │   │
│  │  Today   Frontend      Smart   88/100   [View] │   │
│  │  Yesterday Backend      Normal  82/100   [View] │   │
│  │  2 days   Full Stack    Ultra   91/100   [View] │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [View All History]                                     │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Navigation Tabs**: Main dashboard sections
- **Stats Cards**: Quick metrics overview
- **Charts**: Visual trend and distribution analysis
- **Recent Activity**: Table with interview history
- **Quick Actions**: New interview, settings access

---

## Screen 6: User Profile

### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│  [← Dashboard]  Profile    [Save Changes]               │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  [Avatar Upload]                                │   │
│  │                                                 │   │
│  │  Name: [John Doe]                               │   │
│  │  Email: [john@example.com]                      │   │
│  │  Role: [Software Developer]                     │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Preferences                                     │   │
│  │                                                 │   │
│  │  Default Interview Mode: [Smart ▼]              │   │
│  │  Default Experience: [Mid ▼]                    │   │
│  │  Voice Recognition: [Toggle ON/OFF]              │   │
│  │  Dark Mode: [Toggle ON/OFF]                      │   │
│  │  Notifications: [Toggle ON/OFF]                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Saved Resumes                                   │   │
│  │                                                 │   │
│  │  [Resume 1 - PDF] [Delete]                      │   │
│  │  [Resume 2 - PDF] [Delete]                      │   │
│  │  [+ Upload New Resume]                          │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Delete Account]  [Sign Out]                           │
└─────────────────────────────────────────────────────────┘
```

### Key Elements
- **Profile Card**: Avatar, basic info editing
- **Preferences**: Customizable default settings
- **Resume Management**: Saved resumes with actions
- **Account Actions**: Danger zone for account management

---

## Responsive Breakpoints

### Mobile (< 640px)
- Single column layout
- Bottom navigation for main screens
- Collapsible menus and accordions
- Touch-optimized controls (44px min tap targets)

### Tablet (640px - 1024px)
- Two-column layouts where appropriate
- Side navigation for dashboard
- Optimized card grids (2 columns)

### Desktop (> 1024px)
- Full multi-column layouts
- Maximum content width: 1280px
- Hover states and desktop-specific interactions

---

## User Flow Summary

1. **Landing** → Sign Up/Login → Dashboard
2. **Dashboard** → New Interview → Setup → Session → Results
3. **Results** → Dashboard → History → Detailed View
4. **Profile** → Settings → Preferences → Save

---

## Notes for Implementation

- All screens should maintain consistent header/footer patterns
- Use card-based layout for content grouping
- Implement progressive disclosure for complex forms
- Ensure all interactive elements have clear hover/focus states
- Maintain visual hierarchy through size, color, and spacing
