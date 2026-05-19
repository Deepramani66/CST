import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Ticket,
  CircleDot,
  Loader2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

import { fetchTickets } from '../services/api';
import { dummyTickets } from '../data/dummy';

import {
  formatDate,
  generateTicketId,
  truncate,
} from '../utils/helpers';

import { useSearch } from '../hooks/useSearch';

import StatsCard from '../component/StatsCard';
import StatusBadge from '../component/StatusBadge';
import FilterDropdown from '../component/FilterDropdown';
import EmptyState from '../component/EmptyState';

import {
  SkeletonTable,
  SkeletonCard,
} from '../component/Skeleton';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { searchQuery } = useSearch();

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchTickets();

        // Debug
        console.log(data);

        setTickets(data);
      } catch (error) {
        console.log(error);
        setTickets(dummyTickets);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const filtered = useMemo(() => {
    let result = tickets;

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(
        (ticket) => ticket.status === statusFilter
      );
    }

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();

      result = result.filter((ticket) => {
        return (
          ticket.customer_name?.toLowerCase().includes(q) ||
          ticket.subject?.toLowerCase().includes(q) ||
          ticket.ticket_id?.toLowerCase().includes(q)
        );
      });
    }

    return result;
  }, [tickets, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = tickets.length;

    const open = tickets.filter(
      (ticket) => ticket.status === 'open'
    ).length;

    const inProgress = tickets.filter(
      (ticket) => ticket.status === 'in_progress'
    ).length;

    const closed = tickets.filter(
      (ticket) => ticket.status === 'closed'
    ).length;

    return {
      total,
      open,
      inProgress,
      closed,
    };
  }, [tickets]);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))
        ) : (
          <>
            <StatsCard
              label="Total Tickets"
              value={stats.total}
              icon={<Ticket size={20} className="text-slate-600" />}
              color="bg-slate-50"
            />

            <StatsCard
              label="Open"
              value={stats.open}
              icon={<CircleDot size={20} className="text-blue-600" />}
              color="bg-blue-50"
              trend={{ value: 12, positive: true }}
            />

            <StatsCard
              label="In Progress"
              value={stats.inProgress}
              icon={<Loader2 size={20} className="text-amber-600" />}
              color="bg-amber-50"
              trend={{ value: 3, positive: false }}
            />

            <StatsCard
              label="Closed"
              value={stats.closed}
              icon={
                <CheckCircle2
                  size={20}
                  className="text-emerald-600"
                />
              }
              color="bg-emerald-50"
              trend={{ value: 18, positive: true }}
            />
          </>
        )}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Recent Tickets
        </h2>

        <div className="flex items-center gap-2">
          <FilterDropdown
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
          />
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <SkeletonTable rows={5} />
      ) : filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    ID
                  </th>

                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Customer
                  </th>

                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Subject
                  </th>

                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Status
                  </th>

                  <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Created
                  </th>

                  <th className="text-right text-xs font-medium text-slate-500 uppercase tracking-wider px-4 py-3">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((ticket) => (
                  <tr
                    key={ticket.ticket_id}
                    className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    {/* ID */}
                    <td className="px-4 py-3">
                      <span className="text-xs font-mono text-slate-400">
                        {generateTicketId(ticket._id || ticket.id)}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600 shrink-0">
                          {ticket.customer_name?.charAt(0)}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {ticket.customer_name}
                          </p>

                          <p className="text-xs text-slate-400">
                            {ticket.customer_email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="px-4 py-3">
                      <p className="text-sm text-slate-700 max-w-xs truncate">
                        {ticket.subject}
                      </p>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <StatusBadge status={ticket.status} />
                    </td>

                    {/* Date */}
                    <td className="px-4 py-3">
                      <span className="text-sm text-slate-500">
                        {formatDate(ticket.created_at)}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() =>
                          navigate(`/tickets/${ticket.ticket_id}`)
                        }
                        className="inline-flex cursor-pointer items-center gap-1 text-sm text-slate-500 hover:text-slate-900 transition-colors"
                      >
                        View
                        <ArrowRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((ticket) => (
              <div
                key={ticket.ticket_id}
                onClick={() =>
                  navigate(`/tickets/${ticket.ticket_id}`)
                }
                className="bg-white rounded-xl border border-gray-200 p-4 hover:border-slate-300 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-slate-400 mb-0.5">
                      {generateTicketId(ticket.ticket_id)}
                    </p>

                    <p className="text-sm font-medium text-slate-900 truncate">
                      {ticket.subject}
                    </p>
                  </div>

                  <StatusBadge status={ticket.status} />
                </div>

                <p className="text-sm text-slate-500 mb-3">
                  {truncate(ticket.description, 80)}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{ticket.customer_name}</span>

                  <span>
                    {formatDate(ticket.created_at)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}