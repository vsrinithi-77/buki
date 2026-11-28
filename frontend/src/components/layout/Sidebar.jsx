import Icon from '../ui/Icon';
import IconButton from '../ui/IconButton';
import { cn } from '../ui/cn';

function NavList({ items, activeView, onNavigate, collapsed }) {
  return (
    <nav aria-label="Dashboard sections" className="flex flex-col gap-1 p-3">
      {items.map((item) => {
        const active = activeView === item.id;
        const badge = item.badge > 0;
        const name = badge ? `${item.label}, ${item.badge} ${item.badgeLabel}` : item.label;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            aria-label={name}
            title={collapsed ? name : undefined}
            className={cn(
              'relative flex min-h-10 items-center gap-3 rounded px-3 font-medium transition-colors',
              collapsed && 'justify-center',
              active ? 'bg-accent-soft text-on-accent-soft' : 'text-ink-muted hover:bg-muted hover:text-ink'
            )}
          >
            <Icon name={item.icon} className="text-[20px]" />
            {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
            {badge && !collapsed && (
              <span
                className={cn(
                  'rounded-full px-2 text-caption font-semibold',
                  item.badgeTone === 'danger' ? 'bg-danger-soft text-danger' : 'bg-warning-soft text-warning'
                )}
              >
                {item.badge}
              </span>
            )}
            {badge && collapsed && (
              <span
                className={cn(
                  'absolute right-2 top-2 h-2 w-2 rounded-full',
                  item.badgeTone === 'danger' ? 'bg-danger' : 'bg-warning'
                )}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

function Brand({ collapsed }) {
  return (
    <div className="flex items-center gap-3 overflow-hidden">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-accent text-on-accent">
        <Icon name="sync_alt" className="text-[20px]" />
      </div>
      {!collapsed && (
        <div className="min-w-0">
          <p className="truncate font-semibold">Buki × Sage</p>
          <p className="truncate font-mono text-caption text-ink-muted">Connector v2.4</p>
        </div>
      )}
    </div>
  );
}

export function Sidebar({ collapsed, onToggle, ...nav }) {
  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col border-r border-line bg-surface transition-all md:flex',
        collapsed ? 'w-[68px]' : 'w-60'
      )}
    >
      <div className="flex h-16 items-center border-b border-line px-4">
        <Brand collapsed={collapsed} />
      </div>
      <div className="flex-1 overflow-y-auto">
        <NavList {...nav} collapsed={collapsed} />
      </div>
      <div className={cn('flex border-t border-line p-3', collapsed ? 'justify-center' : 'justify-end')}>
        <IconButton
          icon={collapsed ? 'chevron_right' : 'chevron_left'}
          label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          onClick={onToggle}
        />
      </div>
    </aside>
  );
}

export { NavList, Brand };
