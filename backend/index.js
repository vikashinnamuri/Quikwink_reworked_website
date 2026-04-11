import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import router from './router.js';
import { connectDB } from './methods.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Strict CORS limiting arbitrary cross-site access
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS']
}));

// Set strict HTTP security headers
app.use(helmet());

// Cookie parsing integration
app.use(cookieParser());

// Custom Express 5 compliant NoSQL Injection Sanitizer (Iterates body & params only)
app.use((req, res, next) => {
    const sanitize = (obj) => {
        if (obj instanceof Object) {
            for (let key in obj) {
                if (/^\$/.test(key)) {
                    delete obj[key];
                } else if (typeof obj[key] === 'object') {
                    sanitize(obj[key]);
                }
            }
        }
    };
    if (req.body) sanitize(req.body);
    if (req.params) sanitize(req.params);
    next();
});

// Block mass request spam and basic DDoS behavior globally
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 150, 
    message: 'Too many requests generated. Please pause for 15 minutes.',
    standardHeaders: true,
    legacyHeaders: false
});
app.use('/api', globalLimiter);

// Payload cap set to 15kb to prevent aggressive buffer bloating
app.use(express.json({ limit: '15kb' }));

app.use('/api', router);

// Global Error Handler to guarantee JSON responses, preventing Next.js HTML parsing exceptions
app.use((err, req, res, next) => {
    console.error('Express Global Error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Fatal Server Error',
    });
});

Promise.all([
    mongoose.connect(process.env.MONGO_URI),
    connectDB()
]).then(() => {
    console.log('Connected to Mongoose & Native MongoDB');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error('Error connecting to Database clusters:', error.message);
});
