const Note = require('../models/notesModel');

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      ticket_id: req.params.ticketId,
    }).sort({
      created_at: 1,
    });

    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createNote = async (req, res) => {
  try {
    const note = await Note.create({
      ticket_id: req.body.ticket_id,
      note_text: req.body.note_text,
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getNotes,
  createNote,
};