import Review from "../models/Review.js";

export const addReview = async (req, res) => {
  try {
    const { movieId, comment, rating } = req.body;
    const review = await Review.create({
      user: req.user._id,
      movieId,
      comment,
      rating,
    });
    res.status(201).json({ message: "Review added", review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReviewsByMovie = async (req, res) => {
  try {
    const reviews = await Review.find({ movieId: req.params.id }).populate("user", "name");
    res.status(200).json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
