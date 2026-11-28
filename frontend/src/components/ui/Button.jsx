import { forwardRef } from 'react';
import Icon from './Icon';
import { cn } from './cn';

const VARIANTS = {
  primary: 'bg-accent text-on-accent border-transparent hover:bg-accent-hover',
  secondary: 'bg-surface text-ink border-line hover:bg-muted',
  danger: 'bg-surface text-danger border-line hover:bg-danger-soft',
  ghost: 'bg-transparent text-ink-muted border-transparent hover:bg-muted hover:text-ink',
};

const Button = forwardRef(function Button(
  { variant = 'secondary', size = 'md', icon, loading = false, className, children, disabled, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded border font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60',
        size === 'sm' ? 'min-h-8 px-3 py-1 text-caption' : 'min-h-10 px-4 py-2 text-body',
        VARIANTS[variant],
        className
      )}
      {...props}
    >
      {(icon || loading) && (
        <Icon name={loading ? 'progress_activity' : icon} className={cn('text-[18px]', loading && 'animate-spin')} />
      )}
      {children}
    </button>
  );
});

export default Button;
