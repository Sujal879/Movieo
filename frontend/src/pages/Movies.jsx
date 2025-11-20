import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import "./Movies.css";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  // Fetch Trending Movies
  const fetchTrending = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
      );
      setMovies(res.data.results);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Search Movies
  const searchMovies = async () => {
    if (!query.trim()) return fetchTrending();

    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      );
      setMovies(res.data.results);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Enter key search
  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchMovies();
  };

  useEffect(() => {
    fetchTrending();
  }, []);

  return (
    <div className="movies-container">
      
      {/* Search Bar */}
      <div className="search-box">
        <input
          type="text"
          className="form-control"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button className="btn btn-info" onClick={searchMovies}>
          Search
        </button>
      </div>

      {/* Loader */}
      {loading && <h3 className="text-center text-light mt-3">Loading...</h3>}

      {/* Movie Grid */}
      <div className="movie-grid">
        {!loading && movies.length > 0 ? (
          movies.map((m) => <MovieCard key={m.id} movie={m} />)
        ) : (
          !loading && <p className="text-center text-light mt-4">No movies found</p>
        )}
      </div>

    </div>
  );
};

export default Movies;
