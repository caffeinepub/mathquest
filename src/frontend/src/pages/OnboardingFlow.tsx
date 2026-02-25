import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Brain, Target, Zap } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useUpdateUserProgress, useGetUserProgress } from '../hooks/useQueries';
import { toast } from 'sonner';

const learningGoals = [
  'Pass Pre-Algebra',
  'Master Algebra I',
  'Prepare for Calculus',
  'Review Geometry',
  'Learn Statistics',
  'Improve Math Skills',
  'Help my child with homework',
  'Challenge myself',
];

export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [quizAnswer, setQuizAnswer] = useState('');
  const navigate = useNavigate();
  const updateProgress = useUpdateUserProgress();
  const { data: userProgress } = useGetUserProgress();

  const handleGoalSubmit = () => {
    const goal = selectedGoal === 'custom' ? customGoal : selectedGoal;
    if (!goal) {
      toast.error('Please select or enter a learning goal');
      return;
    }
    setStep(1);
  };

  const handleSkipQuiz = async () => {
    if (!userProgress) return;
    const goal = selectedGoal === 'custom' ? customGoal : selectedGoal;
    try {
      await updateProgress.mutateAsync({
        ...userProgress,
        learningGoals: [goal],
        placementQuizResults: 0n,
      });
      toast.success('Welcome to MathQuest!');
      navigate({ to: '/dashboard' });
    } catch (error) {
      toast.error('Failed to save progress');
    }
  };

  const handleQuizSubmit = async () => {
    if (!userProgress) return;
    const goal = selectedGoal === 'custom' ? customGoal : selectedGoal;
    // Simple quiz scoring (in real app, this would be more sophisticated)
    const score = quizAnswer === '11' ? 1n : 0n;

    try {
      await updateProgress.mutateAsync({
        ...userProgress,
        learningGoals: [goal],
        placementQuizResults: score,
        xp: score * 100n, // Bonus XP for taking quiz
      });
      toast.success(
        score > 0n ? 'Great job! Starting at beginner level.' : 'Starting at beginner level.'
      );
      navigate({ to: '/dashboard' });
    } catch (error) {
      toast.error('Failed to save progress');
    }
  };

  if (step === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Brain className="h-16 w-16 text-primary" />
              </div>
              <CardTitle className="text-3xl font-display">Welcome to MathQuest!</CardTitle>
              <CardDescription className="text-base mt-2">
                Let's personalize your learning journey
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Target className="h-5 w-5 text-secondary" />
                  <Label className="text-base font-semibold">What's your learning goal?</Label>
                </div>
                <RadioGroup value={selectedGoal} onValueChange={setSelectedGoal}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {learningGoals.map((goal) => (
                      <div
                        key={goal}
                        className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => setSelectedGoal(goal)}
                      >
                        <RadioGroupItem value={goal} id={goal} />
                        <Label htmlFor={goal} className="cursor-pointer flex-1">
                          {goal}
                        </Label>
                      </div>
                    ))}
                    <div
                      className="flex items-center space-x-2 border rounded-lg p-3 hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => setSelectedGoal('custom')}
                    >
                      <RadioGroupItem value="custom" id="custom" />
                      <Label htmlFor="custom" className="cursor-pointer">
                        Custom goal
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {selectedGoal === 'custom' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <Input
                    placeholder="Enter your custom goal..."
                    value={customGoal}
                    onChange={(e) => setCustomGoal(e.target.value)}
                    className="w-full"
                  />
                </motion.div>
              )}

              <Button onClick={handleGoalSubmit} className="w-full" size="lg">
                Continue
                <Zap className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-display">Quick Placement Check</CardTitle>
            <CardDescription>
              Optional: Answer this question to help us find your starting point
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-6">
              <p className="text-lg font-medium mb-4">What is 3 + 4 × 2?</p>
              <Input
                type="number"
                placeholder="Your answer..."
                value={quizAnswer}
                onChange={(e) => setQuizAnswer(e.target.value)}
                className="text-lg"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={handleSkipQuiz} variant="outline" className="flex-1" size="lg">
                Skip Quiz
              </Button>
              <Button
                onClick={handleQuizSubmit}
                className="flex-1"
                size="lg"
                disabled={!quizAnswer}
              >
                Submit Answer
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
