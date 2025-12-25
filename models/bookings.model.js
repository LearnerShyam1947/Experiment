const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    noOfPersons: {
        type: Number,
        required: true,
    },
    typeOfRoom: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        default: Date.now,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true
    },
    userEmail: {
        type: String
    },
    userPhoneNumber: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'canceled'],
        default: 'pending'
    },
    userAddress: {
        type: String
    }
}, {
    timestamps: true
});


const Booking = mongoose.model('Bookings', bookingSchema);

module.exports = Booking;
