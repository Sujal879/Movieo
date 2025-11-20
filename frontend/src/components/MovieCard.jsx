import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="card movie-card shadow-sm">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        className="card-img-top"
        alt={movie.title}
      />

      <div className="card-body">
        <h5 className="card-title">{movie.title}</h5>
        <p className="text-muted">⭐ {movie.vote_average}</p>

        {/* ⭐ NEW: View Details Button */}
        <Link to={`/movie/${movie.id}`} className="btn btn-dark w-100">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
