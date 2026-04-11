import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
    // 1. Try reading from cookie first naturally
    let token = req.cookies?.auth_token;
    
    // 2. Fallback to extracting from Authorization header (Bearer)
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Unauthorized: No token provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.admin = decoded; // Store admin info in request
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Unauthorized: Invalid token' });
    }
};
