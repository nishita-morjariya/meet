const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get user by email
router.get("/", async (req, res) => {
  const { email } = req.query;
  try {
    const users = await User.find({ email });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
