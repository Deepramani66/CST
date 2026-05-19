const express = require('express');
const { getTickets, getTicketById, createTicket, updateTicket, updateTicketStatus } = require('../controllers/ticketController');
const router = express.Router();

router.get('/', getTickets);
router.get('/:id', getTicketById);
router.post('/', createTicket);
router.put('/:id', updateTicket);
router.patch('/:ticketId/status', updateTicketStatus);

module.exports = router;
