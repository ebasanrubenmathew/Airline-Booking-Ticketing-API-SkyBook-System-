const express = require("express");
const router = express.Router();
const { bookings, flights, users } = require("../data");

// GET all bookings
router.get("/", (req, res) => {
  res.json(bookings);
});

// GET booking by ID
router.get("/:id", (req, res) => {
  const booking = bookings.find(b => b.id == req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  res.json(booking);
});

// CREATE booking
router.post("/", (req, res) => {
  const { userId, flightId, seatNumber } = req.body;

  const user = users.find(u => u.id == userId);
  const flight = flights.find(f => f.id == flightId);

  if (!user) return res.status(400).json({ message: "User does not exist" });
  if (!flight) return res.status(400).json({ message: "Flight does not exist" });

  if (flight.availableSeats <= 0) {
    return res.status(400).json({ message: "No available seats" });
  }

  // reduce seat
  flight.availableSeats--;

  const booking = {
    id: bookings.length + 1,
    userId,
    flightId,
    seatNumber,
    status: "Booked"
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// UPDATE / CANCEL booking
router.put("/:id", (req, res) => {
  const booking = bookings.find(b => b.id == req.params.id);
  if (!booking) return res.status(404).json({ message: "Booking not found" });

  const flight = flights.find(f => f.id == booking.flightId);

  // Cancel booking logic
  if (req.body.status === "Cancelled" && booking.status !== "Cancelled") {
    booking.status = "Cancelled";
    if (flight) flight.availableSeats++;
  }

  // Complete or update status
  if (req.body.status && req.body.status !== "Cancelled") {
    booking.status = req.body.status;
  }

  res.json(booking);
});

// DELETE booking
router.delete("/:id", (req, res) => {
  const index = bookings.findIndex(b => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Booking not found" });

  const booking = bookings[index];
  const flight = flights.find(f => f.id == booking.flightId);

  if (booking.status !== "Cancelled" && flight) {
    flight.availableSeats++;
  }

  bookings.splice(index, 1);

  res.json({ message: "Booking deleted successfully" });
});

module.exports = router;