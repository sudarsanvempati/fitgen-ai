import { cn } from '@/utils/cn';

interface ProgressProps {
  value: number; // 0-100
  className?: string;
  barClassName?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
}

const sizes = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

export function Progress({
  value,
  className,
  barClassName,
  size = 'md',
  showLabel,
  label,
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600 dark:text-slate-400">{label}</span>
          {showLabel && (
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800',
          sizes[size]
        )}
      >
        <div
          className={cn(
            'h-full rounded-full bg-primary-500 transition-all duration-700 ease-out',
            barClassName
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
