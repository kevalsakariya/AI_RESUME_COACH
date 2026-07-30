# Landing & Interview Setup Wireframe

## Screen Overview
**Purpose**: First impression and interview configuration
**User Goal**: Upload resume and configure interview parameters
**Key Actions**: Resume upload, role selection, mode selection, category selection

## Layout Structure

### Header (Fixed)
- **Logo**: AI Interview Coach (left-aligned, modern typography)
- **Navigation**: Minimal - only "Dashboard" if user logged in
- **User Profile**: Avatar with dropdown (if authenticated)
- **Background**: Glassmorphism effect with subtle gradient

### Hero Section
- **Headline**: "Master Your Next Interview with AI-Powered Coaching"
- **Subheadline**: "Upload your resume, select your target role, and practice with intelligent interview simulations"
- **CTA**: "Start Your Practice Session" (primary button)
- **Visual**: Abstract 3D geometric shapes representing AI/learning

### Main Content Area (Split Layout)

#### Left Panel - Resume Upload (40% width)
- **Upload Zone**: Large drag-and-drop area with animated border
  - Icon: Document upload with pulse animation
  - Text: "Drop your resume here or click to browse"
  - Supported formats: PDF (with visual indicators)
  - File size limit: 10MB
- **Parsed Data Preview** (after upload):
  - Extracted skills (tag cloud)
  - Experience summary
  - Education highlights
  - Projects list
  - Edit/Refine button

#### Right Panel - Interview Configuration (60% width)

**Section 1: Target Role**
- **Role Selector**: Custom dropdown with search
  - Popular roles: Software Engineer, Product Manager, Data Scientist, etc.
  - Custom role input option
- **Experience Level**: Segmented control
  - Entry Level (0-2 years)
  - Mid Level (2-5 years)
  - Senior Level (5-10 years)
  - Lead/Principal (10+ years)

**Section 2: Interview Mode**
- **Mode Cards**: 3 interactive cards with hover effects
  - **Normal Mode**: 
    - Icon: Standard interview
    - Description: "Resume-based questions with role-specific preparation"
    - Badge: "Quick Start"
  - **Smart Mode**:
    - Icon: AI brain with sparkles
    - Description: "Adaptive interviewer with real-time feedback"
    - Badge: "Recommended"
    - Highlight: Border glow effect
  - **Ultra-Pro Mode**:
    - Icon: Trophy/star
    - Description: "Comprehensive analysis with detailed scoring"
    - Badge: "Advanced"

**Section 3: Interview Categories**
- **Category Grid**: 3x3 grid of selectable tiles
  - HR, Technical, Projects, Achievements, Certificates
  - DSA, LLD, HLD, DevOps, Database
  - JavaScript, React, Node.js
- **Selection Behavior**: Multi-select with checkmark indicators
- **Quick Select**: "Select All Technical", "Select All Behavioral"

**Section 4: Company Specific (Optional)**
- **Company Input**: Autocomplete field with popular companies
- **Company Culture Notes**: Text area for specific context
- **Toggle**: "Enable company-specific question adaptation"

### Footer Action Bar
- **Progress Indicator**: Step 1 of 3 (Setup → Session → Results)
- **Primary Action**: "Start Interview" (large, prominent button)
- **Secondary Action**: "Save Configuration" (for later)
- **Validation**: Real-time form validation with visual feedback

## Responsive Behavior

### Desktop (1920px+)
- Full split layout with generous spacing
- Hero section visible above content
- Maximum content width: 1200px centered

### Tablet (768px - 1024px)
- Stacked layout: Resume upload top, configuration below
- Category grid: 2x3 instead of 3x3
- Mode cards: Horizontal scroll or stacked

### Mobile (< 768px)
- Single column layout
- Hero section simplified (headline only)
- Resume upload: Compact version
- Configuration: Accordions for each section
- Mode cards: Vertical stack
- Category grid: 2 columns with horizontal scroll
- Sticky action bar at bottom

## Interaction Patterns

### Resume Upload
- **Drag State**: Border animation, background color change
- **Upload Progress**: Circular progress indicator
- **Success State**: Checkmark animation, file preview
- **Error State**: Shake animation, error message with retry

### Mode Selection
- **Hover**: Card lift effect, subtle shadow increase
- **Selected**: Border color change, checkmark animation
- **Focus**: Keyboard navigation support

### Category Selection
- **Hover**: Tile background color shift
- **Selected**: Checkmark appears with scale animation
- **Quick Select**: Batch selection with ripple effect

## Accessibility Considerations
- All interactive elements keyboard accessible
- ARIA labels for custom components
- Focus indicators visible
- Color contrast WCAG AA compliant
- Screen reader announcements for state changes

## Data Flow
1. User uploads resume → Parse and extract data
2. User selects role → Filter available categories
3. User selects mode → Adjust difficulty and feedback level
4. User selects categories → Generate question pool
5. User clicks Start → Validate and transition to session
