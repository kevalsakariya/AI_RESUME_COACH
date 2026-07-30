# Component Patterns & Usage Guidelines

## Button Patterns

### Primary Button
**When to use**: Main call-to-action, primary actions
**Visual**: Gradient background, white text, shadow
**Size**: 44px height (desktop), 40px (tablet), 36px (mobile)
**States**: Default, hover, active, disabled, loading

**Usage Examples**:
- "Start Interview"
- "Submit Answer"
- "Download Report"
- "Save Configuration"

### Secondary Button
**When to use**: Secondary actions, alternatives to primary
**Visual**: White background, primary border, primary text
**Size**: Same as primary button
**States**: Default, hover, active, disabled

**Usage Examples**:
- "Cancel"
- "Skip Question"
- "View Details"
- "Edit Profile"

### Ghost Button
**When to use**: Low-emphasis actions, tertiary options
**Visual**: Transparent background, primary text
**Size**: Same as primary button
**States**: Default, hover, active, disabled

**Usage Examples**:
- "Learn More"
- "View History"
- "Settings"
- "Help"

### Icon Button
**When to use**: Actions represented by icons
**Visual**: Icon only, circular or square
**Size**: 40x40px (desktop), 36x36px (tablet), 32x32px (mobile)
**States**: Default, hover, active, disabled

**Usage Examples**:
- Close (X)
- Settings (gear)
- Menu (hamburger)
- Search (magnifying glass)

---

## Input Patterns

### Text Input
**When to use**: Single-line text entry
**Components**: Label, input field, error message, helper text
**Validation**: Real-time, on blur, on submit
**Accessibility**: ARIA labels, error announcements

**Usage Examples**:
- Name fields
- Email input
- Company name
- Custom role input

### Text Area
**When to use**: Multi-line text entry
**Components**: Label, text area, character counter
**Features**: Auto-expand, rich text toolbar
**Validation**: Character limits, required fields

**Usage Examples**:
- Interview answers
- Feedback comments
- Company culture notes
- Custom questions

### Select Dropdown
**When to use**: Single selection from predefined options
**Components**: Trigger, dropdown panel, search (optional)
**Features**: Keyboard navigation, filtering, grouping

**Usage Examples**:
- Role selection
- Experience level
- Interview mode
- Company selection

### Multi-Select
**When to use**: Multiple selection from options
**Components**: Checkboxes, tag display, select all
**Features**: Search, filtering, bulk actions

**Usage Examples**:
- Interview categories
- Skill tags
- Question types
- Practice areas

### Toggle Switch
**When to use**: Binary on/off options
**Components**: Switch, label, description
**States**: On, off, disabled

**Usage Examples**:
- Voice input toggle
- Company-specific mode
- Real-time feedback
- Notification settings

---

## Card Patterns

### Base Card
**When to use**: Content grouping and containment
**Components**: Header, body, footer (optional)
**Visual**: White background, subtle border, shadow
**States**: Default, hover, active

**Usage Examples**:
- Metric cards
- Category cards
- Session cards
- Feature cards

### Interactive Card
**When to use**: Clickable content containers
**Components**: Same as base card + click handler
**Visual**: Hover effects, cursor pointer
**States**: Default, hover, active, selected

**Usage Examples**:
- Interview mode selection
- Category selection
- Session history items
- Dashboard widgets

### Question Card
**When to use**: Display interview questions
**Components**: Question number, category badge, difficulty, question text
**Visual**: Larger shadow, prominent typography
**States**: Current, answered, skipped, unanswered

**Usage Examples**:
- Current question display
- Question review
- Question preview
- Question comparison

### Result Card
**When to use**: Display interview results
**Components**: Score, feedback, strengths, weaknesses
**Visual**: Color-coded borders, icons
**States**: Default, expanded, collapsed

**Usage Examples**:
- Overall score card
- Category performance card
- Strength/weakness cards
- Improvement suggestion cards

---

## Navigation Patterns

### Primary Navigation
**When to use**: Main app navigation
**Components**: Logo, menu items, user profile
**Visual**: Fixed header, glassmorphism
**Responsive**: Desktop (sidebar), Mobile (bottom bar)

**Usage Examples**:
- Dashboard navigation
- Settings navigation
- Profile navigation
- Help navigation

### Breadcrumb Navigation
**When to use**: Hierarchical navigation
**Components**: Breadcrumb items, separators
**Visual**: Small text, gray color
**Interactive**: Clickable items (except current)

**Usage Examples**:
- Dashboard → Analytics → Performance
- Setup → Session → Results
- History → Session → Question

### Tab Navigation
**When to use**: Content switching within a section
**Components**: Tab triggers, tab panels
**Visual**: Bottom border on active tab
**States**: Default, hover, active, disabled

