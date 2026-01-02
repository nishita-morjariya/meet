const express = require("express");
const router = express.Router();
const LifeInsurance = require("../models/LifeInsurance");

router.get("/", async (req, res) => {
  const { emailId } = req.query;
  try {
    const policies = await LifeInsurance.find({ emailId });
    res.json(policies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
