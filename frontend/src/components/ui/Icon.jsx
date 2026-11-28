import { cn } from './cn';

export default function Icon({ name, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn('material-symbols-outlined select-none overflow-hidden leading-none', className || 'text-[18px]')}
      style={{ width: '1em' }}
    >
      {name}
    </span>
  );
}
