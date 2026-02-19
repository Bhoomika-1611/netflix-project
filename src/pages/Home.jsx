import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import MovieDetailsModal from '../components/MovieDetailsModal';
import Spinner from '../components/Spinner';
import { searchMovies, getMovieById } from '../api/omdb';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('avengers');
  const [inputValue, setInputValue] = useState('avengers');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const fetchMovies = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await searchMovies(searchQuery);
      if (data.Response === 'True') {
        setMovies(data.Search || []);
      } else {
        setMovies([]);
        setError(data.Error || 'No movies found');
      }
    } catch (err) {
      setError('Failed to load movies. Please check your connection and try again.');
      setMovies([]);
    } finally {
      setIsLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      setSearchQuery(trimmed);
    }
  };

  const handleMovieClick = async (movie) => {
    setSelectedMovie(null);
    setModalLoading(true);
    try {
      const details = await getMovieById(movie.imdbID);
      if (details.Response === 'True') {
        setSelectedMovie(details);
      }
    } catch {
      setSelectedMovie(movie);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="home-page">
      <Navbar />
      <header className="hero">
        <h1>Welcome back</h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search for movies..."
            className="search-input"
            aria-label="Search movies"
          />
          <button type="submit" className="btn-search">
            Search
          </button>
        </form>
      </header>

      <main className="content">
        {isLoading ? (
          <Spinner />
        ) : error ? (
          <div className="error-message" role="alert">
            <p>{error}</p>
            <button
              className="btn-retry"
              onClick={() => fetchMovies()}
            >
              Try Again
            </button>
          </div>
        ) : (
          <MovieRow
            movies={movies}
            title={searchQuery ? `Results for "${searchQuery}"` : 'Movies'}
            onMovieClick={handleMovieClick}
          />
        )}
      </main>

      {modalLoading && (
        <div className="modal-backdrop modal-loading">
          <div className="spinner"></div>
        </div>
      )}
      {selectedMovie && !modalLoading && (
        <MovieDetailsModal movie={selectedMovie} onClose={closeModal} />
      )}
    </div>
  );
};

export default Home;
