// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const userRoutes = require('./routes/user');

// Load env configurations
dotenv.config();

const app = express();

// Middleware Engine Configuration
app.use(cors()); // Enables backend to talk safely to your Vite frontend URL
app.use(express.json()); // Parses incoming json requests

// Connect API endpoints
app.use('/api/users', userRoutes);

// Root route checking
app.get('/', (req, res) => {
  res.send('Server running smoothly.');
});

// Instantiate running server instance
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server executing seamlessly on port ${PORT}`);
});