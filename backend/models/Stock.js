const mongoose = require("mongoose");

const stockSchema = new mongoose.Schema({
  userName: String,
  emailId: String,
  stockName: String,
  symbol: String,
  buyPrice: String,
  quantity: String,
  brokerName: String,
  purchaseDate: String,
  paymentMode: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Stock", stockSchema);