**Usage Examples**:
- Overview / Details / Settings
- Performance / History / Goals
- Technical / Behavioral / Projects

### Step Navigation
**When to use**: Multi-step processes
**Components**: Step indicators, connecting lines
**Visual**: Circles with numbers or icons
**States**: Completed, current, upcoming

**Usage Examples**:
- Setup → Session → Results
- Upload → Configure → Start
- Question 1 → Question 2 → Complete

---

## Feedback Patterns

### Toast Notification
**When to use**: Temporary feedback messages
**Components**: Icon, message, action (optional), close button
**Position**: Top-right or bottom-center
**Duration**: 5 seconds (auto-dismiss)
**Variants**: Success, error, warning, info

**Usage Examples**:
- "Resume uploaded successfully"
- "Interview saved"
- "Network error, retrying"
- "New feature available"

### Modal Dialog
**When to use**: Focused user interactions
**Components**: Overlay, dialog, header, body, footer
**Position**: Centered (desktop), bottom sheet (mobile)
**Size**: Auto height, max-width 600px
**Close**: X button, overlay click, Escape key

**Usage Examples**:
- Confirmation dialogs
- Form dialogs
- Detail views
- Settings panels

### Alert Banner
**When to use**: Important page-level messages
**Components**: Icon, message, dismiss button
**Position**: Top of page or section
**Variants**: Success, error, warning, info
**Dismiss**: User-controlled or auto-dismiss

**Usage Examples**:
- "Interview completed successfully"
- "Connection lost, reconnecting"
- "New interview mode available"
- "Maintenance scheduled"

### Inline Validation
**When to use**: Form field feedback
**Components**: Error message, success indicator
**Position**: Below input field
**Timing**: Real-time or on blur

**Usage Examples**:
- Email format validation
- Required field indicators
- Character limit warnings
- Password strength

---

## Progress Patterns

### Linear Progress Bar
**When to use**: Show completion percentage
**Components**: Track, progress fill, label (optional)
**Visual**: Horizontal bar with gradient fill
**Animation**: Smooth transition (300ms)
**Variants**: Determinate, indeterminate, buffer

**Usage Examples**:
- Interview progress (Question 3/10)
- Upload progress
- Loading states
- Goal progress

### Circular Progress
**When to use**: Show score or circular completion
**Components**: Background circle, progress circle, center text
**Visual**: Circular with gradient stroke
**Animation**: Stroke draws from 0 to target
**Size**: 120x120px (default), scalable

**Usage Examples**:
- Overall score display
- Category scores
- Completion percentage
- Skill levels

### Step Progress
**When to use**: Multi-step process indicator
**Components**: Step circles, connecting lines, labels
**Visual**: Horizontal or vertical layout
**States**: Completed, current, upcoming

**Usage Examples**:
- Interview flow (Setup → Session → Results)
- Onboarding steps
- Configuration wizard
- Assessment flow

---

## Data Display Patterns

### Table
**When to use**: Structured data display
**Components**: Header, body, rows, cells
**Features**: Sorting, filtering, pagination
**Responsive**: Horizontal scroll or card view

**Usage Examples**:
- Session history table
- Question breakdown table
- Performance metrics table
- User data table

### List
**When to use**: Simple item display
**Components**: List items, icons, actions
**Visual**: Vertical stack with dividers
**Interactive**: Clickable items, hover states

**Usage Examples**:
- Session history list
- Category list
- Question list
- Notification list

### Grid
**When to use**: Card-based content display
**Components**: Grid items, gaps, responsive columns
**Visual**: Equal or masonry layout
**Responsive**: Column count changes by breakpoint

**Usage Examples**:
- Category grid
- Metric cards grid
- Session cards grid
- Feature grid

### Badge
**When to use**: Status indicators and labels
**Components**: Badge text, optional icon
**Visual**: Pill-shaped, color-coded
**Size**: Small (24px), medium (28px), large (32px)

**Usage Examples**:
- Category badges
- Status badges
- Mode badges
- Count badges

---

## Chart Patterns

### Line Chart
**When to use**: Trends over time
**Components**: Axes, lines, points, tooltips
**Features**: Zoom, pan, hover details
**Responsive**: Width adapts, height fixed

**Usage Examples**:
- Performance over time
- Score trends
- Practice frequency
- Improvement tracking

### Bar Chart
**When to use**: Category comparisons
**Components**: Bars, axes, labels, tooltips
**Features**: Sorting, filtering, grouping
**Responsive**: Horizontal scroll or stacked

**Usage Examples**:
- Category performance
- Score distribution
- Question difficulty
- Time analysis

### Radar Chart
**When to use**: Multi-dimensional comparison
**Components**: Axes, grid, data polygon, labels
**Features**: Multiple datasets, benchmarks
**Responsive**: Fixed aspect ratio

