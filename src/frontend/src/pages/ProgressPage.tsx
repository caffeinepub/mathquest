import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useGetUserProgress } from '../hooks/useQueries';
import { calculateLevel, topicDisplayNames, badgeDefinitions } from '../utils/mathUtils';
import { sampleLessons } from '../data/sampleLessons';
import { MathTopic } from '../backend';
import { BarChart3, Trophy, Flame, Target } from 'lucide-react';
import { BadgeCard } from '../components/GamificationUI';

export function ProgressPage() {
  const { data: userProgress, isLoading } = useGetUserProgress();

  if (isLoading || !userProgress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const level = calculateLevel(userProgress.xp);
  const completedLessonsMap = new Map(
    userProgress.completedLessons.map(([id, score]) => [id, Number(score)])
  );

  // Calculate topic mastery
  const topicMastery = Object.values(MathTopic).map((topic) => {
    const topicLessons = sampleLessons.filter((lesson) => lesson.topic === topic);
    const completedCount = topicLessons.filter((lesson) =>
      completedLessonsMap.has(lesson.id)
    ).length;
    return {
      topic,
      total: topicLessons.length,
      completed: completedCount,
      percentage: topicLessons.length > 0 ? (completedCount / topicLessons.length) * 100 : 0,
    };
  });

  // Calculate accuracy
  const totalQuestions = userProgress.completedLessons.reduce((acc, [lessonId, score]) => {
    const lesson = sampleLessons.find((l) => l.id === lessonId);
    return acc + (lesson?.exercises.length || 0);
  }, 0);
  const correctAnswers = userProgress.completedLessons.reduce(
    (acc, [, score]) => acc + Number(score),
    0
  );
  const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-background pb-16">
      <header className="bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-display font-bold">Your Progress</h1>
          <p className="text-primary-foreground/90 mt-1">Track your learning journey</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Overall Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <CardDescription>Level</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-display font-bold text-primary">{level}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-secondary" />
                <CardDescription>Total XP</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-display font-bold text-secondary">
                {Number(userProgress.xp)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-accent" />
                <CardDescription>Streak</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-display font-bold text-accent">
                {Number(userProgress.streakCount)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-success" />
                <CardDescription>Accuracy</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-display font-bold text-success">{accuracy}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Topic Mastery */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Topic Mastery</CardTitle>
            <CardDescription>Your progress across all math topics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topicMastery.filter((t) => t.total > 0).map((topic) => (
              <div key={topic.topic}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{topicDisplayNames[topic.topic]}</span>
                  <Badge variant="secondary">
                    {topic.completed}/{topic.total}
                  </Badge>
                </div>
                <div className="relative h-3 rounded-full bg-muted overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-secondary to-primary transition-all duration-500"
                    style={{ width: `${topic.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="font-display">Badges Earned</CardTitle>
            <CardDescription>
              {userProgress.badges.length} of {Object.keys(badgeDefinitions).length} badges
              collected
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Object.entries(badgeDefinitions).map(([key, badge]) => (
                <BadgeCard
                  key={key}
                  badge={badge}
                  unlocked={userProgress.badges.includes(key)}
                />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Learning Goals */}
        {userProgress.learningGoals.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="font-display">Learning Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {userProgress.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
