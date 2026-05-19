import { useState, useEffect } from 'react';

import {
    useParams,
    useNavigate,
} from 'react-router-dom';

import {
    fetchTicketById,
    updateTicket,
    fetchNotes,
    createNote,
} from '../services/api';

import {
    dummyTickets,
    dummyNotes,
} from '../data/dummy';

import {
    formatDate,
    formatDateTime,
    formatRelativeTime,
} from '../utils/helpers';

import StatusBadge from '../component/StatusBadge';
import Loader from '../component/Loader';
import Toast from '../component/Toast';
import { updateTicketStatus } from '../services/api';

import {
    ArrowLeft,
    Mail,
    Calendar,
    Clock,
    MessageSquare,
    Send,
    ChevronDown,
} from 'lucide-react';

const statusOptions = [
    { value: 'open', label: 'Open' },
    {
        value: 'in_progress',
        label: 'In Progress',
    },
    { value: 'closed', label: 'Closed' },
];

export default function TicketDetail() {
    const { ticketId } = useParams();

    const navigate = useNavigate();

    const [ticket, setTicket] = useState(null);

    const [notes, setNotes] = useState([]);

    const [loading, setLoading] = useState(true);

    const [noteText, setNoteText] =
        useState('');

    const [addingNote, setAddingNote] =
        useState(false);

    const [statusOpen, setStatusOpen] =
        useState(false);

    const [toast, setToast] = useState(null);

    useEffect(() => {
        async function load() {
            if (!ticketId) return;

            try {
                const [t, n] = await Promise.all([
                    fetchTicketById(ticketId),
                    fetchNotes(ticketId),
                ]);

                setTicket(t);

                setNotes(n);
            } catch {
                const t = dummyTickets.find(
                    (d) =>
                        d.ticket_id === ticketId
                );

                if (t) {
                    setTicket(t);

                    setNotes(
                        dummyNotes[t.ticket_id] || []
                    );
                }
            } finally {
                setLoading(false);
            }
        }

        load();
    }, [ticketId]);

    async function handleStatusChange(status) {
        if (!ticket) return;

        try {
            const updated = await updateTicketStatus(
                ticket.ticket_id,
                status
            );

            setTicket(updated);

            setToast({
                type: 'success',
                message: 'Status updated successfully',
            });
        } catch (error) {
            setToast({
                type: 'error',
                message: 'Failed to update status',
            });
        }

        setStatusOpen(false);
    }

    async function handleAddNote() {
        if (!ticket || !noteText.trim())
            return;

        setAddingNote(true);

        try {
            const note = await createNote({
                ticket_id: ticket.ticket_id,
                note_text: noteText.trim(),
            });

            setNotes((prev) => [
                ...prev,
                note,
            ]);

            setNoteText('');

            setToast({
                type: 'success',
                message: 'Note added',
            });
        } catch {
            setToast({
                type: 'error',
                message: 'Failed to add note',
            });
        } finally {
            setAddingNote(false);
        }
    }

    if (loading) return <Loader />;

    if (!ticket) {
        return (
            <div className="text-center py-16">
                <p className="text-slate-500">
                    Ticket not found.
                </p>

                <button
                    onClick={() => navigate('/')}
                    className="mt-4 text-sm text-slate-700 underline"
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    const timeline = [
        ...notes.map((n) => ({
            type: 'note',
            date: n.created_at,
            content: n.note_text,
            author: 'Agent',
        })),

        {
            type: 'created',
            date: ticket.created_at,
            content: 'Ticket created',
            author: ticket.customer_name,
        },
    ].sort(
        (a, b) =>
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
    );

    return (
        <div className="max-w-4xl mx-auto">
            {toast && (
                <Toast
                    type={toast.type}
                    message={toast.message}
                    onClose={() =>
                        setToast(null)
                    }
                />
            )}

            <button
                onClick={() => navigate('/')}
                className="cursor-pointer flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
            >
                <ArrowLeft size={16} />
                Back to Dashboard
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 space-y-5">
                    <div className="bg-white rounded-xl border border-gray-200">
                        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="text-xs font-mono text-slate-400 mb-1">
                                    {
                                        ticket.ticket_id
                                    }
                                </p>

                                <h2 className="text-lg font-semibold text-slate-900">
                                    {
                                        ticket.subject
                                    }
                                </h2>
                            </div>

                            <div className="relative">
                                <button
                                    onClick={() =>
                                        setStatusOpen(
                                            !statusOpen
                                        )
                                    }
                                    className="cursor-pointer flex items-center gap-1.5"
                                >
                                    <StatusBadge
                                        status={
                                            ticket.status
                                        }
                                        size="md"
                                    />

                                    <ChevronDown
                                        size={14}
                                        className="text-slate-400"
                                    />
                                </button>

                                {statusOpen && (
                                    <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20">
                                        {statusOptions.map(
                                            (
                                                opt
                                            ) => (
                                                <button
                                                    key={
                                                        opt.value
                                                    }
                                                    onClick={() =>
                                                        handleStatusChange(
                                                            opt.value
                                                        )
                                                    }
                                                    className={`w-full text-left px-3 py-2 text-sm transition-colors ${opt.value ===
                                                            ticket.status
                                                            ? 'bg-slate-50 font-medium text-slate-900'
                                                            : 'text-slate-600 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    {
                                                        opt.label
                                                    }
                                                </button>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="px-5 py-4">
                            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {
                                    ticket.description
                                }
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl border border-gray-200">
                        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
                            <MessageSquare
                                size={16}
                                className="text-slate-400"
                            />

                            <h3 className="text-sm font-semibold text-slate-900">
                                Notes (
                                {
                                    notes.length
                                }
                                )
                            </h3>
                        </div>

                        <div className="p-5 space-y-4">
                            {notes.length ===
                                0 && (
                                    <p className="text-sm text-slate-400 text-center py-4">
                                        No notes yet.
                                        Add one
                                        below.
                                    </p>
                                )}

                            {notes.map(
                                (note) => (
                                    <div
                                        key={
                                            note._id
                                        }
                                        className="flex gap-3"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-medium text-slate-600 shrink-0 mt-0.5">
                                            A
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-sm font-medium text-slate-900">
                                                    Agent
                                                </span>

                                                <span className="text-xs text-slate-400">
                                                    {formatRelativeTime(
                                                        note.created_at
                                                    )}
                                                </span>
                                            </div>

                                            <p className="text-sm text-slate-600 leading-relaxed">
                                                {
                                                    note.note_text
                                                }
                                            </p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>

                        <div className="px-5 py-4 border-t border-gray-100">
                            <div className="flex gap-2">
                                <textarea
                                    value={
                                        noteText
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setNoteText(
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                    rows={2}
                                    placeholder="Add a note..."
                                    className="flex-1 px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-100 transition-colors resize-none"
                                />

                                <button
                                    onClick={
                                        handleAddNote
                                    }
                                    disabled={
                                        !noteText.trim() ||
                                        addingNote
                                    }
                                    className="self-end flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    {addingNote ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <Send
                                            size={
                                                15
                                            }
                                        />
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">
                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-sm font-semibold text-slate-900 mb-4">
                            Customer
                        </h3>

                        <div className="space-y-3.5">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-semibold text-slate-600">
                                    {ticket.customer_name.charAt(
                                        0
                                    )}
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-slate-900">
                                        {
                                            ticket.customer_name
                                        }
                                    </p>

                                    <p className="text-xs text-slate-500">
                                        {
                                            ticket.customer_email
                                        }
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2.5 pt-1">
                                <div className="flex items-center gap-2.5 text-sm text-slate-500">
                                    <Mail
                                        size={14}
                                        className="text-slate-400 shrink-0"
                                    />

                                    <span className="truncate">
                                        {
                                            ticket.customer_email
                                        }
                                    </span>
                                </div>

                                <div className="flex items-center gap-2.5 text-sm text-slate-500">
                                    <Calendar
                                        size={14}
                                        className="text-slate-400 shrink-0"
                                    />

                                    <span>
                                        Created{' '}
                                        {formatDate(
                                            ticket.created_at
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2.5 text-sm text-slate-500">
                                    <Clock
                                        size={14}
                                        className="text-slate-400 shrink-0"
                                    />

                                    <span>
                                        Updated{' '}
                                        {formatRelativeTime(
                                            ticket.updated_at
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-sm font-semibold text-slate-900 mb-4">
                            Activity
                        </h3>

                        <div className="space-y-0">
                            {timeline.map(
                                (
                                    item,
                                    i
                                ) => (
                                    <div
                                        key={
                                            i
                                        }
                                        className="flex gap-3 pb-4 last:pb-0"
                                    >
                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.type ===
                                                        'created'
                                                        ? 'bg-blue-500'
                                                        : 'bg-slate-300'
                                                    }`}
                                            />

                                            {i <
                                                timeline.length -
                                                1 && (
                                                    <div className="w-px flex-1 bg-gray-100 mt-1" />
                                                )}
                                        </div>

                                        <div className="min-w-0 pb-1">
                                            <p className="text-sm text-slate-700">
                                                {item.type ===
                                                    'created'
                                                    ? 'Ticket created'
                                                    : `Note by ${item.author}`}
                                            </p>

                                            <p className="text-xs text-slate-400 mt-0.5">
                                                {formatDateTime(
                                                    item.date
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}