const mongoose = require("mongoose");

const lifeInsuranceSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  companyName: String,
  policyName: String,
  policyNumber: String,
  sumInsurance: String,
  premiumAmount: String,
  startDate: String,
  lastPremiumDate: String,
  endDate: String,
  nomineeName: String,
  nomineeRelation: String,
  paymentMode: String,
  documents: {
    panCard: String,
    aadharCard: String,
    chequeCopy: String
  }
});

module.exports = mongoose.model("LifeInsurance", lifeInsuranceSchema);
