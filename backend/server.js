const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Routes
app.use("/api/users", require("./routes/users"));
app.use("/api/lifeInsurance", require("./routes/lifeInsurance"));
app.use("/api/healthInsurance", require("./routes/healthInsurance"));
app.use("/api/mutualFunds", require("./routes/mutualFunds"));
app.use("/api/loans", require("./routes/loans"));
app.use("/api/bonds", require("./routes/bonds"));
app.use("/api/stocks", require("./routes/stocks"));
app.use("/api/fixedDeposits", require("./routes/fixedDeposits"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
