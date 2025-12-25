const mongoose  = require("mongoose");
const Booking = require("../models/bookings.model");

const addBooking = async (req, res) => {
    try {
        const booking = await Booking.create(req.body);
        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({});
        res.status(200).json({
            length: bookings.length,
            data : bookings
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Booking ID format' });
        }

        const existingBooking = await Booking.findByIdAndUpdate(id, req.body);

        if (!existingBooking) {
            return res.status(404).json({ error: "Booking not found" });
        }

        res.status(200).json({
            message: 'Booking updated successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Booking ID format' });
        }

        const requiredBooking = await Booking.findByIdAndDelete(id);

        if (!requiredBooking) {
            return res.status(404).json({ error: "Booking not found" });
        }

        res.status(200).json({ error: "Booking deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addBooking,
    getBookings,
    updateBooking,
    deleteBooking
}
