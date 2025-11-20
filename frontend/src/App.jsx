import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Movies from "./pages/Movies";
import Trending from "./pages/Trending";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar />

      <div className="main-wrapper mt-4">
        <Routes>

          {/* Public Pages */}
          <Route path="/" element={<Home />} />

          {/* Movies + Trending (Now fully public, No ProtectedRoute) */}
          <Route path="/movies" element={<Movies />} />
          <Route path="/trending" element={<Trending />} />

          {/* Movie details - public */}
          <Route path="/movie/:id" element={<MovieDetails />} />

          {/* Profile page - public */}
          <Route path="/profile" element={<Profile />} />

          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
