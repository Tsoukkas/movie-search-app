const mongoose = require("mongoose");


const favouriteSchema = new mongoose.Schema({
  movieId: { type: Number, required: true },
  title: { type: String, required: true },
  poster_path: { type: String },
  userId: { type: String, required: true },
});

module.exports = mongoose.model("Favourite", favouriteSchema);
