// Load environment variables from a .env file (if present)
require('dotenv').config();

const express = require('express');      // Express framework
const cors = require('cors');            // Middleware to enable CORS
const app = express();                   // Create the app instance

// Middleware: parse JSON bodies
app.use(express.json());

// Middleware: enable CORS for all routes
app.use(cors());

// GET /health route – returns a simple JSON response
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
const jobRoutes = require('./routes/jobRoutes');
app.use('/api/jobs', jobRoutes);

const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Start the server on the port defined in .env or default to 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
