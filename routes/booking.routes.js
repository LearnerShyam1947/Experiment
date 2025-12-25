const { getBookings, addBooking, updateBooking, deleteBooking } = require('../controllers/booking.controller');
const verifyToken = require('../middleware/auth.middleware');

const express = require('express');

const router = express.Router();

router.post('/', addBooking);

router.get('/', verifyToken, getBookings);

router.put('/:id', verifyToken, updateBooking);
router.delete('/:id', verifyToken, deleteBooking);

module.exports = router;
