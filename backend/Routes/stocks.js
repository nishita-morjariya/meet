const express = require("express");
const router = express.Router();
const Stocks = require("../models/Stocks");

router.get("/", async (req, res) => {
  const { emailId } = req.query;
  try {
    const policies = await Stocks.find({ emailId });
    res.json(policies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
