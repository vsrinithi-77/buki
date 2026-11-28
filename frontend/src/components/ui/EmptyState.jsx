import Icon from './Icon';

export default function EmptyState({ icon = 'search_off', title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-on-accent-soft">
        <Icon name={icon} className="text-[28px]" />
      </div>
      <h3 className="text-heading font-semibold">{title}</h3>
      {description && <p className="max-w-sm text-ink-muted">{description}</p>}
      {action}
    </div>
  );
}
