const mongoose = require("mongoose");

const bondSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  bondName: String,
  issuer: String,
  faceValue: String,
  interestRate: String,
  purchaseDate: String,
  maturityDate: String,
  quantity: String,
  paymentMode: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Bond", bondSchema);
