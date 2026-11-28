import { forwardRef } from 'react';
import Icon from './Icon';
import { cn } from './cn';

const IconButton = forwardRef(function IconButton({ icon, label, className, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded text-ink-muted transition-colors hover:bg-muted hover:text-ink',
        className
      )}
      {...props}
    >
      <Icon name={icon} className="text-[20px]" />
    </button>
  );
});

export default IconButton;
