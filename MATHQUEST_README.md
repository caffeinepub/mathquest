# MathQuest - Gamified Math Learning Platform

A full-stack math education application inspired by Duolingo's engagement model. Built with React, TypeScript, Internet Computer (ICP), and Motoko backend.

## Features Implemented

### Core Features
- **Gamification System**: XP points, levels, streaks, hearts (lives), badges
- **11 Math Topics**: Pre-Algebra through Linear Algebra
- **Interactive Lessons**: Multiple exercise types (multiple choice, fill-in-blank, step-by-step, timed challenges)
- **Progress Tracking**: Topic mastery, accuracy stats, learning goals
- **Subscription Tiers**: Free, Plus ($4.99/mo), Pro ($9.99/mo)
- **Math Rendering**: Beautiful equation display using KaTeX
- **Dark Mode**: Full light/dark theme support
- **Mobile Responsive**: Touch-friendly UI with bottom navigation

### User Flow
1. **Landing Page**: Beautiful animated landing with get started button
2. **Login**: Internet Identity authentication
3. **Onboarding**: Goal selection and optional placement quiz
4. **Dashboard**: Skill tree with 11 topics, problem of the day, quick stats
5. **Topic View**: List of lessons with progress indicators
6. **Lesson**: Interactive exercises with immediate feedback
7. **Lesson Complete**: Results, XP earned, accuracy percentage
8. **Progress**: Topic mastery charts, badges, overall stats
9. **Subscription**: Tier comparison and Stripe checkout

## Tech Stack

### Frontend
- React 19 + TypeScript
- TanStack Router for navigation
- TanStack Query for state management
- Framer Motion for animations
- KaTeX for math rendering
- canvas-confetti for celebrations
- shadcn/ui + Radix UI components
- Tailwind CSS with custom OKLCH color system
- next-themes for dark mode

### Backend (ICP/Motoko)
- User progress tracking
- Lesson management
- Authorization system
- Stripe integration for payments

## Design System

### Colors (OKLCH)
- Primary: Deep Ocean Blue (0.45 0.15 240)
- Secondary: Energetic Teal (0.65 0.12 200)
- Accent: Vibrant Coral (0.70 0.18 25)
- Success: Bright Green (0.70 0.15 140)
- Warning: Warm Amber (0.75 0.12 70)

### Typography
- Display: Space Grotesk (geometric, modern)
- Body: Inter (legibility-focused)
- Math: KaTeX default fonts

### Signature Design Element
Liquid progress bars with animated gradient shimmer - making XP gain feel like filling up energy instead of boring rectangles.

## Project Structure

```
src/frontend/src/
├── components/
│   ├── ui/              # shadcn components (read-only)
│   ├── GamificationUI.tsx
│   ├── MathRenderer.tsx
│   └── BottomNav.tsx
├── pages/
│   ├── Dashboard.tsx
│   ├── TopicPage.tsx
│   ├── LessonPage.tsx
│   ├── LessonCompletePage.tsx
│   ├── ProgressPage.tsx
│   ├── SubscriptionPage.tsx
│   ├── NotebookPage.tsx
│   ├── SettingsPage.tsx
│   ├── OnboardingFlow.tsx
│   └── PaymentPages.tsx
├── hooks/
│   ├── useActor.ts
│   ├── useInternetIdentity.ts
│   └── useQueries.ts
├── utils/
│   └── mathUtils.ts
├── data/
│   └── sampleLessons.ts
├── App.tsx
└── backend.d.ts
```

## Sample Data

Three Pre-Algebra lessons included:
1. Introduction to Integers (5 exercises, beginner)
2. Order of Operations (4 exercises, beginner)
3. Introduction to Variables (4 exercises, intermediate)

## Running the App

```bash
# Install dependencies
pnpm install

# Start development server
cd src/frontend
pnpm start

# Run checks
pnpm typescript-check
pnpm lint
pnpm build:skip-bindings
```

## Design Highlights

- **No Generic AI Aesthetics**: Avoided purple gradients, Inter-only fonts, uniform radii
- **Custom Animations**: Confetti celebrations, shimmer effects, spring physics
- **Accessibility**: AA+ contrast ratios, keyboard navigation, semantic HTML
- **Mobile-First**: Touch targets >=44px, bottom navigation, responsive grid
- **Empty States**: Helpful messages for notebook, no lessons yet
- **Loading States**: Contextual spinners with messages
- **Error Handling**: Toast notifications for all operations

## Next Steps

- Add more lesson content for all 11 topics
- AI hints system (OpenAI integration)
- Global and friends leaderboards
- Offline mode (PWA)
- Parent/Teacher dashboard (Pro tier)
- Video explanations
- Custom quiz generation

Built with love using caffeine.ai

© 2026 MathQuest