**Usage Examples**:
- Skill analysis
- Performance dimensions
- Strength/weakness visualization
- Comparison with benchmarks

### Pie/Donut Chart
**When to use**: Part-to-whole relationships
**Components**: Slices, legend, labels
**Features**: Explode slices, hover details
**Responsive**: Fixed size or responsive

**Usage Examples**:
- Category distribution
- Question type breakdown
- Time allocation
- Score composition

---

## Form Patterns

### Form Layout
**When to use**: Organized data entry
**Components**: Form groups, labels, inputs, actions
**Visual**: Vertical stack with consistent spacing
**Responsive**: Single column (mobile), multi-column (desktop)

**Usage Examples**:
- Interview setup form
- Profile settings form
- Configuration form
- Search/filter form

### Form Validation
**When to use**: Ensure data quality
**Components**: Error messages, success indicators
**Timing**: Real-time, on blur, on submit
**Visual**: Red borders for errors, green for success

**Usage Examples**:
- Required field validation
- Format validation (email, phone)
- Character limit validation
- Custom business rules

### Form Actions
**When to use**: Form submission and control
**Components**: Primary button, secondary button, cancel
**Position**: Right-aligned or centered
**States**: Loading, disabled, enabled

**Usage Examples**:
- Submit button
- Save draft button
- Cancel button
- Reset button

---

## Overlay Patterns

### Modal Overlay
**When to use**: Focus user attention
**Components**: Semi-transparent backdrop
**Visual**: Black with 60% opacity
**Animation**: Fade in (200ms)
**Close**: Click outside, Escape key

**Usage Examples**:
- Dialog modals
- Form modals
- Detail modals
- Confirmation modals

### Drawer/Sidebar
**When to use**: Slide-in content panels
**Components**: Panel, backdrop, close button
**Position**: Right (desktop), bottom (mobile)
**Animation**: Slide in (300ms)
**Size**: Fixed width (desktop), full width (mobile)

**Usage Examples**:
- Settings drawer
- Filter panel
- Detail drawer
- Navigation drawer

### Tooltip
**When to use**: Contextual information
**Components**: Tooltip content, arrow
**Position**: Top, bottom, left, right of trigger
**Trigger**: Hover, focus, click
**Delay**: 300ms (hover), instant (focus)

**Usage Examples**:
- Field descriptions
- Icon explanations
- Button actions
- Data point details

---

## Loading Patterns

### Spinner
**When to use**: Generic loading state
**Components**: Rotating circle
**Size**: 16px, 24px, 32px, 48px
**Animation**: 1s linear rotation
**Color**: Primary color or gray

**Usage Examples**:
- Button loading state
- Page loading
- Data fetching
- Action processing

### Skeleton Loader
**When to use**: Content placeholder
**Components**: Skeleton blocks matching content
**Animation**: Shimmer effect (1.5s)
**Visual**: Gray with lighter shimmer

**Usage Examples**:
- Card skeletons
- List item skeletons
- Table row skeletons
- Text block skeletons

### Progress Bar
**When to use**: Determinate loading
**Components**: Track, progress fill, percentage
**Animation**: Smooth fill transition
**Visual**: Gradient fill

**Usage Examples**:
- File upload progress
- Form submission progress
- Data processing progress
- Report generation progress

---

## Empty States

### Empty State Pattern
**When to use**: No content to display
**Components**: Illustration, message, action
**Visual**: Centered, generous spacing
**Tone**: Helpful, encouraging

**Usage Examples**:
- No interview sessions
- No resume uploaded
- No results available
- No data to display

### Error State Pattern
**When to use**: Error occurred
**Components**: Error icon, message, retry action
**Visual**: Error color scheme
**Tone**: Clear, actionable

**Usage Examples**:
- Network error
- Upload failed
- Session error
- Data load error

---

## Accessibility Patterns

### Focus Management
**When to use**: Keyboard navigation
**Components**: Focus indicators, focus traps
**Visual**: 2px outline, offset
**Behavior**: Logical tab order

**Usage Examples**:
- Modal focus trap
- Form focus management
- Skip links
- Focus restoration

### Screen Reader Support
**When to use**: Assistive technology
**Components**: ARIA labels, live regions, roles
**Behavior**: Semantic announcements
**Testing**: Screen reader testing

**Usage Examples**:
- Dynamic content updates
- Form validation errors
- Status announcements
- Component descriptions

### Keyboard Shortcuts
**When to use**: Power user efficiency
**Components**: Shortcut hints, global shortcuts
**Behavior**: Consistent patterns
**Documentation**: Help section

**Usage Examples**:
- Escape to close modals
- Enter to submit forms
- Arrow keys for navigation
- Ctrl/Cmd + K for search
