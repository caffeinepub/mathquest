import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useParams } from '@tanstack/react-router';
import { ExerciseType } from '../backend';
import { sampleLessons } from '../data/sampleLessons';
import { useGetUserProgress, useUpdateUserProgress } from '../hooks/useQueries';
import { MathText } from '../components/MathRenderer';
import { HeartsDisplay } from '../components/GamificationUI';
import { ArrowLeft, Check, X, Lightbulb, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';

export function LessonPage() {
  const { lessonId } = useParams({ from: '/lesson/$lessonId' });
  const navigate = useNavigate();
  const { data: userProgress } = useGetUserProgress();
  const updateProgress = useUpdateUserProgress();

  const lesson = sampleLessons.find((l) => l.id === lessonId);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(Number(userProgress?.hearts || 5));
  const [showConcept, setShowConcept] = useState(true);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    if (userProgress) {
      setHearts(Number(userProgress.hearts));
    }
  }, [userProgress]);

  useEffect(() => {
    const exercise = lesson?.exercises[currentExerciseIndex];
    if (exercise?.exerciseType === ExerciseType.timedChallenge && !showConcept && !showFeedback) {
      setTimeLeft(30); // 30 seconds for timed challenges
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === null || prev <= 0) {
            clearInterval(timer);
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [currentExerciseIndex, showConcept, showFeedback]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Lesson not found</p>
            <Button onClick={() => navigate({ to: '/dashboard' })} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentExercise = lesson.exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / lesson.exercises.length) * 100;
  const isLastExercise = currentExerciseIndex === lesson.exercises.length - 1;

  const handleSubmit = () => {
    if (!userAnswer.trim() && currentExercise.exerciseType !== ExerciseType.timedChallenge) {
      toast.error('Please enter an answer');
      return;
    }

    const correct =
      userAnswer.trim().toLowerCase() === currentExercise.correctAnswer.toLowerCase();
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4568dc', '#52c7d8', '#ff7979'],
      });
    } else {
      setHearts((prev) => Math.max(0, prev - 1));
    }
  };

  const handleNext = async () => {
    if (isLastExercise) {
      // Lesson complete
      if (!userProgress) return;

      const xpEarned = score * 20; // 20 XP per correct answer
      const existingScore = userProgress.completedLessons.find(([id]) => id === lessonId);
      const newCompletedLessons = existingScore
        ? userProgress.completedLessons.map(([id, s]) =>
            id === lessonId ? [id, BigInt(Math.max(Number(s), score))] : [id, s]
          )
        : [...userProgress.completedLessons, [lessonId, BigInt(score)]];

      // Award badges
      const newBadges = [...userProgress.badges];
      if (userProgress.badges.length === 0 && !existingScore) {
        newBadges.push('first_lesson');
      }
      if (score === lesson.exercises.length) {
        newBadges.push('perfect_lesson');
      }

      try {
        await updateProgress.mutateAsync({
          ...userProgress,
          xp: userProgress.xp + BigInt(xpEarned),
          hearts: BigInt(hearts),
          completedLessons: newCompletedLessons as [string, bigint][],
          badges: Array.from(new Set(newBadges)),
          lastActivity: BigInt(Date.now() * 1000000),
        });

        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 },
        });

        toast.success(`Lesson complete! +${xpEarned} XP`);
        navigate({ to: '/lesson-complete', search: { lessonId, score, total: lesson.exercises.length } });
      } catch (error) {
        toast.error('Failed to save progress');
      }
    } else {
      setCurrentExerciseIndex((prev) => prev + 1);
      setUserAnswer('');
      setShowFeedback(false);
      setIsCorrect(false);
      setTimeLeft(null);
    }
  };

  const startLesson = () => {
    setShowConcept(false);
  };

  if (showConcept) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-3xl"
        >
          <Card>
            <CardHeader>
              <Button
                variant="ghost"
                onClick={() => navigate({ to: '/dashboard' })}
                className="mb-2 w-fit"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              <CardTitle className="text-2xl font-display">{lesson.title}</CardTitle>
              <CardDescription>{lesson.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-primary/5 rounded-lg p-6 border border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold text-lg">Concept Overview</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {lesson.conceptExplanation}
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="text-sm">
                  <span className="font-medium">{lesson.exercises.length}</span> exercises
                </div>
                <HeartsDisplay current={hearts} max={5} />
              </div>

              <Button onClick={startLesson} size="lg" className="w-full">
                Start Lesson
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <Button variant="ghost" size="sm" onClick={() => navigate({ to: '/dashboard' })}>
              <X className="h-4 w-4" />
            </Button>
            <HeartsDisplay current={hearts} max={5} />
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between items-center mt-2">
            <p className="text-sm text-muted-foreground">
              Question {currentExerciseIndex + 1} of {lesson.exercises.length}
            </p>
            {timeLeft !== null && (
              <Badge variant={timeLeft < 10 ? 'destructive' : 'secondary'}>
                {timeLeft}s
              </Badge>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentExerciseIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardHeader>
                <Badge variant="outline" className="w-fit mb-2">
                  {currentExercise.exerciseType.replace(/([A-Z])/g, ' $1').trim()}
                </Badge>
                <CardTitle className="text-xl">
                  <MathText text={currentExercise.question} />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Exercise Input */}
                {currentExercise.exerciseType === ExerciseType.multipleChoice ? (
                  <div className="grid grid-cols-1 gap-3">
                    {currentExercise.possibleAnswers.map((answer, idx) => (
                      <Button
                        key={idx}
                        variant={userAnswer === answer ? 'default' : 'outline'}
                        className="justify-start text-left h-auto py-4 px-6"
                        onClick={() => setUserAnswer(answer)}
                        disabled={showFeedback}
                      >
                        <span className="mr-3 font-bold">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <MathText text={answer} />
                      </Button>
                    ))}
                  </div>
                ) : (
                  <Input
                    type="text"
                    placeholder="Your answer..."
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !showFeedback && handleSubmit()}
                    disabled={showFeedback}
                    className="text-lg"
                    autoFocus
                  />
                )}

                {/* Feedback */}
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'p-6 rounded-lg border-2',
                      isCorrect
                        ? 'bg-success/10 border-success'
                        : 'bg-destructive/10 border-destructive'
                    )}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {isCorrect ? (
                        <>
                          <Check className="h-5 w-5 text-success" />
                          <span className="font-semibold text-success">Correct!</span>
                        </>
                      ) : (
                        <>
                          <X className="h-5 w-5 text-destructive" />
                          <span className="font-semibold text-destructive">Not quite</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed">{currentExercise.explanation}</p>
                    {!isCorrect && (
                      <p className="text-sm font-medium mt-2">
                        Correct answer: <MathText text={currentExercise.correctAnswer} />
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Action Button */}
                {!showFeedback ? (
                  <Button onClick={handleSubmit} size="lg" className="w-full">
                    Check Answer
                  </Button>
                ) : (
                  <Button onClick={handleNext} size="lg" className="w-full">
                    {isLastExercise ? (
                      <>
                        Complete Lesson
                        <Trophy className="ml-2 h-4 w-4" />
                      </>
                    ) : (
                      'Next Question'
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
