import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { APP_NAME } from '@/constants';

interface LogoProps {
  className?: string;
  showText?: boolean;
  to?: string;
}

export function Logo({ className, showText = true, to = '/' }: LogoProps) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5', className)}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 via-primary-500 to-secondary-600 shadow-lg shadow-primary-500/30">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-white">
          <path
            d="M12 2L4 7v10l8 5 8-5V7l-8-5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 7v10M7 9.5l5 3 5-3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showText && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          {APP_NAME}
        </span>
      )}
    </Link>
  );
}
