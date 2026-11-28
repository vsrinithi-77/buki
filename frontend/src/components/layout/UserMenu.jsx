import { useEffect, useRef, useState } from 'react';
import Button from '../ui/Button';
import Icon from '../ui/Icon';

export default function UserMenu({ host, onOpenSettings }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current.focus();
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-label="Account menu for Acme Finance Ltd"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded p-1 transition-colors hover:bg-muted"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-caption font-semibold text-on-accent-soft">
          AC
        </span>
        <Icon name="expand_more" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-30 mt-2 flex w-64 flex-col gap-1 rounded border border-line bg-surface p-2 shadow-overlay">
          <div className="border-b border-line px-3 pb-2 pt-1">
            <p className="font-medium">Acme Finance Ltd</p>
            <p className="break-all font-mono text-caption text-ink-muted">{host}</p>
          </div>
          <Button
            variant="ghost"
            icon="settings"
            className="justify-start"
            onClick={() => {
              setOpen(false);
              onOpenSettings();
            }}
          >
            Connector settings
          </Button>
        </div>
      )}
    </div>
  );
}
