const Room = require("../models/rooms.model");

const fetchRooms = async () => {
    const rooms = await Room.find({});
    return rooms;
}
const fetchRoomById = async(roomId) =>{
    return await Room.findById(roomId);
}

module.exports = {fetchRooms,fetchRoomById};
