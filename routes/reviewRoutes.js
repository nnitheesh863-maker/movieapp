const express = require("express");
const Review = require("../models/Review");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  const review = await Review.create({
    ...req.body,
    userId: req.user.id
  });
  res.json(review);
});

module.exports = router;
