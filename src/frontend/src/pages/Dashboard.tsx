import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { XPBar, StreakDisplay, HeartsDisplay } from '../components/GamificationUI';
import { useGetUserProgress } from '../hooks/useQueries';
import { MathTopic } from '../backend';
import { topicDisplayNames, topicIcons, topicDescriptions, calculateLevel } from '../utils/mathUtils';
import { useNavigate } from '@tanstack/react-router';
import { Lock, Trophy, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sampleLessons } from '../data/sampleLessons';

export function Dashboard() {
  const { data: userProgress, isLoading } = useGetUserProgress();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (!userProgress) {
    return null;
  }

  const level = calculateLevel(userProgress.xp);
  const completedLessonsMap = new Map(
    userProgress.completedLessons.map(([id, score]) => [id, Number(score)])
  );

  // Calculate progress for each topic
  const topicProgress = Object.values(MathTopic).map((topic) => {
    const topicLessons = sampleLessons.filter((lesson) => lesson.topic === topic);
    const completedCount = topicLessons.filter((lesson) =>
      completedLessonsMap.has(lesson.id)
    ).length;
    return {
      topic,
      total: topicLessons.length,
      completed: completedCount,
      progress: topicLessons.length > 0 ? (completedCount / topicLessons.length) * 100 : 0,
    };
  });

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header with stats */}
      <header className="bg-gradient-to-r from-primary via-secondary to-primary/80 text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold mb-1">MathQuest</h1>
              <p className="text-primary-foreground/90">Keep learning, keep growing!</p>
            </div>
            <div className="flex items-center gap-4">
              <StreakDisplay
                count={Number(userProgress.streakCount)}
                longest={Number(userProgress.longestStreak)}
                className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2"
              />
              <HeartsDisplay
                current={Number(userProgress.hearts)}
                max={5}
                className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2"
              />
            </div>
          </div>
          <div className="mt-4">
            <XPBar currentXp={Number(userProgress.xp)} level={level} />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Problem of the Day */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/30">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-accent" />
                <CardTitle className="font-display">Problem of the Day</CardTitle>
              </div>
              <CardDescription>Challenge yourself daily for bonus XP!</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg mb-4">
                If you buy 3 items at $2.50 each and pay with a $10 bill, how much change do you
                get?
              </p>
              <Button onClick={() => navigate({ to: '/lesson/$lessonId', params: { lessonId: 'pre-algebra-1' } })}>
                Solve Now <Trophy className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total XP</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold text-primary">
                {Number(userProgress.xp)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Badges Earned</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold text-secondary">
                {userProgress.badges.length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Current Level</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold text-accent">{level}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Lessons Done</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-display font-bold text-success">
                {userProgress.completedLessons.length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Learning Path / Skill Tree */}
        <div>
          <h2 className="text-2xl font-display font-bold mb-4">Your Learning Path</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topicProgress.map((topicInfo, index) => {
              const Icon = topicIcons[topicInfo.topic];
              const isLocked = false; // All topics unlocked for MVP

              return (
                <motion.div
                  key={topicInfo.topic}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card
                    className={cn(
                      'cursor-pointer transition-all hover:shadow-lg',
                      isLocked && 'opacity-50',
                      topicInfo.progress > 0 && 'border-secondary'
                    )}
                    onClick={() =>
                      !isLocked && navigate({ to: '/topic/$topic', params: { topic: topicInfo.topic } })
                    }
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-xl bg-primary/10">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">
                              {topicDisplayNames[topicInfo.topic]}
                            </CardTitle>
                            {topicInfo.progress > 0 && (
                              <Badge variant="secondary" className="mt-1">
                                {Math.round(topicInfo.progress)}% Complete
                              </Badge>
                            )}
                          </div>
                        </div>
                        {isLocked && <Lock className="h-5 w-5 text-muted-foreground" />}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {topicDescriptions[topicInfo.topic]}
                      </p>
                      <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-secondary to-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${topicInfo.progress}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {topicInfo.completed}/{topicInfo.total} lessons completed
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
