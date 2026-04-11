import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../schema/Admin.js';

export default class authcontroller {
    async loginAdmin(req, res, next) {
        try {
            const { email, password } = req.body;
            
            // Find admin
            const admin = await Admin.findOne({ email });
            if (!admin) {
                req.responseData = { status: 401, success: false, message: 'Invalid credentials' };
                return next();
            }

            // Verify password
            const isMatch = await bcrypt.compare(password, admin.passwordHash);
            if (!isMatch) {
                req.responseData = { status: 401, success: false, message: 'Invalid credentials' };
                return next();
            }

            // Generate token
            const token = jwt.sign(
                { id: admin._id, role: admin.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            // Establish strict HTTP-Only cookie for silent client transport safely avoiding XSS vectors
            res.cookie('auth_token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax', // Must be lax to prevent Next.js cross-origin sub-domain issues visually
                maxAge: 24 * 60 * 60 * 1000 // 1 day
            });

            req.responseData = {
                data: {
                    admin: { email: admin.email, role: admin.role }
                }
            };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Login failed', error: error.message };
            next();
        }
    }

    async createInitialAdmin(req, res, next) {
        try {
            const { setupSecret } = req.body;
            if (!setupSecret || setupSecret !== process.env.MASTER_SETUP_TOKEN) {
                req.responseData = { status: 401, success: false, message: 'Unauthorized: Setup disabled or incorrect token' };
                return next();
            }

            const adminCount = await Admin.countDocuments();
            if (adminCount > 0) {
                req.responseData = { status: 400, success: false, message: 'Admin already exists' };
                return next();
            }

            const passwordHash = await bcrypt.hash('admin123', 10);
            const admin = await Admin.create({ email: 'admin@quikwink.com', passwordHash });
            
            req.responseData = { message: 'Initial admin created', data: admin };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Could not create admin', error: error.message };
            next();
        }
    }

    async logoutAdmin(req, res, next) {
        try {
            res.clearCookie('auth_token', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax'
            });
            req.responseData = { message: 'Logged out successfully' };
            next();
        } catch (error) {
            req.responseData = { status: 500, success: false, message: 'Logout failed', error: error.message };
            next();
        }
    }
}
