const mongoose  = require("mongoose");
const Room = require("../models/rooms.model");
const fetchRooms = require("../utils/rooms.utils");
const { deleteAsset } = require("../utils/cloudinary.utils");

const addRoom = async (req, res) => {
    try {
        const room = await Room.create(req.body);
        res.status(201).json({
            message: "room created successfully",
            room
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getRooms = async (req, res) => {
    try {
        const rooms = await fetchRooms()
        res.status(200).json({
            length: rooms.length,
            data : rooms
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const updateRoom = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Room ID format' });
        }

        const existingRoom = await Room.findByIdAndUpdate(id, req.body);

        if (!existingRoom) {
            return res.status(404).json({ error: "Room not found" });
        }

        if (req.body.imageUrl &&
            req.body.imageUrl !== existingRoom.imageUrl) {
            deleteAsset(existingRoom.imageUrl);
        }

        res.status(200).json({
            message: 'Room updated successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


const deleteRoom = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid Room ID format' });
        }

        const requiredRoom = await Room.findByIdAndDelete(id);

        if (!requiredRoom) {
            return res.status(404).json({ error: "Room not found" });
        }

        deleteAsset(requiredRoom.imageUrl);
        res.status(200).json({ error: "Room deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    addRoom,
    getRooms,
    updateRoom,
    deleteRoom
}
