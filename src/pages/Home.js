import { useEffect, useState } from "react";
import { fetchPopularMovies, searchMovies, searchMovieByTitle } from "../services/api";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import MoodMatcher from "../components/MoodMatcher";
import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

function Home() {

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  useInfiniteScroll(() => {
    setPage(prev => prev + 1);
  });

  useEffect(() => {

    const loadMovies = async () => {

      let res;

      if (debouncedSearch) {
        res = await searchMovies(debouncedSearch, page);
      } else {
        res = await fetchPopularMovies(page);
      }

      setMovies(prev => [...prev, ...res.data.results]);
    };

    loadMovies();

  }, [page, debouncedSearch]);

  const handleMoodSearch = async (title) => {

    const res = await searchMovieByTitle(title);

    setMovies(res.data.results);
  };

  return (
    <div>

      <SearchBar search={search} setSearch={setSearch} />

      <MoodMatcher onMovieFound={handleMoodSearch} />

      <MovieGrid movies={movies} />

    </div>
  );
}

export default Home;