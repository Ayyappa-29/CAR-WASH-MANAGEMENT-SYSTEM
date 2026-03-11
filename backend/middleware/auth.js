const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to authenticate regular users
const authenticateUser = async (req, res, next) => {
    try {
        // Get token from header
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user by id
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        // Add user to request object
        req.user = user;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Middleware to authenticate admin
const authenticateAdmin = async (req, res, next) => {
    try {
        const token = req.header('Authorization')?.replace('Bearer ', '');

        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if it's admin token (allow 'admin' or 'official')
        if (decoded.role !== 'admin' && decoded.role !== 'official') {
            return res.status(403).json({ message: 'Access denied. Admin only.' });
        }

        req.admin = decoded;
        next();
    } catch (error) {
        console.error('Admin auth middleware error:', error.message);
        res.status(401).json({ message: 'Token is not valid' });
    }
};

module.exports = { authenticateUser, authenticateAdmin };
