const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  spaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Space"
  },
  date: Date,
  duration: String
});

module.exports = mongoose.model("Booking", bookingSchema);