const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const ServiceRequest = require('../models/ServiceRequest');
const User = require('../models/User');
const { authenticateAdmin } = require('../middleware/auth');

// Generate Admin JWT Token
const generateAdminToken = (userId) => {
    return jwt.sign({ userId, role: 'admin' }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

// @route   POST /api/admin/login
// @desc    Admin login
// @access  Public
router.post(
    '/login',
    [
        body('email').isEmail().withMessage('Invalid email'),
        body('password').notEmpty().withMessage('Password is required'),
    ],
    async (req, res) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, error: errors.array()[0].msg });
            }

            const { email, password } = req.body;

            // Find user in database
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
            }

            // Check if user has 'official' role
            if (user.role !== 'official') {
                return res.status(403).json({ success: false, error: 'Access denied. This login is for officials only.' });
            }

            // Check password
            const isPasswordValid = await user.comparePassword(password);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
            }

            // Generate admin token
            const token = generateAdminToken(user._id);

            res.json({
                success: true,
                message: 'Admin login successful',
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
            console.error('Admin login error:', error);
            res.status(500).json({ success: false, error: 'Server error during login' });
        }
    }
);

// @route   GET /api/admin/requests
// @desc    Get all service requests
// @access  Private (Admin only)
router.get('/requests', authenticateAdmin, async (req, res) => {
    try {
        const requests = await ServiceRequest.find()
            .populate('userId', 'name email mobile')
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            requests,
        });
    } catch (error) {
        console.error('Get requests error:', error);
        res.status(500).json({ success: false, error: 'Server error fetching requests' });
    }
});

// @route   PUT /api/admin/requests/:id/toggle-status
// @desc    Toggle service request status (pending/completed)
// @access  Private (Admin only)
router.put('/requests/:id/toggle-status', authenticateAdmin, async (req, res) => {
    try {
        const serviceRequest = await ServiceRequest.findById(req.params.id);

        if (!serviceRequest) {
            return res.status(404).json({ success: false, error: 'Service request not found' });
        }

        // Toggle status
        serviceRequest.status = serviceRequest.status === 'completed' ? 'pending' : 'completed';
        await serviceRequest.save();

        res.json({
            success: true,
            message: `Service marked as ${serviceRequest.status}`,
            serviceRequest,
        });
    } catch (error) {
        console.error('Toggle status error:', error);
        res.status(500).json({ success: false, error: 'Server error updating status' });
    }
});

// @route   DELETE /api/admin/requests/:id
// @desc    Delete a service request
// @access  Private (Admin only)
router.delete('/requests/:id', authenticateAdmin, async (req, res) => {
    try {
        const serviceRequest = await ServiceRequest.findById(req.params.id);

        if (!serviceRequest) {
            return res.status(404).json({ success: false, error: 'Service request not found' });
        }

        await ServiceRequest.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Service request deleted successfully',
        });
    } catch (error) {
        console.error('Delete request error:', error);
        res.status(500).json({ success: false, error: 'Server error deleting request' });
    }
});

module.exports = router;
