import { useId } from 'react';
import { cn } from './cn';

const CONTROL =
  'min-h-10 w-full rounded border border-line-strong bg-surface px-3 py-2 text-body text-ink placeholder:text-ink-muted transition-colors hover:border-ink-muted';

function Field({ label, hideLabel, className, children }) {
  const id = useId();
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'text-body font-medium'}>
        {label}
      </label>
      {children(id)}
    </div>
  );
}

export function Input({ label, hideLabel, className, inputClassName, ...props }) {
  return (
    <Field label={label} hideLabel={hideLabel} className={className}>
      {(id) => <input id={id} className={cn(CONTROL, inputClassName)} {...props} />}
    </Field>
  );
}

export function Select({ label, hideLabel, className, inputClassName, children, ...props }) {
  return (
    <Field label={label} hideLabel={hideLabel} className={className}>
      {(id) => (
        <select id={id} className={cn(CONTROL, inputClassName)} {...props}>
          {children}
        </select>
      )}
    </Field>
  );
}
