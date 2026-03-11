const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { authenticateUser } = require('../middleware/auth');

// Generate JWT Token
const generateToken = (userId, role = 'user') => {
    return jwt.sign({ userId, role }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post(
    '/register',
    [
        body('name').trim().isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),
        body('email').isEmail().normalizeEmail().withMessage('Invalid email format'),
        body('mobile').matches(/^\d{10}$/).withMessage('Mobile number must be 10 digits'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
        body('role').optional().isIn(['user', 'official']).withMessage('Role must be either user or official'),
    ],
    async (req, res) => {
        try {
            // Validate input
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, error: errors.array()[0].msg });
            }

            const { name, email, mobile, password, role } = req.body;

            // Check if user already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({ success: false, error: 'Email already exists' });
            }

            // Create new user
            const user = new User({
                name,
                email,
                mobile,
                password,
                role: role || 'user',
            });

            await user.save();

            // Generate token
            const token = generateToken(user._id, user.role);

            res.status(201).json({
                success: true,
                message: 'Registration successful',
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role,
                },
            });
        } catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({ success: false, error: 'Server error during registration' });
        }
    }
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post(
    '/login',
    [
        body('email').isEmail().normalizeEmail().withMessage('Invalid email'),
        body('password').notEmpty().withMessage('Password is required'),
    ],
    async (req, res) => {
        try {
            // Validate input
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, error: errors.array()[0].msg });
            }

            const { email, password } = req.body;

            // Find user
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(401).json({ success: false, error: 'Invalid credentials' });
            }

            // Check password
            const isPasswordValid = await user.comparePassword(password);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, error: 'Invalid credentials' });
            }

            // Role check removed to allow unified login
            // if (user.role !== 'user') {
            //     return res.status(403).json({ success: false, error: 'Please use Admin Login for official accounts' });
            // }

            // Generate token
            const token = generateToken(user._id, user.role);

            res.json({
                success: true,
                message: 'Login successful',
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                    role: user.role,
                },
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ success: false, error: 'Server error during login' });
        }
    }
);

// @route   GET /api/auth/me
// @desc    Get current user info
// @access  Private
router.get('/me', authenticateUser, async (req, res) => {
    try {
        res.json({
            success: true,
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                mobile: req.user.mobile,
                role: req.user.role,
            },
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

module.exports = router;
