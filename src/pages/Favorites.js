import { useEffect, useState } from "react";
import MovieGrid from "../components/MovieGrid";

function Favorites() {

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    const saved =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setMovies(saved);

  }, []);

  return (
    <div>

      <h2>My Favorites</h2>

      <MovieGrid movies={movies} />

    </div>
  );
}

export default Favorites;