
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log('Payment Database connected successfully');
    } catch (error) {
        console.error('Database connection failed:', error.message);
        throw error;
    }
};

module.exports = connectDB;
