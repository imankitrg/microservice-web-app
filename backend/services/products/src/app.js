
const express = require('express');
const connectDB = require('./config/db');
const PRODUCTROUTES = require('./routes/productRoutes')

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Hello from Product Service'
    });
});

app.use("/api", PRODUCTROUTES)

const initializeApp = async () => {
    await connectDB();
    return app;
};

module.exports = initializeApp;
