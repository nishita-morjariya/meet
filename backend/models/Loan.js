const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  loanType: String,
  amount: String,
  interestRate: String,
  tenure: String,
  bankName: String,
  startDate: String,
  loanAccountNumber: String,
  paymentMode: String
});

module.exports = mongoose.model("Loan", loanSchema);
