const mongoose = require("mongoose");

const fixedDepositSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  amount: String,
  term: String,
  bankName: String,
  interestRate: String,
  startDate: String,
  maturityDate: String,
  paymentMode: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("FixedDeposit", fixedDepositSchema);
