import { cn } from './cn';

export default function Skeleton({ className }) {
  return <span aria-hidden="true" className={cn('inline-block animate-pulse rounded bg-muted align-middle', className)} />;
}
