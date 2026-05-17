const express = require('express');
const mongoose = require('mongoose');

// Import your custom modules
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const studentRoutes = require('./routes/students');
const cors = require('cors');
const app = express();

// 1. App-level Middleware
app.use(express.json());
app.use(logger); // Runs the logger on every request
app.use(cors()); // Enable CORS for all routes
// 2. Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/studentDB')
    .then(function() {
        console.log('MongoDB connected successfully!');
    })
    .catch(function(err) {
        console.error('MongoDB connection error:', err);
    });

// 3. Mount the Routes
// Any request starting with '/api/students' gets sent to routes/students.js
app.use('/api/students', studentRoutes);

// 4. Error Handling (Must be placed after routes)
app.use(errorHandler);

// 5. Start Server
const PORT = 3000;
app.listen(PORT, function() {
    console.log(`Server running on port ${PORT}`);
});