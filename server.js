const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/art_gallery')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));



// Test route
app.get('/', (req, res) => res.send('Backend is running'));

// Start server
app.listen(5000, () => console.log('Server running on port 5000'));