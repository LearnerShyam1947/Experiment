const Carousel = require("../models/carousel.model");

const fetchCarousels = async () => {
    const carousels = await Carousel.find({});
    return carousels;
}

module.exports = fetchCarousels;
