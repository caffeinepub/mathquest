# MathQuest

## Current State

This is a new project with a fresh Caffeine workspace containing only the default frontend and backend scaffolding.

## Requested Changes (Diff)

### Add

**Backend:**
- User authentication and profile management system
- User progress tracking (XP, level, streaks, badges, hearts/lives)
- Math topic/course structure with 11 learning paths (Pre-Algebra, Algebra I, Algebra II, Geometry, Trigonometry, Pre-Calculus, Calculus, Literal Algebra, Statistics & Probability, Linear Algebra, Financial Math)
- Lesson management with multiple exercise types (multiple choice, fill-in-the-blank, drag-and-drop components, step-by-step walkthroughs)
- Gamification system (daily streaks, streak freeze items, badges, achievements, leaderboard)
- Subscription tier management (Free, Plus $4.99/month, Pro $9.99/month)
- User notebook/bookmarking system for saving concepts
- Mistake review tracking per session
- Payment integration with Stripe

**Frontend:**
- Onboarding flow with goal setting and placement quiz option
- Visual skill tree/path map for each math topic showing beginner → intermediate → advanced progression
- Lesson interface supporting multiple exercise types with math equation rendering (KaTeX)
- Gamification UI (XP bar, streak counter, hearts display, badge showcase, leaderboard)
- Progress dashboard with visual charts showing mastery per topic
- Notebook feature for saving notes and bookmarked concepts
- Mistake review screen after each session
- Subscription management and payment flow
- Bright, clean design with math/science aesthetic (deep blues, greens, whites)
- Celebratory animations on correct answers

### Modify

No existing features to modify (new project).

### Remove

No features to remove (new project).

## Implementation Plan

1. **Select Caffeine Components:**
   - Authorization (for user management and role-based access)
   - Stripe (for subscription payments)

2. **Backend (Motoko):**
   - User profile with authentication integration
   - Progress tracking system (XP, level, current streak, longest streak, total hearts, badges earned)
   - Course structure with 11 math topics, each containing multiple lessons organized by difficulty
   - Lesson content storage with exercise data (questions, answers, explanations)
   - Gamification logic (calculate XP gains, level progression, streak management, badge unlocking)
   - Subscription tier enforcement (Free: limited daily lessons & hearts, Plus: unlimited, Pro: includes teacher features)
   - User session tracking for mistake reviews
   - Notebook/bookmark storage per user
   - Leaderboard ranking system (weekly and all-time)
   - Streak freeze item inventory management

3. **Frontend (React + TypeScript):**
   - Onboarding wizard: welcome screen → goal selection → optional placement quiz → track selection
   - Home screen with skill tree visualization showing all 11 math topics with locked/unlocked states
   - Lesson player component supporting:
     - Multiple choice questions
     - Fill-in-the-blank with equation input
     - Drag-and-drop equation building interface
     - Step-by-step problem walkthroughs
     - Timer for challenge modes
     - Concept explanation cards
   - Gamification header showing XP progress bar, current streak with fire icon, hearts remaining
   - Progress dashboard with charts using recharts or similar library
   - Badge collection display with unlock animations
   - Leaderboard view (friends and global tabs)
   - Notebook page with saved notes and bookmarked concepts
   - Mistake review modal after session completion
   - Subscription upgrade modal and Stripe payment integration
   - Settings page with subscription management, dark mode toggle, accessibility options
   - Celebratory animations using Framer Motion (confetti, level-up effects)
   - KaTeX integration for rendering mathematical equations throughout the app

## UX Notes

- **First-time users** land on an engaging onboarding flow that asks about their math level and goals, making them feel the app is personalized
- **Skill tree visualization** provides clear progression path and motivates users to unlock new topics
- **Daily streaks** create habit formation with visible streak counters and loss warnings
- **Hearts/lives system** (Free tier) creates tension but not frustration, with clear upgrade path
- **Immediate feedback** on answers with explanations helps learning
- **Celebratory moments** (level-ups, badge unlocks, streak milestones) trigger dopamine and encourage return
- **Progress dashboard** provides sense of accomplishment and identifies weak areas
- **Leaderboard** adds social/competitive element for motivated learners
- **Clean, readable math rendering** ensures equations are never confusing or pixelated
- **Responsive design** works on mobile, tablet, and desktop for learning anywhere
- **Subscription model** clearly communicates value of paid tiers without aggressive upselling
