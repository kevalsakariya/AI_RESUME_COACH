# Interview Results Wireframe

## Screen Overview
**Purpose**: Display comprehensive interview performance analysis
**User Goal**: Understand strengths, weaknesses, and areas for improvement
**Key Actions**: Review scores, read feedback, download report, start new interview

## Layout Structure

### Header (Fixed)
- **Results Badge**: "Interview Complete" with celebration animation
- **Session Info**: Date, duration, role, mode
- **Actions**: 
  - Download PDF (primary action)
  - Share Results (secondary action)
  - Return to Dashboard (tertiary action)
- **Background**: Confetti animation on first load (subtle, professional)

### Hero Score Section
- **Overall Score Card**: Large, centered display
  - **Circular Progress**: Animated score (0-100) with gradient
  - **Score Label**: "Overall Performance"
  - **Performance Tier**: Excellent/Good/Average/Needs Improvement (color-coded)
  - **Comparison**: "Top 15% of similar candidates" (if applicable)
- **Quick Stats Row**: 4 key metrics
  - Questions Answered: X/Y
  - Average Response Time: X min
  - Strengths Count: X
  - Areas to Improve: X

### Main Content Area (Two-column layout)

#### Left Column - Detailed Analysis (60% width)

**Section 1: Performance Breakdown**
- **Category Scores**: Horizontal bar chart for each category
  - Technical: 85/100 (color-coded bar)
  - Behavioral: 72/100
  - Projects: 90/100
  - HR: 78/100
- **Score Distribution**: Small histogram showing score spread
- **Time Analysis**: Response time per question with benchmarks

**Section 2: Strengths & Weaknesses**
- **Strengths Panel** (green accent):
  - Top 3 strengths with icons
  - Evidence from interview (quotations)
  - Related skills from resume
- **Weaknesses Panel** (orange accent):
  - Top 3 areas for improvement
  - Specific examples from interview
  - Recommended resources/learning paths

**Section 3: Question-by-Question Review**
- **Accordion List**: Expandable question cards
  - **Question Summary**: Question text + category + difficulty
  - **User Answer**: Truncated preview with "Read More"
  - **AI Feedback**: Detailed feedback with score
  - **Key Points**: What was covered well
  - **Missing Points**: What could be improved
  - **Suggested Answer**: Model answer for comparison
  - **Action Items**: Specific improvement steps

#### Right Column - Insights & Actions (40% width)

**Section 1: Performance Radar** (Ultra-Pro mode)
- **Radar Chart**: Multi-dimensional performance visualization
  - Technical Knowledge
  - Communication Skills
  - Problem Solving
  - Cultural Fit
  - Leadership
  - Adaptability
- **Benchmark Comparison**: Overlay with industry averages

**Section 2: Improvement Roadmap**
- **Timeline View**: Suggested learning path
  - Week 1: Focus on weak areas
  - Week 2: Practice specific categories
  - Week 3: Full interview simulation
- **Resource Recommendations**: Curated links based on performance
- **Practice Suggestions**: Specific question types to practice

**Section 3: Interview History Comparison**
- **Trend Chart**: Performance over multiple sessions
- **Progress Indicators**: Improvement arrows with percentages
- **Streak Counter**: Consecutive practice days

### Footer Action Bar
- **Primary Action**: "Start New Interview" (large button)
- **Secondary Actions**: 
  - "Review Specific Questions"
  - "Download Detailed Report"
  - "Schedule Follow-up Session"
- **Social Sharing**: Share achievement on LinkedIn/Twitter

## Responsive Behavior

### Desktop (1920px+)
- Full two-column layout with generous spacing
- Radar chart visible in right column
- Maximum content width: 1200px centered

### Tablet (768px - 1024px)
- Stacked layout: Analysis top, Insights bottom
- Radar chart: Smaller version or modal
- Question accordion: Full width
- Reduced spacing between sections

### Mobile (< 768px)
- Single column layout
- Hero score: Compact version
- Performance breakdown: Vertical bar chart
- Radar chart: Tap to expand in modal
- Question review: Full-width cards
- Sticky footer with primary action
- Horizontal scroll for quick stats

## Interaction Patterns

### Score Animation
- **Initial Load**: Counter animates from 0 to final score (1.5s duration)
- **Circular Progress**: Stroke fills with gradient animation
- **Performance Tier**: Fade in with scale effect
- **Confetti**: Subtle particle animation (plays once)

### Section Transitions
- **Accordion Expand**: Smooth height transition (300ms)
- **Chart Animations**: Bars grow from left, radar chart draws clockwise
- **Scroll Reveal**: Sections fade in as user scrolls
- **Hover Effects**: Cards lift slightly with shadow increase

### Question Review
- **Expand**: Chevron rotates, content slides down
- **Feedback Highlight**: Key points pulse on first view
- **Comparison Mode**: Toggle between user answer and suggested answer
- **Action Items**: Clickable with checkmark completion

### Download Actions
- **PDF Generation**: Progress indicator with status updates
- **Share Modal**: Slide-up with social platform options
- **Email Report**: Form with recipient input

## Special Features

### Smart Mode Results
- **Real-time Feedback Summary**: Timeline of feedback during session
- **Adaptive Difficulty Analysis**: How questions adjusted to performance
- **Confidence Trends**: Confidence score over session duration

### Ultra-Pro Mode Results
- **Detailed Scoring Rubric**: Breakdown of scoring criteria
- **Industry Benchmarks**: Compare with similar roles/experience levels
- **Skill Gap Analysis**: Specific skill deficiencies with learning resources
- **Interview Simulation Score**: Predicted real interview performance

### Company-Specific Results
- **Culture Fit Analysis**: Alignment with company values
- **Role Readiness**: Preparedness for specific role requirements
- **Company-Specific Feedback**: Tailored to target company's interview style

## Accessibility Considerations
- Keyboard navigation for all interactive elements
- Screen reader announcements for score updates
- ARIA labels for charts and visual elements
- Focus management in accordion interactions
- High contrast mode for color-coded elements
- Reduced motion option for animations

## Export Options

### PDF Report
- **Professional Layout**: Branded header, clean typography
- **Executive Summary**: One-page overview
- **Detailed Analysis**: All sections with charts
- **Action Plan**: Printable improvement roadmap
- **Shareable Link**: Unique URL for sharing (optional)

### Data Export
- **JSON Export**: Raw data for further analysis
- **CSV Export**: Question-by-question breakdown
- **API Integration**: Webhook for HR systems (enterprise)

## Personalization Features
- **Learning Style Adaptation**: Adjust feedback format based on preferences
- **Goal Setting**: Set improvement targets for next session
- **Reminder System**: Schedule practice sessions
- **Achievement Badges**: Unlock badges for milestones
