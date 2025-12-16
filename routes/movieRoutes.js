const express = require("express");
const Movie = require("../models/Movie");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

router.post("/", protect, async (req, res) => {
  const movie = await Movie.create(req.body);
  res.json(movie);
});

module.exports = router;
