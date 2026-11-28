import IconButton from '../ui/IconButton';
import UserMenu from './UserMenu';

export default function TopBar({ crumb, onOpenMenu, onHome, ...userMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-surface px-4 md:px-8">
      <div className="flex min-w-0 items-center gap-2">
        <IconButton icon="menu" label="Open navigation" className="md:hidden" onClick={onOpenMenu} />
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-2">
            <li className="hidden sm:block">
              <button type="button" onClick={onHome} className="rounded text-ink-muted transition-colors hover:text-ink">
                Buki Connector
              </button>
            </li>
            <li aria-hidden="true" className="hidden text-ink-muted sm:block">/</li>
            <li aria-current="page" className="truncate font-medium">{crumb}</li>
          </ol>
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <UserMenu {...userMenu} />
      </div>
    </header>
  );
}
