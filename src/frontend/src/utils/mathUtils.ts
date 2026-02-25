import { MathTopic, DifficultyLevel, SubscriptionTier } from '../backend';
import {
  Calculator,
  TrendingUp,
  Sigma,
  Triangle,
  Waves,
  CircleDot,
  Infinity,
  Hash,
  BarChart3,
  Grid3x3,
  DollarSign,
} from 'lucide-react';

// Map math topics to display names
export const topicDisplayNames: Record<MathTopic, string> = {
  [MathTopic.preAlgebra]: 'Pre-Algebra',
  [MathTopic.algebraI]: 'Algebra I',
  [MathTopic.algebraII]: 'Algebra II',
  [MathTopic.geometry]: 'Geometry',
  [MathTopic.trigonometry]: 'Trigonometry',
  [MathTopic.preCalculus]: 'Pre-Calculus',
  [MathTopic.calculus]: 'Calculus',
  [MathTopic.literalAlgebra]: 'Literal Algebra',
  [MathTopic.statisticsProbability]: 'Statistics & Probability',
  [MathTopic.linearAlgebra]: 'Linear Algebra',
  [MathTopic.financialMath]: 'Financial Math',
};

// Map topics to icons
export const topicIcons: Record<MathTopic, React.ComponentType<{ className?: string }>> = {
  [MathTopic.preAlgebra]: Calculator,
  [MathTopic.algebraI]: Hash,
  [MathTopic.algebraII]: Sigma,
  [MathTopic.geometry]: Triangle,
  [MathTopic.trigonometry]: Waves,
  [MathTopic.preCalculus]: TrendingUp,
  [MathTopic.calculus]: Infinity,
  [MathTopic.literalAlgebra]: Grid3x3,
  [MathTopic.statisticsProbability]: BarChart3,
  [MathTopic.linearAlgebra]: Grid3x3,
  [MathTopic.financialMath]: DollarSign,
};

// Map topics to descriptions
export const topicDescriptions: Record<MathTopic, string> = {
  [MathTopic.preAlgebra]: 'Foundation concepts: integers, fractions, and basic operations',
  [MathTopic.algebraI]: 'Linear equations, inequalities, and graphing',
  [MathTopic.algebraII]: 'Quadratic equations, polynomials, and functions',
  [MathTopic.geometry]: 'Shapes, angles, area, volume, and proofs',
  [MathTopic.trigonometry]: 'Triangles, sine, cosine, and periodic functions',
  [MathTopic.preCalculus]: 'Advanced functions and analytical geometry',
  [MathTopic.calculus]: 'Limits, derivatives, integrals, and applications',
  [MathTopic.literalAlgebra]: 'Abstract algebraic structures and theory',
  [MathTopic.statisticsProbability]: 'Data analysis, distributions, and probability theory',
  [MathTopic.linearAlgebra]: 'Matrices, vectors, and linear transformations',
  [MathTopic.financialMath]: 'Interest, loans, investments, and financial planning',
};

// Difficulty display
export const difficultyColors: Record<DifficultyLevel, string> = {
  [DifficultyLevel.beginner]: 'text-success',
  [DifficultyLevel.intermediate]: 'text-warning',
  [DifficultyLevel.advanced]: 'text-destructive',
};

// Calculate level from XP
export function calculateLevel(xp: bigint): number {
  // Level up every 1000 XP
  return Math.floor(Number(xp) / 1000) + 1;
}

// Calculate XP needed for next level
export function xpForNextLevel(currentXp: bigint): number {
  const currentLevel = calculateLevel(currentXp);
  const nextLevelXp = currentLevel * 1000;
  return nextLevelXp;
}

// Calculate progress percentage to next level
export function levelProgress(currentXp: bigint): number {
  const xpNumber = Number(currentXp);
  const currentLevelXp = Math.floor(xpNumber / 1000) * 1000;
  const progressInLevel = xpNumber - currentLevelXp;
  return (progressInLevel / 1000) * 100;
}

// Subscription tier features
export const tierFeatures: Record<
  SubscriptionTier,
  {
    name: string;
    price: string;
    features: string[];
    maxHearts: number;
    dailyLessonLimit: number | null;
  }
> = {
  [SubscriptionTier.free]: {
    name: 'Free',
    price: '$0',
    features: [
      'Access to all topics',
      'Limited daily lessons (5 per day)',
      'Limited hearts (5)',
      'Ads between sessions',
    ],
    maxHearts: 5,
    dailyLessonLimit: 5,
  },
  [SubscriptionTier.plus]: {
    name: 'MathQuest Plus',
    price: '$4.99/month',
    features: [
      'Unlimited lessons',
      'Unlimited hearts',
      'No ads',
      'Offline mode',
      'Detailed analytics',
      'Downloadable practice sheets',
    ],
    maxHearts: 999,
    dailyLessonLimit: null,
  },
  [SubscriptionTier.pro]: {
    name: 'MathQuest Pro',
    price: '$9.99/month',
    features: [
      'Everything in Plus',
      'Class management dashboard',
      'Student progress tracking',
      'Custom assignment creation',
      'Up to 5 student accounts',
    ],
    maxHearts: 999,
    dailyLessonLimit: null,
  },
};

// Badge definitions
export const badgeDefinitions: Record<string, { name: string; description: string; icon: string }> =
  {
    first_lesson: { name: 'First Steps', description: 'Complete your first lesson', icon: '🎯' },
    streak_7: { name: 'Week Warrior', description: '7-day streak', icon: '🔥' },
    streak_30: { name: 'Month Master', description: '30-day streak', icon: '⭐' },
    level_5: { name: 'Rising Star', description: 'Reach level 5', icon: '⬆️' },
    level_10: { name: 'Math Champion', description: 'Reach level 10', icon: '🏆' },
    perfect_lesson: { name: 'Perfectionist', description: 'Complete a lesson with no mistakes', icon: '💯' },
    topic_complete: {
      name: 'Topic Master',
      description: 'Complete all lessons in a topic',
      icon: '🎓',
    },
  };

// Format time ago
export function timeAgo(timestamp: bigint): string {
  const now = Date.now();
  const time = Number(timestamp) / 1000000; // Convert from nanoseconds
  const diffMs = now - time;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffDay > 0) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  if (diffHour > 0) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
  if (diffMin > 0) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
  return 'Just now';
}
