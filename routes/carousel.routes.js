const { addCarousel, getCarousels, updateCarousel, deleteCarousel } = require('../controllers/carousel.controller');
const verifyToken = require('../middleware/auth.middleware');

const express = require('express');

const router = express.Router();

router.get('/', getCarousels);

router.post('/', verifyToken, addCarousel);

router.put('/:id', verifyToken, updateCarousel);
router.delete('/:id', verifyToken, deleteCarousel);

module.exports = router;
