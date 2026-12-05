
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const CREATEUSER = require('./routes/authRoutes')

const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Order Service'
    });
});

app.use('/api', CREATEUSER)

// Database connection
const initializeApp = async () => {
    await connectDB();
    return app;
};

module.exports = initializeApp;