const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema(
  {
    ticket_id: {
      type: String,
      unique: true,
    },
    customer_name: {
      type: String,
      required: true,
    },
    customer_email: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'closed'],
      default: 'open',
    },
  },
  {
    timestamps: {
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    },
  }
);

// Use async function (no 'next' parameter to avoid errors)
ticketSchema.pre('save', async function() {
  if (!this.ticket_id) {
    this.ticket_id = 'TKT-' +
      Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();
  }
});

const Ticket = mongoose.model('Ticket', ticketSchema);
module.exports = Ticket;