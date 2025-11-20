import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const Trending = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "66caf493fa5de72d227a184c54821abe";

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
        );
        const data = await res.json();
        setTrending(data.results || []);
      } catch (err) {
        console.log("Error loading trending:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🔥 Trending Movies</h2>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : trending.length === 0 ? (
        <p className="text-center">No trending movies found.</p>
      ) : (
        <div className="row">
          {trending.map((movie) => (
            <div key={movie.id} className="col-md-3 mb-4">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trending;
