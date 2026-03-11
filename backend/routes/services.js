const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const ServiceRequest = require('../models/ServiceRequest');
const { authenticateUser } = require('../middleware/auth');

// Service pricing
const SERVICE_PRICES = {
    car_wash: 1500,
    oil_change: 500,
    engine_diagnostics: 600,
    tire_check: 300,
    brake_inspection: 200,
};

// @route   POST /api/services/book
// @desc    Create a new service booking
// @access  Private
router.post(
    '/book',
    authenticateUser,
    [
        body('carNumber').trim().notEmpty().withMessage('Car number is required'),
        body('mobileNumber').matches(/^\d{10}$/).withMessage('Mobile number must be 10 digits'),
        body('address').trim().notEmpty().withMessage('Address is required'),
        body('services').isArray({ min: 1 }).withMessage('At least one service must be selected'),
        body('totalAmount').isNumeric().withMessage('Total amount must be a number'),
    ],
    async (req, res) => {
        try {
            // Validate input
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ success: false, error: errors.array()[0].msg });
            }

            const { carNumber, mobileNumber, address, services, totalAmount } = req.body;

            // Validate services
            const validServices = ['car_wash', 'oil_change', 'engine_diagnostics', 'tire_check', 'brake_inspection'];
            const invalidService = services.find(s => !validServices.includes(s));
            if (invalidService) {
                return res.status(400).json({ success: false, error: 'Invalid service selected' });
            }

            // Create service request
            const serviceRequest = new ServiceRequest({
                userId: req.user._id,
                userName: req.user.name,
                carNumber: carNumber.toUpperCase(),
                mobileNumber,
                address,
                services,
                totalAmount,
                status: 'pending',
            });

            await serviceRequest.save();

            res.status(201).json({
                success: true,
                message: 'Service booking created successfully',
                serviceRequest,
            });
        } catch (error) {
            console.error('Service booking error:', error);
            res.status(500).json({ success: false, error: 'Server error during booking' });
        }
    }
);

// @route   GET /api/services/my-orders
// @desc    Get current user's service orders
// @access  Private
router.get('/my-orders', authenticateUser, async (req, res) => {
    try {
        const orders = await ServiceRequest.find({ userId: req.user._id }).sort({ createdAt: -1 });

        res.json({
            success: true,
            orders,
        });
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ success: false, error: 'Server error fetching orders' });
    }
});

// @route   GET /api/services/prices
// @desc    Get service prices
// @access  Public
router.get('/prices', (req, res) => {
    res.json({
        success: true,
        prices: SERVICE_PRICES,
    });
});

module.exports = router;
