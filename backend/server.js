const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path')

const ticketRoutes = require('./routes/ticketRoutes');
const noteRoutes = require('./routes/noteRoutes');

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/tickets', ticketRoutes);

app.use('/api/notes', noteRoutes);
const PORT = process.env.PORT || 5000;

// ----------------------deployment----------------------

const __dirname1 = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname1, "../frontend/dist")));

  app.use((req, res) => {
    res.sendFile(path.join(__dirname1, "../frontend/dist/index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("API is running");
  });
}

// ----------------------deployment----------------------

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});