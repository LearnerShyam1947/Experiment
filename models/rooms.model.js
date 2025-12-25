const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
        required: true,
        trim: true
    },
    alt: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});


const Room = mongoose.model('rooms', roomSchema);

module.exports = Room;
