import { useEffect } from 'react';
import Icon from './Icon';
import IconButton from './IconButton';

const TONES = {
  success: { icon: 'check_circle', color: 'text-success' },
  warning: { icon: 'warning', color: 'text-warning' },
  error: { icon: 'error', color: 'text-danger' },
};

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDismiss, 5000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  const tone = toast ? TONES[toast.tone] || TONES.success : null;

  // The live region stays mounted so screen readers announce new messages.
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex justify-end">
      {toast && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded border border-line bg-surface py-2 pl-4 pr-2 shadow-overlay">
          <Icon name={tone.icon} className={`text-[20px] ${tone.color}`} />
          <p className="flex-1">{toast.message}</p>
          <IconButton icon="close" label="Dismiss notification" onClick={onDismiss} />
        </div>
      )}
    </div>
  );
}
