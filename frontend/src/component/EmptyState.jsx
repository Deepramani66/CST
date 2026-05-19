import { Ticket } from 'lucide-react';

export default function EmptyState({
  title = 'No tickets found',
  description = 'There are no tickets matching your current filters. Try adjusting your search or create a new ticket.',
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gray-50 mb-4">
        <Ticket size={24} className="text-slate-400" />
      </div>

      <h3 className="text-sm font-medium text-slate-900 mb-1">
        {title}
      </h3>

      <p className="text-sm text-slate-500 max-w-xs">
        {description}
      </p>
    </div>
  );
}