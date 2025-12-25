const express = require('express');
const mongoose = require("mongoose")

require("dotenv").config()

const authRouter = require("./routes/auth.routes");
const userRouter = require("./routes/users.routes");
const roomRouter = require("./routes/rooms.routes");
const uploadRouter = require("./routes/upload.routes");
const bookingRouter = require("./routes/booking.routes");
const carouselRouter = require("./routes/carousel.routes");

const createAdminUserIfNotExists  = require('./utils/auth.utils');
const fetchCarousels = require('./utils/carousel.utils');
const { fetchRooms, fetchRoomById } = require('./utils/rooms.utils');
const prepareChartData = require('./utils/admin.utils');
const { fetchBookings } = require('./utils/booking.utils');

const PORT = process.env.PORT || 3000
const DB_URL = process.env.DB_URL;


if (!DB_URL) {
  console.error('ERROR: DB_URL is not defined in environment variables!');
  process.exit(1);
}

const app = express();
app.locals.MOBILE_NUMBER = process.env.MOBILE_NUMBER;
app.set("view engine","ejs");

app.use(express.static("static"));
app.use(express.json())

app.get("/",async (req,res)=>{
    console.log("Called home");
    const carousels = await fetchCarousels();
    const rooms = await fetchRooms();

    res.render("main/index.ejs",{
        text:"World",
        carousels,
        rooms
    });
});

app.get("/admin/dashboard", async (req, res) => {
    const carousels = await fetchCarousels();
    const rooms = await fetchRooms();
    const bookingsList = await fetchBookings();

    const transformed = prepareChartData(bookingsList);
    
    res.render("admin/dashboard", { 
        charts: transformed,
        roomsData: rooms,
        carouselsData: carousels,
        bookingsList
     });     
    });

app.get("/admin/rooms", (req, res) => {
    res.render("admin/rooms");
})
app.get("/admin/carousels", (req, res) => {
    res.render("admin/carousels");
})
app.get("/admin/login", (req, res) => {
    res.render("admin/login");
})
app.get("/admin/bookings", (req, res) => {
    res.render("admin/bookings");
})

app.get("/rooms",async (req,res)=>{
    const rooms = await fetchRooms();
    res.render("main/rooms.ejs",{roomsData:rooms});
})
app.get("/rooms/:id", async (req, res) => {
  try {
    const roomId = req.params.id;

    const room = await fetchRoomById(roomId);

    if (!room) {
      return res.status(404).render("main/404", {
        message: "Room not found"
      });
    }

    res.render("main/knowMore.ejs", {
      room
    });

  } catch (err) {
    console.error("Error fetching room:", err);
    res.status(500).render("main/500", {
      message: "Something went wrong"
    });
  }
});

app.get("/booking", async (req, res) => {
    const rooms = await fetchRooms();
    const selectedRoomId = req.query.roomId || null;

    res.render("main/booking.ejs", {
        rooms,
        selectedRoomId
    });
});


app.use("/api/v1/user",userRouter);
app.use("/api/v1/auth",authRouter);
app.use("/api/v1/rooms",roomRouter);
app.use("/api/v1/upload",uploadRouter);
app.use("/api/v1/bookings",bookingRouter);
app.use("/api/v1/carousels",carouselRouter);

mongoose.connect(DB_URL)
    .then(async () => {
        console.log('Successfully connected to MongoDB');

        await createAdminUserIfNotExists();

        app.listen(PORT, () => {
            console.log(`App started listening on ${PORT}..........`);
        });

    }).catch((err) => {
        console.error('Error connecting to MongoDB', err);
        process.exit(1);
    });


