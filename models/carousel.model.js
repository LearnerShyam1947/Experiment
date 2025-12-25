const mongoose = require("mongoose");

const carouselSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
        required: true,
        trim: true
    },
    title: {
        type: String,
        required: true
    },
    subTitle: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});


const Carousel = mongoose.model('carousel_data', carouselSchema);

module.exports = Carousel;
