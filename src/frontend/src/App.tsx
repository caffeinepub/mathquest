import { Router, RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Brain } from 'lucide-react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetUserProgress } from './hooks/useQueries';
import { Dashboard } from './pages/Dashboard';
import { TopicPage } from './pages/TopicPage';
import { LessonPage } from './pages/LessonPage';
import { LessonCompletePage } from './pages/LessonCompletePage';
import { ProgressPage } from './pages/ProgressPage';
import { SubscriptionPage } from './pages/SubscriptionPage';
import { NotebookPage } from './pages/NotebookPage';
import { SettingsPage } from './pages/SettingsPage';
import { PaymentSuccessPage, PaymentCancelPage } from './pages/PaymentPages';
import { OnboardingFlow } from './pages/OnboardingFlow';

function LandingPage() {
  const { login, loginStatus } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <div className="p-6 rounded-3xl bg-gradient-to-br from-primary to-secondary">
              <Brain className="h-20 w-20 text-white" />
            </div>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            MathQuest
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
            Learn math like never before. Gamified lessons, instant feedback, and a learning path
            that adapts to you.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={login}
              size="lg"
              className="text-lg px-8 py-6 h-auto"
              disabled={loginStatus === 'logging-in'}
            >
              {loginStatus === 'logging-in' ? 'Connecting...' : 'Get Started Free'}
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-6 rounded-2xl bg-card border shadow-sm"
            >
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="text-xl font-display font-semibold mb-2">Gamified Learning</h3>
              <p className="text-muted-foreground">
                Earn XP, maintain streaks, collect badges, and level up as you master math concepts
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="p-6 rounded-2xl bg-card border shadow-sm"
            >
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-display font-semibold mb-2">Comprehensive Topics</h3>
              <p className="text-muted-foreground">
                From Pre-Algebra to Calculus, explore 11 math topics with structured lesson paths
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="p-6 rounded-2xl bg-card border shadow-sm"
            >
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-display font-semibold mb-2">Instant Feedback</h3>
              <p className="text-muted-foreground">
                Get immediate explanations and hints to help you understand every concept deeply
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026. Built with ❤️ using{' '}
          <a
            href="https://caffeine.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProgress, isLoading } = useGetUserProgress();

  if (isInitializing || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <LandingPage />;
  }

  if (userProgress && userProgress.learningGoals.length === 0) {
    return <OnboardingFlow />;
  }

  return <>{children}</>;
}

const rootRoute = createRootRoute({
  component: () => (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen">
        <RouterProvider router={router} />
      </div>
      <Toaster />
    </ThemeProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: () => (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  ),
});

const topicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/topic/$topic',
  component: () => (
    <AuthGuard>
      <TopicPage />
    </AuthGuard>
  ),
});

const lessonRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/lesson/$lessonId',
  component: () => (
    <AuthGuard>
      <LessonPage />
    </AuthGuard>
  ),
});

const lessonCompleteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/lesson-complete',
  component: () => (
    <AuthGuard>
      <LessonCompletePage />
    </AuthGuard>
  ),
});

const progressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/progress',
  component: () => (
    <AuthGuard>
      <ProgressPage />
    </AuthGuard>
  ),
});

const subscriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/subscription',
  component: () => (
    <AuthGuard>
      <SubscriptionPage />
    </AuthGuard>
  ),
});

const notebookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/notebook',
  component: () => (
    <AuthGuard>
      <NotebookPage />
    </AuthGuard>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: () => (
    <AuthGuard>
      <SettingsPage />
    </AuthGuard>
  ),
});

const paymentSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/payment-success',
  component: PaymentSuccessPage,
});

const paymentCancelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/payment-cancel',
  component: PaymentCancelPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  dashboardRoute,
  topicRoute,
  lessonRoute,
  lessonCompleteRoute,
  progressRoute,
  subscriptionRoute,
  notebookRoute,
  settingsRoute,
  paymentSuccessRoute,
  paymentCancelRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
