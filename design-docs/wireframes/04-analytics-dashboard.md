# Analytics Dashboard Wireframe

## Screen Overview
**Purpose**: Track interview performance over time and identify trends
**User Goal**: Monitor progress, compare sessions, and identify improvement areas
**Key Actions**: View charts, filter data, export reports, set goals

## Layout Structure

### Header (Fixed)
- **Dashboard Title**: "Performance Analytics"
- **Date Range Picker**: Custom dropdown with presets (7 days, 30 days, 90 days, custom)
- **User Profile**: Avatar with settings dropdown
- **Notifications**: Bell icon with badge count
- **Background**: Glassmorphism with subtle gradient

### Sidebar Navigation (Collapsible)
- **Dashboard Overview**: Active state
- **Session History**: List of all interviews
- **Skill Analysis**: Deep dive into specific skills
- **Goal Tracking**: Progress toward targets
- **Comparisons**: Benchmark against others
- **Reports**: Generate custom reports
- **Settings**: Preferences and configurations

### Main Content Area

#### Hero Metrics Row
- **4 Key Metric Cards** (equal width):
  - **Total Interviews**: Number with trend indicator (↑ 12%)
  - **Average Score**: Current score with trend (↑ 5.2)
  - **Practice Streak**: Days with fire icon
  - **Time Invested**: Total hours with breakdown
- **Card Design**: 
  - Icon with colored background
  - Large metric number
  - Trend indicator with arrow
  - Mini sparkline chart

#### Performance Overview Section
- **Main Chart**: Large line/area chart showing score over time
  - Multiple lines: Overall, Technical, Behavioral
  - Interactive tooltips on hover
  - Zoom capability
  - Annotate specific sessions
- **Chart Controls**: 
  - Time range selector
  - Metric toggle (checkboxes)
  - Compare with benchmark toggle
- **Summary Cards**: Below chart
  - Best performance: Date and score
  - Most improved category: +X% growth
  - Areas needing focus: Top 3 weak areas

#### Category Breakdown Grid
- **6 Category Cards** (2x3 grid):
  - Technical, Behavioral, Projects, HR, DSA, System Design
  - Each card contains:
    - Category icon and name
    - Average score with trend
    - Mini bar chart (last 5 sessions)
    - Question count
    - "View Details" button
- **Card Interactions**: Hover lifts card, click expands to detailed view

#### Session Timeline
- **Vertical Timeline**: Recent interviews with visual indicators
  - Date and time
  - Role and company (if applicable)
  - Overall score with color coding
  - Mode badge (Normal/Smart/Ultra-Pro)
  - Duration
  - Expandable: Click to see question breakdown
- **Timeline Filters**: Filter by mode, role, score range
- **Load More**: Button at bottom for pagination

#### Skill Radar & Progress
- **Left Panel - Current Skills**: 
  - Radar chart showing current skill levels
  - Comparison with previous month
  - Skill labels with scores
- **Right Panel - Progress Goals**:
  - Goal progress bars (circular or linear)
  - Target vs current achievement
  - Time remaining to goal
  - "Adjust Goal" button

## Responsive Behavior

### Desktop (1920px+)
- Full sidebar visible (250px width)
- Hero metrics row with generous spacing
- Charts at full width with detailed tooltips
- Category grid: 3 columns, 2 rows
- Maximum content width: 1400px

### Tablet (768px - 1024px)
- Collapsible sidebar (hamburger menu)
- Hero metrics: 2x2 grid
- Charts: Responsive width
- Category grid: 2 columns, 3 rows
- Timeline: Compact version

### Mobile (< 768px)
- Hidden sidebar (bottom navigation bar)
- Hero metrics: Horizontal scroll or stacked
- Charts: Full width with simplified tooltips
- Category grid: 2 columns with horizontal scroll
- Timeline: Card-based layout
- Sticky bottom navigation

## Interaction Patterns

