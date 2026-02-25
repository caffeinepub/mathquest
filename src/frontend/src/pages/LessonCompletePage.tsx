import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Trophy, Star, Target } from 'lucide-react';
import { sampleLessons } from '../data/sampleLessons';

export function LessonCompletePage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/lesson-complete' });
  const { lessonId, score, total } = search as { lessonId: string; score: number; total: number };

  const lesson = sampleLessons.find((l) => l.id === lessonId);
  const percentage = Math.round((score / total) * 100);
  const xpEarned = score * 20;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="w-full max-w-2xl"
      >
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-primary via-secondary to-accent p-8 text-primary-foreground text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <Trophy className="h-20 w-20 mx-auto mb-4" />
            </motion.div>
            <h1 className="text-3xl font-display font-bold mb-2">Lesson Complete!</h1>
            <p className="text-primary-foreground/90">{lesson?.title}</p>
          </div>

          <CardContent className="p-8 space-y-6">
            {/* Score Display */}
            <div className="grid grid-cols-3 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="bg-primary/10 rounded-2xl p-6 mb-2">
                  <Target className="h-8 w-8 text-primary mx-auto" />
                </div>
                <div className="text-2xl font-display font-bold text-primary">{percentage}%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="bg-secondary/10 rounded-2xl p-6 mb-2">
                  <Star className="h-8 w-8 text-secondary mx-auto" />
                </div>
                <div className="text-2xl font-display font-bold text-secondary">
                  {score}/{total}
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <div className="bg-accent/10 rounded-2xl p-6 mb-2">
                  <Trophy className="h-8 w-8 text-accent mx-auto" />
                </div>
                <div className="text-2xl font-display font-bold text-accent">+{xpEarned}</div>
                <div className="text-sm text-muted-foreground">XP Earned</div>
              </motion.div>
            </div>

            {/* Performance Message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-center p-6 bg-muted/50 rounded-xl"
            >
              {percentage === 100 ? (
                <p className="text-lg font-medium">
                  🎉 Perfect score! You're a math master!
                </p>
              ) : percentage >= 80 ? (
                <p className="text-lg font-medium">
                  ⭐ Great job! You're making excellent progress!
                </p>
              ) : percentage >= 60 ? (
                <p className="text-lg font-medium">
                  👍 Good effort! Keep practicing to improve!
                </p>
              ) : (
                <p className="text-lg font-medium">
                  💪 Don't give up! Review the concepts and try again!
                </p>
              )}
            </motion.div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" onClick={() => navigate({ to: '/dashboard' })} size="lg">
                Dashboard
              </Button>
              <Button
                onClick={() =>
                  navigate({ to: '/lesson/$lessonId', params: { lessonId } })
                }
                size="lg"
              >
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
