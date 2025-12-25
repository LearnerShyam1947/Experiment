const Booking = require("../models/bookings.model");

const daysAgo = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const bookingsSampleData = [
  {
    noOfPersons: 2,
    typeOfRoom: "Deluxe",
    startDate: daysAgo(6),
    endDate: daysAgo(4),
    description: "Couple stay",
    username: "john_doe",
    userEmail: "john@example.com",
    userPhoneNumber: "9876543210",
    createdAt: daysAgo(6)
  },
  {
    noOfPersons: 1,
    typeOfRoom: "Single",
    startDate: daysAgo(5),
    endDate: daysAgo(4),
    description: "Business visit",
    username: "alice",
    userEmail: "alice@example.com",
    userPhoneNumber: "9876500001",
    createdAt: daysAgo(5)
  },
  {
    noOfPersons: 3,
    typeOfRoom: "Family",
    startDate: daysAgo(4),
    endDate: daysAgo(1),
    description: "Family vacation",
    username: "michael",
    userEmail: "michael@example.com",
    userPhoneNumber: "9876500002",
    createdAt: daysAgo(4)
  },
  {
    noOfPersons: 2,
    typeOfRoom: "Deluxe",
    startDate: daysAgo(3),
    endDate: daysAgo(2),
    description: "Weekend stay",
    username: "sarah",
    userEmail: "sarah@example.com",
    userPhoneNumber: "9876500003",
    createdAt: daysAgo(3)
  },
  {
    noOfPersons: 4,
    typeOfRoom: "Suite",
    startDate: daysAgo(2),
    endDate: daysAgo(0),
    description: "Group trip",
    username: "david",
    userEmail: "david@example.com",
    userPhoneNumber: "9876500004",
    createdAt: daysAgo(2)
  },
  {
    noOfPersons: 1,
    typeOfRoom: "Single",
    startDate: daysAgo(1),
    endDate: daysAgo(0),
    description: "Solo travel",
    username: "emma",
    userEmail: "emma@example.com",
    userPhoneNumber: "9876500005",
    createdAt: daysAgo(1)
  },
  {
    noOfPersons: 3,
    typeOfRoom: "Suite",
    startDate: daysAgo(1),
    endDate: daysAgo(0),
    description: "Solo travel",
    username: "emma",
    userEmail: "emma@example.com",
    userPhoneNumber: "9876500005",
    createdAt: daysAgo(2)
  },
  {
    noOfPersons: 1,
    typeOfRoom: "Deluxe",
    startDate: daysAgo(1),
    endDate: daysAgo(0),
    description: "Solo travel",
    username: "emma",
    userEmail: "emma@example.com",
    userPhoneNumber: "9876500005",
    createdAt: daysAgo(4)
  },
  {
    noOfPersons: 2,
    typeOfRoom: "Deluxe",
    startDate: daysAgo(0),
    endDate: daysAgo(2),
    description: "Holiday booking",
    username: "robert",
    userEmail: "robert@example.com",
    userPhoneNumber: "9876500006",
    createdAt: daysAgo(0)
  }
];

const fetchBookings = () => {
  return Booking.find({});
}

module.exports = {  bookingsSampleData, fetchBookings };