### Chart Interactions
- **Hover**: Detailed tooltip with session info
- **Click**: Drill down to session details
- **Zoom**: Pinch to zoom on touch devices
- **Filter**: Click legend items to show/hide
- **Export**: Download chart as image/PNG

### Card Interactions
- **Hover**: Subtle lift with shadow increase
- **Click**: Expand to detailed view (modal or slide-in)
- **Long Press**: Context menu (mobile)
- **Swipe**: Quick actions (archive, share, delete)

### Timeline Interactions
- **Expand**: Chevron rotation, smooth height transition
- **Filter**: Real-time filtering with animation
- **Load More**: Spinner then append new items
- **Infinite Scroll**: Auto-load as user scrolls

### Sidebar Navigation
- **Collapse**: Smooth width transition with icon rotation
- **Mobile**: Slide-in from left with overlay
- **Active State**: Highlighted with accent color
- **Hover**: Background color change

## Special Features

### AI-Powered Insights
- **Insight Cards**: AI-generated insights based on data
  - "You've improved 15% in technical questions this month"
  - "Consider practicing more behavioral questions"
  - "Your response time has decreased by 20%"
- **Trend Detection**: Automatic identification of patterns
- **Anomaly Detection**: Flag unusual performance dips
- **Recommendation Engine**: Suggest next practice areas

### Goal Setting
- **Smart Goals**: AI-recommended targets based on history
- **Custom Goals**: User-defined targets with deadlines
- **Progress Tracking**: Visual progress indicators
- **Achievement Notifications**: Celebrate goal completion
- **Goal Templates**: Pre-set goals for common scenarios

### Benchmarking
- **Peer Comparison**: Compare with similar candidates (anonymized)
- **Industry Standards**: Compare with role benchmarks
- **Percentile Rankings**: See where you stand
- **Company Benchmarks**: Compare with target company requirements

### Social Features (Optional)
- **Leaderboards**: Anonymous ranking by role/experience
- **Achievement Sharing**: Share milestones on social media
- **Study Groups**: Create or join practice groups
- **Challenge Friends**: Invite friends to compete

## Data Visualization Types

### Charts Used
- **Line/Area Charts**: Performance over time
- **Bar Charts**: Category comparisons
- **Radar Charts**: Multi-dimensional skills
- **Pie/Donut Charts**: Category distribution
- **Heat Maps**: Question difficulty vs performance
- **Scatter Plots**: Time vs score correlation
- **Box Plots**: Score distribution analysis

### Color Coding
- **Excellent**: Green (80-100)
- **Good**: Blue (60-79)
- **Average**: Yellow (40-59)
- **Needs Improvement**: Red (0-39)
- **Trend Up**: Green arrow
- **Trend Down**: Red arrow
- **Neutral**: Gray arrow

## Export & Reporting

### Report Generation
- **Custom Reports**: Select date range, metrics, categories
- **Scheduled Reports**: Auto-generate and email weekly/monthly
- **Report Templates**: Pre-formatted reports for common needs
- **Export Formats**: PDF, Excel, CSV, JSON

### Sharing Options
- **Public Link**: Shareable dashboard view (read-only)
- **Embed Code**: Embed charts in external sites
- **API Access**: Programmatic data access
- **Integration**: Connect with HR systems (enterprise)

## Accessibility Considerations
- Keyboard navigation for all charts and controls
- Screen reader descriptions for visual elements
- ARIA labels for interactive components
- High contrast mode support
- Color-blind friendly palettes
- Reduced motion option for animations
- Focus indicators visible

## Privacy & Security
- **Data Anonymization**: Option to anonymize data for comparisons
- **Data Retention**: User-controlled data retention policies
- **Export/Delete**: Full data export and deletion options
- **Privacy Controls**: Granular privacy settings for sharing
- **Audit Log**: Track data access and changes

## Personalization
- **Dashboard Customization**: Drag-and-drop widget arrangement
- **Metric Selection**: Choose which metrics to display
- **Theme Options**: Light/dark mode, accent colors
- **Notification Preferences**: Custom alert settings
- **Widget Library**: Add/remove dashboard widgets
