const express = require("express");
const router = express.Router();
const { flights } = require("../data");

// GET all flights
router.get("/", (req, res) => {
  res.json(flights);
});

// CREATE flight
router.post("/", (req, res) => {
  const {
    flightNumber,
    origin,
    destination,
    departureTime,
    availableSeats
  } = req.body;

  if (!flightNumber || !origin || !destination || !departureTime) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  if (origin === destination) {
    return res.status(400).json({ message: "Origin and destination cannot be the same" });
  }

  const flight = {
    id: flights.length + 1,
    flightNumber,
    origin,
    destination,
    departureTime,
    availableSeats: availableSeats || 50
  };

  flights.push(flight);
  res.status(201).json(flight);
});

// UPDATE flight
router.put("/:id", (req, res) => {
  const flight = flights.find(f => f.id == req.params.id);
  if (!flight) return res.status(404).json({ message: "Flight not found" });

  Object.assign(flight, req.body);
  res.json(flight);
});

// DELETE flight
router.delete("/:id", (req, res) => {
  const index = flights.findIndex(f => f.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Flight not found" });

  flights.splice(index, 1);
  res.json({ message: "Flight deleted" });
});

// SEARCH flights
router.get("/search", (req, res) => {
  const { origin, destination } = req.query;

  const result = flights.filter(f =>
    (!origin || f.origin.toLowerCase() === origin.toLowerCase()) &&
    (!destination || f.destination.toLowerCase() === destination.toLowerCase())
  );

  res.json(result);
});

module.exports = router;