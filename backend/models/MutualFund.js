const mongoose = require("mongoose");

const mutualFundSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  fundType: String,
  fundName: String,
  sipAmount: String,
  sipDate: String,
  startDate: String,
  endDate: String,
  sipFrequency: String,
  nomineeName: String,
  nomineeRelation: String,
  nomineePan: String,
  nomineedob: String
});

module.exports = mongoose.model("MutualFund", mutualFundSchema);
