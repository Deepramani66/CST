import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { createTicket } from '../services/api';

import Toast from '../component/Toast';

import {
    Send,
    ArrowLeft,
} from 'lucide-react';

const initialForm = {
    customer_name: '',
    customer_email: '',
    subject: '',
    description: '',
};

export default function CreateTicket() {
    const navigate = useNavigate();

    const [form, setForm] = useState(initialForm);

    const [errors, setErrors] = useState({});

    const [submitting, setSubmitting] = useState(false);

    const [toast, setToast] = useState(null);

    function validate() {
        const errs = {};

        if (!form.customer_name.trim()) {
            errs.customer_name = 'Name is required';
        }

        if (!form.customer_email.trim()) {
            errs.customer_email = 'Email is required';
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                form.customer_email
            )
        ) {
            errs.customer_email = 'Invalid email address';
        }

        if (!form.subject.trim()) {
            errs.subject = 'Subject is required';
        }

        if (!form.description.trim()) {
            errs.description = 'Description is required';
        }

        return errs;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const errs = validate();

        setErrors(errs);

        if (Object.keys(errs).length > 0) return;

        setSubmitting(true);

        try {
            await createTicket(form);

            setToast({
                type: 'success',
                message: 'Ticket created successfully!',
            });

            setTimeout(() => navigate('/'), 1500);
        } catch {
            setToast({
                type: 'error',
                message: 'Failed to create ticket. Try again.',
            });
        } finally {
            setSubmitting(false);
        }
    }

    function updateField(field, value) {
        setForm((prev) => ({
            ...prev,
            [field]: value,
        }));

        if (errors[field]) {
            setErrors((prev) => {
                const next = { ...prev };

                delete next[field];

                return next;
            });
        }
    }

    return (
        <div className="max-w-2xl mx-auto">
            {toast && (
                <Toast
                    type={toast.type}
                    message={toast.message}
                    onClose={() => setToast(null)}
                />
            )}

            <button
                onClick={() => navigate('/')}
                className="cursor-pointer flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
            >
                <ArrowLeft size={16} />

                Back to Dashboard
            </button>

            <div className="bg-white rounded-xl border border-gray-200">
                <div className="px-6 py-5 border-b border-gray-100">
                    <h2 className="text-base font-semibold text-slate-900">
                        Create New Ticket
                    </h2>

                    <p className="text-sm text-slate-500 mt-0.5">
                        Fill in the details below to submit a support
                        ticket.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-5"
                >
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Customer Name
                        </label>

                        <input
                            type="text"
                            value={form.customer_name}
                            onChange={(e) =>
                                updateField(
                                    'customer_name',
                                    e.target.value
                                )
                            }
                            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${errors.customer_name
                                    ? 'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100'
                                    : 'border-gray-200 focus:border-slate-300 focus:ring-2 focus:ring-slate-100'
                                }`}
                            placeholder="John Doe"
                        />

                        {errors.customer_name && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.customer_name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Customer Email
                        </label>

                        <input
                            type="email"
                            value={form.customer_email}
                            onChange={(e) =>
                                updateField(
                                    'customer_email',
                                    e.target.value
                                )
                            }
                            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${errors.customer_email
                                    ? 'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100'
                                    : 'border-gray-200 focus:border-slate-300 focus:ring-2 focus:ring-slate-100'
                                }`}
                            placeholder="john@example.com"
                        />

                        {errors.customer_email && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.customer_email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Subject
                        </label>

                        <input
                            type="text"
                            value={form.subject}
                            onChange={(e) =>
                                updateField(
                                    'subject',
                                    e.target.value
                                )
                            }
                            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors ${errors.subject
                                    ? 'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100'
                                    : 'border-gray-200 focus:border-slate-300 focus:ring-2 focus:ring-slate-100'
                                }`}
                            placeholder="Brief description of the issue"
                        />

                        {errors.subject && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.subject}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">
                            Description
                        </label>

                        <textarea
                            value={form.description}
                            onChange={(e) =>
                                updateField(
                                    'description',
                                    e.target.value
                                )
                            }
                            rows={5}
                            className={`w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none transition-colors resize-none ${errors.description
                                    ? 'border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100'
                                    : 'border-gray-200 focus:border-slate-300 focus:ring-2 focus:ring-slate-100'
                                }`}
                            placeholder="Provide a detailed description of the issue..."
                        />

                        {errors.description && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 active:bg-slate-950 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {submitting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Send size={15} />

                                    Submit Ticket
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}