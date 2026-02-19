import MovieCard from './MovieCard';

const MovieRow = ({ movies, title, onMovieClick }) => {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="movie-row">
      <h2 className="movie-row-title">{title}</h2>
      <div className="movie-row-scroll">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </section>
  );
};

export default MovieRow;
