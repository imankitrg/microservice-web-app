require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const ORDERROTES = require('./routes/orderRoutes')

const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Order Service'
    });
});

app.use('/api', ORDERROTES)

// Database connection
const initializeApp = async () => {
    await connectDB();
    return app;
};

module.exports = initializeApp;