const express = require("express");
const router = express.Router();
const { users } = require("../data");

// GET all users
router.get("/", (req, res) => {
  res.json(users);
});

// CREATE user
router.post("/", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const user = {
    id: users.length + 1,
    name,
    email
  };

  users.push(user);
  res.status(201).json(user);
});

module.exports = router;