require('dotenv').config();

const initializeApp = require('./src/app');

const PORT = process.env.PORT || 3004;

const startServer = async () => {
    try {
        const app = await initializeApp();

        app.listen(PORT, () => {
            console.log(`Auth Service running on port ${PORT}`);
        });
    } catch (error) {
        console.error('auth Service startup failed:', error.message);
        process.exit(1);
    }
};

startServer();