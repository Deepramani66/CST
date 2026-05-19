import { statusLabel } from '../utils/helpers';

const statusStyles = {
  open: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  in_progress: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  closed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
};

const statusDots = {
  open: 'bg-blue-500',
  in_progress: 'bg-amber-500',
  closed: 'bg-emerald-500',
};

export default function StatusBadge({
  status,
  size = 'sm',
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ring-1 ring-inset font-medium ${
        statusStyles[status]
      } ${
        size === 'sm'
          ? 'px-2.5 py-0.5 text-xs'
          : 'px-3 py-1 text-sm'
      }`}
    >
      <span
        className={`rounded-full ${
          statusDots[status]
        } ${
          size === 'sm'
            ? 'w-1.5 h-1.5'
            : 'w-2 h-2'
        }`}
      />

      {statusLabel(status)}
    </span>
  );
}