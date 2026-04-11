const mongoose = require("mongoose");

const spaceSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  price: Number,
  purpose: String,
  image: String,
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

module.exports = mongoose.model("Space", spaceSchema);