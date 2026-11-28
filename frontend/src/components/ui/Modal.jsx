import { useId } from 'react';
import { useDialog } from '../../hooks/useDialog';
import IconButton from './IconButton';

/** Side-panel modal. Mount it only while it should be open. */
export default function Modal({ eyebrow, title, onClose, footer, children }) {
  const ref = useDialog(true, onClose);
  const titleId = useId();
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-scrim/60" />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full max-w-md flex-col border-l border-line bg-surface shadow-overlay"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line p-6">
          <div>
            {eyebrow && <p className="text-caption font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>}
            <h2 id={titleId} className="text-heading font-semibold">{title}</h2>
          </div>
          <IconButton icon="close" label="Close dialog" onClick={onClose} />
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
        <div className="flex justify-end gap-2 border-t border-line bg-muted p-4">{footer}</div>
      </div>
    </div>
  );
}
