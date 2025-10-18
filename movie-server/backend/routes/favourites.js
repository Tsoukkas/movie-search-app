const express = require("express");
const Favourite = require('../models/Favourite');

const fs = require('fs');
console.log(fs.existsSync(__dirname + '/../models/Favourite.js'));

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { movieId, title, poster_path, userId } = req.body;
    const exists = await Favourite.findOne({ movieId, userId });
    if (exists) return res.status(400).json({ message: "Already in favourites" });

    const fav = new Favourite({ movieId, title, poster_path, userId });
    await fav.save();
    res.status(201).json(fav);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const favs = await Favourite.find({ userId: req.params.userId });
    res.json(favs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
