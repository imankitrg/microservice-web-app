
require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const CREATEUSER = require('./routes/authRoutes')

const app = express();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Auth  Service'
    });
});

app.use((req, res, next) => {
    res.setHeader("X-Service-Name", "Auth-Service");
    next();
});

app.use('/api', CREATEUSER)

// Database connection
const initializeApp = async () => {
    await connectDB();
    return app;
};

module.exports = initializeApp;