import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HeartsDisplayProps {
  current: number;
  max: number;
  className?: string;
}

export function HeartsDisplay({ current, max, className }: HeartsDisplayProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex gap-0.5">
        {Array.from({ length: Math.min(max, 5) }).map((_, i) => (
          <Heart
            key={i}
            className={cn(
              'h-5 w-5 transition-all',
              i < current
                ? 'fill-destructive text-destructive scale-100'
                : 'fill-muted text-muted-foreground scale-90 opacity-40'
            )}
          />
        ))}
      </div>
      <span className="text-sm font-medium ml-1">
        {current}/{max > 5 ? '∞' : max}
      </span>
    </div>
  );
}

interface XPBarProps {
  currentXp: number;
  level: number;
  className?: string;
}

export function XPBar({ currentXp, level, className }: XPBarProps) {
  const currentLevelXp = Math.floor(currentXp / 1000) * 1000;
  const progressInLevel = currentXp - currentLevelXp;
  const percentage = (progressInLevel / 1000) * 100;

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm">
        {level}
      </div>
      <div className="flex-1">
        <div className="relative h-3 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-secondary via-primary to-accent"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {progressInLevel}/1000 XP
        </div>
      </div>
    </div>
  );
}

interface StreakDisplayProps {
  count: number;
  longest: number;
  className?: string;
}

export function StreakDisplay({ count, longest, className }: StreakDisplayProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <motion.div
        className="text-2xl"
        animate={count > 0 ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
      >
        🔥
      </motion.div>
      <div>
        <div className="text-lg font-bold font-display text-accent">{count} day streak</div>
        <div className="text-xs text-muted-foreground">Longest: {longest} days</div>
      </div>
    </div>
  );
}

interface BadgeCardProps {
  badge: {
    icon: string;
    name: string;
    description: string;
  };
  unlocked: boolean;
  className?: string;
}

export function BadgeCard({ badge, unlocked, className }: BadgeCardProps) {
  return (
    <motion.div
      className={cn(
        'flex flex-col items-center p-4 rounded-xl border-2 transition-all',
        unlocked
          ? 'bg-card border-primary shadow-glow'
          : 'bg-muted border-border opacity-50 grayscale',
        className
      )}
      whileHover={unlocked ? { scale: 1.05 } : {}}
    >
      <div className="text-4xl mb-2">{badge.icon}</div>
      <div className="text-sm font-semibold text-center">{badge.name}</div>
      <div className="text-xs text-muted-foreground text-center mt-1">{badge.description}</div>
    </motion.div>
  );
}
