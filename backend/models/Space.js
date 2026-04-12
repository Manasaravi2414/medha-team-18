const mongoose = require("mongoose");

const spaceSchema = new mongoose.Schema({
  spaceType: String,
  location: String,
  available: Boolean,
  price: Number,
  image: String,
  
});

module.exports = mongoose.model("Space", spaceSchema);