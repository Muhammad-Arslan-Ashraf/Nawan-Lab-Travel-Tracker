import { useEffect } from 'react';

/**
 * Toast Component
 * Auto-dismiss notification at bottom right of screen.
 *
 * @param {string} message - Text to show
 * @param {string} type    - 'success' | 'error' | 'info'
 * @param {function} onClose - Callback when dismissed
 */
const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    error:   'bg-rose-500/15 border-rose-500/30 text-rose-300',
    info:    'bg-sky-500/15 border-sky-500/30 text-sky-300',
  };

  const icons = {
    success: '✓',
    error:   '✕',
    info:    'ℹ',
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl border backdrop-blur-sm animate-slide-in shadow-2xl ${colors[type] || colors.info}`}
    >
      <span className="font-bold text-sm">{icons[type]}</span>
      <span className="text-sm font-medium">{message}</span>
      <button
        onClick={onClose}
        className="opacity-50 hover:opacity-100 text-xs ml-1 transition-opacity"
      >
        ✕
      </button>
    </div>
  );
};

export default Toast;
