import StatusBadge from './StatusBadge';
import {
  formatDate,
  generateTicketId,
  truncate,
} from '../utils/helpers';

import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function TicketCard({ ticket }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      className="bg-white rounded-xl border border-gray-200 p-4 hover:border-slate-300 hover:shadow-sm transition-all duration-150 cursor-pointer group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-400 font-mono mb-1">
            {generateTicketId(ticket.id)}
          </p>

          <h3 className="text-sm font-medium text-slate-900 truncate">
            {ticket.subject}
          </h3>
        </div>

        <StatusBadge status={ticket.status} />
      </div>

      <p className="text-sm text-slate-500 mb-3 line-clamp-2">
        {truncate(ticket.description, 100)}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600">
            {ticket.customer_name.charAt(0)}
          </div>

          <span className="text-xs text-slate-500">
            {ticket.customer_name}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{formatDate(ticket.created_at)}</span>

          <ArrowRight
            size={14}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400"
          />
        </div>
      </div>
    </div>
  );
}