import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './schema/Admin.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
    try {
        const passwordHash = await bcrypt.hash('admin', 10);
        await Admin.create({ email: 'admin@quikwink.com', passwordHash });
        console.log('SUCCESS: Initial admin created! Email: admin@quikwink.com | Password: admin');
    } catch (err) {
        if (err.code === 11000) {
            console.log('SUCCESS: Admin already exists.');
        } else {
            console.error('ERROR:', err.message);
        }
    }
    process.exit(0);
}).catch(console.error);
