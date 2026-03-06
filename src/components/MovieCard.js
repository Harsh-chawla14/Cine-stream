import { useState, useEffect } from "react";

const IMG_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {

  const [fav, setFav] = useState(false);

  useEffect(() => {

    const saved = JSON.parse(localStorage.getItem("favorites")) || [];

    setFav(saved.some(m => m.id === movie.id));

  }, [movie.id]);

  const toggleFavorite = () => {

    let saved = JSON.parse(localStorage.getItem("favorites")) || [];

    if (fav) {
      saved = saved.filter(m => m.id !== movie.id);
    } else {
      saved.push(movie);
    }

    localStorage.setItem("favorites", JSON.stringify(saved));

    setFav(!fav);
  };

  return (
    <div className="movie-card">

      <img
        src={IMG_URL + movie.poster_path}
        alt={movie.title}
        loading="lazy"
      />

      <h3>{movie.title}</h3>

      <p>{movie.release_date?.split("-")[0]}</p>

      <p>⭐ {movie.vote_average}</p>

      <button onClick={toggleFavorite}>
        {fav ? "❤️" : "🤍"}
      </button>

    </div>
  );
}

export default MovieCard;