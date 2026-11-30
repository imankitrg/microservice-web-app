
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log('Order Database connected successfully');
    } catch (error) {
        console.error('Order Database connection failed:', error.message);
        throw error;
    }
};

module.exports = connectDB;
