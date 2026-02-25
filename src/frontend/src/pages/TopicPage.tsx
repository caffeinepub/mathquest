import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useParams } from '@tanstack/react-router';
import { MathTopic, DifficultyLevel } from '../backend';
import { topicDisplayNames, topicIcons, difficultyColors } from '../utils/mathUtils';
import { sampleLessons } from '../data/sampleLessons';
import { useGetUserProgress } from '../hooks/useQueries';
import { ArrowLeft, CheckCircle2, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TopicPage() {
  const { topic } = useParams({ from: '/topic/$topic' });
  const navigate = useNavigate();
  const { data: userProgress } = useGetUserProgress();

  const topicLessons = sampleLessons.filter((lesson) => lesson.topic === topic);
  const Icon = topicIcons[topic as MathTopic];

  const completedLessonsMap = new Map(
    userProgress?.completedLessons.map(([id, score]) => [id, Number(score)]) || []
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/dashboard' })}
            className="mb-4 text-primary-foreground hover:bg-white/20"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
              <Icon className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold">
                {topicDisplayNames[topic as MathTopic]}
              </h1>
              <p className="text-primary-foreground/90 mt-1">
                {topicLessons.length} lessons available
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {topicLessons.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                No lessons available yet for this topic. Check back soon!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {topicLessons.map((lesson, index) => {
              const isCompleted = completedLessonsMap.has(lesson.id);
              const score = completedLessonsMap.get(lesson.id);

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className={cn(
                      'cursor-pointer transition-all hover:shadow-lg',
                      isCompleted && 'border-success'
                    )}
                    onClick={() => navigate({ to: '/lesson/$lessonId', params: { lessonId: lesson.id } })}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge
                              variant="outline"
                              className={difficultyColors[lesson.difficulty]}
                            >
                              {lesson.difficulty}
                            </Badge>
                            {isCompleted && (
                              <Badge variant="secondary" className="bg-success/20 text-success">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Completed
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-xl font-display">{lesson.title}</CardTitle>
                          <CardDescription className="mt-2">{lesson.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="text-sm text-muted-foreground">
                          {lesson.exercises.length} exercises
                        </div>
                        {isCompleted && score !== undefined && (
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                              <div
                                className="h-full bg-success rounded-full"
                                style={{
                                  width: `${(score / lesson.exercises.length) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-sm font-medium">
                              {score}/{lesson.exercises.length}
                            </span>
                          </div>
                        )}
                        <Button className="w-full" size="lg">
                          {isCompleted ? (
                            <>Review Lesson</>
                          ) : (
                            <>
                              Start Lesson
                              <Play className="ml-2 h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
