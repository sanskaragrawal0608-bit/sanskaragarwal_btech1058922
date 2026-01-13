const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

//IMPORT THE ROUTES 
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ Database Connection Error:', err));

  //USE THE ROUTES
  app.use('/api/auth', authRoutes);
  app.use('/api/tasks', taskRoutes);

// Basic Route for Testing
app.get('/', (req, res) => {
  res.send('Task Management API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});