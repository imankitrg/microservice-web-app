
const express = require('express');
const connectDB = require('./config/db');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Product Service'
    });
});

const initializeApp = async () => {
    await connectDB();
    return app;
};

module.exports = initializeApp;
