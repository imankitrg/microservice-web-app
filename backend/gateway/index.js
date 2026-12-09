
const express = require('express');
const dotenv = require('dotenv');
const proxy = require('express-http-proxy');
const cors = require('cors');

dotenv.config();

const app = express();
const port = process.env.PORT || 8001;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.status(200).json({
        message: `Hello from ${process.env.SERVER_NAME}`
    });
});

// Auth Service
app.use("/auth", proxy("http://auth-service:8001", {
    proxyReqOptDecorator: (proxyReqOpts) => {
        proxyReqOpts.headers["X-Gateway-Name"] =
            process.env.SERVER_NAME || "unknown-gateway";

        return proxyReqOpts;
    }
}));

// Order Service
app.use("/order", proxy("http://order-service:8002"));

// Product Service
app.use("/product", proxy("http://product-service:8003"));

app.listen(port, () => {
    console.log(`Gateway listening on port ${port}`);
});
