
require('dotenv').config();

const express = require('express');
const connectDB = require('./src/config/db');

const app = express();

const port = process.env.PORT || 3003;

// Middleware
app.use(express.json());

// Database connection and server startup
const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Product Service running on port ${port}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Product Service'
    });
});

startServer();
