import { cn } from './cn';

export function Card({ as: Tag = 'div', className, children }) {
  return <Tag className={cn('rounded border border-line bg-surface shadow-card', className)}>{children}</Tag>;
}

export function CardHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <h2 className="text-heading font-semibold">{title}</h2>
        {description && <p className="text-ink-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
