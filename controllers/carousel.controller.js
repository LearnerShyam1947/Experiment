const mongoose  = require("mongoose");
const Carousel = require("../models/carousel.model");
const fetchCarousels = require("../utils/carousel.utils");
const { deleteAsset } = require("../utils/cloudinary.utils");

const addCarousel = async (req, res) => {
    try {
        const carousel = await Carousel.create(req.body);
        res.status(201).json({
            message: "carousel created successfully",
            carousel
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getCarousels = async (req, res) => {
    try {
        const carousels = await fetchCarousels();
        res.status(200).json({
            length: carousels.length,
            data : carousels
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateCarousel = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Carousel ID format' });
        }

        const existingCarousel = await Carousel.findByIdAndUpdate(id, req.body);

        if (!existingCarousel) {
            return res.status(404).json({ error: "Carousel not found" });
        }

        if (req.body.imageUrl &&
            req.body.imageUrl !== existingCarousel.imageUrl) {
            deleteAsset(existingCarousel.imageUrl);
        }
        res.status(200).json({
            message: 'Carousel updated successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deleteCarousel = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Carousel ID format' });
        }

        const requiredCarousel = await Carousel.findByIdAndDelete(id);

        if (!requiredCarousel) {
            return res.status(404).json({ error: "Carousel not found" });
        }

        deleteAsset(requiredCarousel.imageUrl);
        res.status(200).json({ error: "Carousel deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addCarousel,
    getCarousels,
    updateCarousel,
    deleteCarousel
}
