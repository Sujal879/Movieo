import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const MovieDetails = () => {
  const { id } = useParams();

  // REMOVED useAuth + token
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [similar, setSimilar] = useState([]);
  const [video, setVideo] = useState(null);
  const [reviews, setReviews] = useState([]);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovieData();
    fetchReviews();
  }, [id]);

  // --------------------- TMDB DATA ---------------------
  const fetchMovieData = async () => {
    try {
      const detailsRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      );
      const detailsData = await detailsRes.json();
      setMovie(detailsData);

      const castRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`
      );
      const castData = await castRes.json();
      setCast(castData.cast.slice(0, 8));

      const videoRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`
      );
      const videoData = await videoRes.json();
      const trailer = videoData.results.find((v) => v.type === "Trailer");
      setVideo(trailer?.key);

      const similarRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}`
      );
      const similarData = await similarRes.json();
      setSimilar(similarData.results.slice(0, 8));
    } catch (e) {
      console.log("Error loading movie:", e);
    } finally {
      setLoading(false);
    }
  };

  // --------------------- FETCH REVIEWS ---------------------
  const fetchReviews = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/reviews/${id}`);
      const data = await res.json();
      setReviews(data);
    } catch (e) {
      console.log("Review fetch error:", e);
    }
  };

  // --------------------- SUBMIT REVIEW (NO LOGIN REQUIRED) ---------------------
  const submitReview = async () => {
    if (!rating || rating < 1 || rating > 5 || !comment.trim()) {
      alert("Please add rating & comment!");
      return;
    }

    try {
      const res = await fetch(`${BACKEND_URL}/api/reviews/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        // REMOVED token
        body: JSON.stringify({
          movieId: id,
          rating,
          comment,
          username: "Guest User", // since no login
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setComment("");
        setRating(0);
        fetchReviews();
      } else {
        alert(data.message);
      }
    } catch (e) {
      console.log("Add review error:", e);
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (!movie) return <h2>No movie found</h2>;

  return (
    <div className="container text-white">
      {/* MOVIE HEADER */}
      <div className="row mb-4">
        <div className="col-md-4">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="img-fluid rounded"
            alt={movie.title}
          />
        </div>

        <div className="col-md-8">
          <h1>{movie.title}</h1>
          <p className="text-muted">{movie.release_date}</p>

          <h5>Overview</h5>
          <p>{movie.overview}</p>

          <h5>Genres</h5>
          <p>{movie.genres.map((g) => g.name).join(", ")}</p>

          <h5>Rating</h5>
          <p>⭐ {movie.vote_average}/10</p>
        </div>
      </div>

      {/* TRAILER */}
      {video && (
        <>
          <h3>Trailer</h3>
          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${video}`}
            allowFullScreen
            className="mb-4"
          ></iframe>
        </>
      )}

      {/* CAST */}
      <h3>Cast</h3>
      <div className="d-flex overflow-auto mb-4">
        {cast.map((actor) => (
          <div key={actor.id} className="me-3 text-center">
            <img
              src={
                actor.profile_path
                  ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                  : "/noimage.png"
              }
              className="rounded"
              width="120"
            />
            <p>{actor.name}</p>
          </div>
        ))}
      </div>

      {/* REVIEWS - ALWAYS VISIBLE */}
      <h2 className="mt-5">User Reviews</h2>

      <div className="card bg-dark p-3 mb-4">
        <h4>Add Review</h4>

        <label className="mt-2">Rating (1–5)</label>
        <input
          type="number"
          className="form-control"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        />

        <label className="mt-3">Comment</label>
        <textarea
          className="form-control"
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>

        <button onClick={submitReview} className="btn btn-primary mt-3">
          Submit Review
        </button>
      </div>

      {/* Review List */}
      <div className="mb-5">
        {reviews.length > 0 ? (
          reviews.map((r) => (
            <div key={r._id} className="card bg-secondary p-3 mb-3">
              <h5>{r.username || "Guest User"}</h5>
              <p>⭐ {r.rating}</p>
              <p>{r.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>

      {/* SIMILAR MOVIES */}
      <h3>Similar Movies</h3>
      <div className="d-flex overflow-auto">
        {similar.map((m) => (
          <a key={m.id} href={`/movie/${m.id}`} className="me-3">
            <img
              src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
              className="rounded"
            />
          </a>
        ))}
      </div>
    </div>
  );
};

export default MovieDetails;
