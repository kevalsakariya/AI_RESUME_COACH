# Interview Session Wireframe

## Screen Overview
**Purpose**: Conduct the actual interview with AI-generated questions
**User Goal**: Answer interview questions and receive feedback
**Key Actions**: View questions, provide answers (text/voice), navigate between questions

## Layout Structure

### Header (Fixed)
- **Progress Bar**: Horizontal progress indicator (Question X of Y)
- **Timer**: Elapsed time display with pause/resume
- **Mode Indicator**: Current interview mode badge (Normal/Smart/Ultra-Pro)
- **Controls**: 
  - Settings (gear icon)
  - Exit interview (with confirmation modal)
  - Voice toggle (microphone icon with status)
- **Background**: Subtle gradient matching mode color scheme

### Main Content Area (Centered, max-width 1000px)

#### Question Display Section
- **Question Card**: Large, prominent card with elegant typography
  - **Question Number**: "Question 3 of 10"
  - **Category Badge**: Technical / HR / Behavioral (color-coded)
  - **Question Text**: Large, readable font with proper line height
  - **Difficulty Indicator**: Easy/Medium/Hard (visual scale)
  - **Time Suggestion**: "Recommended: 2-3 minutes"
  - **Context Panel** (Smart/Ultra-Pro modes):
    - Related skills from resume
    - Key points to cover
    - Example framework (STAR, etc.)

#### Answer Input Section
- **Input Area**: Large text area with character counter
  - Placeholder: "Type your answer here or use voice input..."
  - Auto-expand as user types
  - Rich text toolbar (basic formatting)
  - Word count and estimated reading time
- **Voice Input Panel** (expandable):
  - Microphone button with pulse animation when active
  - Real-time transcription display
  - Language selector
  - Voice settings (speed, accuracy)
- **Quick Actions**:
  - "Save Draft" button
  - "Clear Answer" button
  - "Skip Question" button (with confirmation)

#### Feedback Section (Smart/Ultra-Pro modes)
- **Real-time Feedback Panel** (slides in from right):
  - **Confidence Score**: Circular progress indicator
  - **Key Points Covered**: Checklist with checkmarks
  - **Missing Points**: Suggestions for improvement
  - **Tone Analysis**: Professional/Concise/Detailed
  - **Length Assessment**: Too short/ideal/too long

### Navigation Footer
- **Previous Button**: "← Previous" (disabled on first question)
- **Question Navigator**: Horizontal scrollable question dots
  - Current question highlighted
  - Answered questions marked with checkmark
  - Unanswered questions dimmed
  - Click to jump to question
- **Next Button**: "Next →" (primary action)
- **Submit Button**: "Submit Interview" (appears on last question)

## Responsive Behavior

### Desktop (1920px+)
- Question card centered with generous margins
- Feedback panel visible on right side (30% width)
- Voice panel expanded by default
- Maximum content width: 1000px

### Tablet (768px - 1024px)
- Feedback panel: Slide-in drawer from right
- Voice panel: Collapsible
- Question navigator: Reduced spacing
- Single column layout

### Mobile (< 768px)
- Stacked layout with full-width cards
- Feedback panel: Bottom sheet (slide up)
- Voice panel: Modal overlay
- Question navigator: Compact dots
- Sticky footer with navigation
- Hide timer in header, show in expanded state

## Interaction Patterns

### Question Transitions
- **Next Question**: Slide from right with fade
- **Previous Question**: Slide from left with fade
- **Jump to Question**: Fade transition with progress update
- **Animation Duration**: 300ms with easing

### Voice Input
- **Activate**: Microphone icon animates with pulse
- **Listening**: Waveform visualization
- **Processing**: Spinner with "Transcribing..." text
- **Complete**: Text appears in input area with highlight animation
- **Error**: Shake animation with error message

### Feedback Display
- **Real-time Updates**: Subtle fade-in for new feedback
- **Score Animation**: Circular progress fills from 0 to score
- **Checklist Items**: Staggered fade-in with checkmark animation
- **Panel Slide**: Smooth slide-in from right (desktop) or bottom (mobile)

### Navigation States
- **Answered**: Question dot turns green with checkmark
- **Current**: Question dot enlarged with pulse
- **Unanswered**: Question dot dimmed
- **Skipped**: Question dot with warning icon

## Special Features

### Smart Mode Enhancements
- **Adaptive Difficulty**: Questions adjust based on previous answers
- **Hint System**: "Need help?" button reveals subtle hints
- **Follow-up Questions**: Dynamic follow-ups based on answer quality

### Ultra-Pro Mode Enhancements
- **Detailed Scoring**: Multi-dimensional score breakdown
- **Comparison Metrics**: Compare with industry benchmarks
- **Strength/Weakness Analysis**: Visual radar chart
- **Improvement Suggestions**: Specific, actionable feedback

### Voice Mode
- **Voice-First Interface**: Minimal UI, focus on conversation
- **Natural Language Processing**: Understand context and intent
- **Pause/Resume**: Voice commands to control session
- **Transcript View**: Full session transcript available

## Accessibility Considerations
- Keyboard navigation for all controls
- Screen reader announcements for question changes
- ARIA live regions for real-time feedback
- Focus management during transitions
- High contrast mode support
- Reduced motion option for animations

## Error States
- **Voice Recognition Failure**: Retry option with fallback to text
- **Network Error**: Auto-save draft, retry connection
- **Session Timeout**: Warning before auto-save
- **Validation Errors**: Clear inline messages

## Progress Persistence
- Auto-save answers every 30 seconds
- Local storage backup
- Resume capability after interruption
- Draft indicator on question navigator
