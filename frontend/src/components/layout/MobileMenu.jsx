import { useEffect } from 'react';
import { useDialog } from '../../hooks/useDialog';
import IconButton from '../ui/IconButton';
import { Brand, NavList } from './Sidebar';

export default function MobileMenu({ onClose, ...nav }) {
  const ref = useDialog(true, onClose);

  // Close the drawer if the window grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const check = () => {
      if (query.matches) onClose();
    };
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 md:hidden">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-scrim/60" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="relative flex h-full w-72 max-w-[85vw] flex-col border-r border-line bg-surface shadow-overlay"
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <Brand />
          <IconButton icon="close" label="Close navigation" onClick={onClose} />
        </div>
        <NavList {...nav} />
      </div>
    </div>
  );
}
