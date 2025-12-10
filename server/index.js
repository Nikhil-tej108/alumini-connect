const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const alumniRoutes = require('./routes/alumni');

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/alumni_db';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use('/api', alumniRoutes);

// optional: serve static frontend in production if built into ../build
if (process.env.NODE_ENV === 'production') {
  const staticPath = path.join(__dirname, '..', 'build');
  app.use(express.static(staticPath));
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
