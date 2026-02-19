import axios from 'axios';

const API_KEY = 'e1714a15';
const BASE_URL = 'https://www.omdbapi.com';

// Fetch movies by search term
export const searchMovies = async (query) => {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      s: query || 'avengers',
    },
  });
  return response.data;
};

// Fetch single movie details by ID
export const getMovieById = async (imdbId) => {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      i: imdbId,
    },
  });
  return response.data;
};
