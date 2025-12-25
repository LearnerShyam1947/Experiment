const { getRooms, addRoom, updateRoom, deleteRoom } = require('../controllers/rooms.controller');
const verifyToken = require('../middleware/auth.middleware');

const express = require('express');

const router = express.Router();

router.get('/', getRooms);

router.post('/', verifyToken, addRoom);

router.put('/:id', verifyToken, updateRoom);
router.delete('/:id', verifyToken, deleteRoom);

module.exports = router;
