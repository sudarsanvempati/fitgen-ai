import { cn } from '@/utils/cn';

interface ConfidenceMeterProps {
  value: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

const sizes = {
  sm: 'h-1 w-16',
  md: 'h-2 w-24',
  lg: 'h-3 w-32',
};

const textSizes = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
};

export function ConfidenceMeter({ value, size = 'md', label = 'Confidence', className }: ConfidenceMeterProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const color =
    clamped >= 85
      ? 'bg-success-500'
      : clamped >= 65
        ? 'bg-primary-500'
        : clamped >= 40
          ? 'bg-warning-500'
          : 'bg-error-500';
  const textColor =
    clamped >= 85
      ? 'text-success-600 dark:text-success-400'
      : clamped >= 65
        ? 'text-primary-600 dark:text-primary-400'
        : clamped >= 40
          ? 'text-warning-600 dark:text-warning-400'
          : 'text-error-600 dark:text-error-400';

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      <div className={cn('relative overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800', sizes[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-1000 ease-out', color)}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className={cn('font-bold tabular-nums', textSizes[size], textColor)}>
        {Math.round(clamped)}%
      </span>
      <span className="text-xs text-slate-400">{label}</span>
    </div>
  );
}
