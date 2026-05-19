const Ticket = require('../models/ticketsModel');

const getTickets = async (req, res) => {
  try {
    const { status, search } = req.query;

    let query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        {
          customer_name: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          subject: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          ticket_id: {
            $regex: search,
            $options: 'i',
          },
        },
      ];
    }

    const tickets = await Ticket.find(query).sort({
      created_at: -1,
    });

    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticket.findOne({
      ticket_id: id,
    });

    if (!ticket) {
      return res.status(404).json({
        message: 'Ticket not found',
      });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);

    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const ticket = await Ticket.findOneAndUpdate(
      {
        ticket_id: id,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!ticket) {
      return res.status(404).json({
        message: 'Ticket not found',
      });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateTicketStatus = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const { status } = req.body;

    if (
      !status ||
      !['open', 'in_progress', 'closed'].includes(status)
    ) {
      return res.status(400).json({
        message: 'Invalid status value',
      });
    }

    const ticket = await Ticket.findOneAndUpdate(
      { ticket_id: ticketId },
      {
        status,
        updated_at: new Date(),
      },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({
        message: 'Ticket not found',
      });
    }

    res.status(200).json(ticket);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  updateTicketStatus
};