import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

// ADD REVIEW (Guest allowed)
router.post("/add", async (req, res) => {
  try {
    const { movieId, rating, comment, username } = req.body;

    if (!movieId || !rating || !comment) {
      return res.status(400).json({ message: "All fields required" });
    }

    const review = new Review({
      movieId,
      rating,
      comment,
      username: username || "Guest User",
    });

    await review.save();
    res.status(201).json({ message: "Review added", review });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET REVIEWS FOR MOVIE
router.get("/:movieId", async (req, res) => {
  try {
    const reviews = await Review.find({ movieId: req.params.movieId })
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
