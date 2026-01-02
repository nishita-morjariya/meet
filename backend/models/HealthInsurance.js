const mongoose = require("mongoose");

const healthInsuranceSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  companyName: String,
  policyName: String,
  policyNumber: String,
  sumInsurance: String,
  premiumAmount: String,
  startDate: String,
  tenuar: String,
  renewalDate: String,
  familyMember1: String,
  familyMemberRelation1: String,
  familyMember2: String,
  familyMemberRelation2: String,
  familyMember3: String,
  familyMemberRelation3: String,
  familyMember4: String,
  familyMemberRelation4: String,
  familyMember5: String,
  familyMemberRelation5: String,
  paymentMode: String,
  documents: {
    panCard: String,
    aadharCard: String,
    chequeCopy: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("HealthInsurance", healthInsuranceSchema);
