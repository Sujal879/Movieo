import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section text-center">
        <h1 className="hero-title">🎬 Welcome to Movieo</h1>
        <p className="hero-sub">
          Discover movies, rate them, and read reviews from real users.
        </p>

        <Link to="/movies" className="btn btn-primary btn-lg mt-4">
          Explore Movies
        </Link>
      </section>

      {/* FEATURES */}
      <section className="feature-section mt-5">
        <div className="row justify-content-center">

          <div className="col-md-4">
            <div className="feature-card">
              <h3>⭐ Ratings</h3>
              <p>Rate your favourite movies and share your experience.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>📝 Reviews</h3>
              <p>Read detailed reviews from Movieo community.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h3>🔍 Search</h3>
              <p>Find movies easily using our powerful search system.</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;
