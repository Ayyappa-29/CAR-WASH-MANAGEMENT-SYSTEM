const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        userName: {
            type: String,
            required: true,
        },
        carNumber: {
            type: String,
            required: [true, 'Car number is required'],
            uppercase: true,
            trim: true,
        },
        mobileNumber: {
            type: String,
            required: [true, 'Mobile number is required'],
            match: [/^\d{10}$/, 'Mobile number must be 10 digits'],
        },
        address: {
            type: String,
            required: [true, 'Address is required'],
            trim: true,
        },
        services: {
            type: [String],
            required: [true, 'At least one service must be selected'],
            enum: ['car_wash', 'oil_change', 'engine_diagnostics', 'tire_check', 'brake_inspection'],
        },
        totalAmount: {
            type: Number,
            required: [true, 'Total amount is required'],
            min: 0,
        },
        status: {
            type: String,
            enum: ['pending', 'completed'],
            default: 'pending',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
