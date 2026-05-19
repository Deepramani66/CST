import { useEffect, useState } from 'react';

import {
  CheckCircle,
  XCircle,
  X,
} from 'lucide-react';

export default function Toast({
  type,
  message,
  onClose,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));

    const timer = setTimeout(() => {
      setVisible(false);

      setTimeout(onClose, 200);
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const Icon =
    type === 'success'
      ? CheckCircle
      : XCircle;

  const colors =
    type === 'success'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
      : 'bg-red-50 border-red-200 text-red-800';

  return (
    <div
      className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg transition-all duration-200 ${colors} ${
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-2'
      }`}
    >
      <Icon size={18} />

      <span className="text-sm font-medium">
        {message}
      </span>

      <button
        onClick={() => {
          setVisible(false);

          setTimeout(onClose, 200);
        }}
        className="ml-2 p-0.5 rounded hover:bg-black/5 transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
}