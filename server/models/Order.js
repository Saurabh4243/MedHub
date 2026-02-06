const mongoose = require("mongoose");

module.exports = mongoose.model("Order",
  new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    medicines: Array,
    totalAmount: Number,
    status: { type: String, default: "Pending" }
  })
);