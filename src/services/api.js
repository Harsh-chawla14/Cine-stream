import axios from "axios";

const API_KEY = "b0dd8a01547d31fa5e1a1facd9a5afb0";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3"
});

export const fetchPopularMovies = (page = 1) => {
  return api.get(`/movie/popular?api_key=${API_KEY}&page=${page}`);
};

export const searchMovies = (query, page = 1) => {
  return api.get(`/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`);
};

export const searchMovieByTitle = (title) => {
  return api.get(`/search/movie?api_key=${API_KEY}&query=${title}`);
};