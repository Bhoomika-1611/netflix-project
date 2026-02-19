const MovieCard = ({ movie, onClick }) => {
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <article
      className="movie-card"
      onClick={() => onClick(movie)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(movie)}
    >
      <div className="movie-card-poster">
        {posterUrl ? (
          <img src={posterUrl} alt={movie.Title} loading="lazy" />
        ) : (
          <div className="movie-card-placeholder">
            <span>No Poster</span>
          </div>
        )}
        <div className="movie-card-overlay">
          <h3 className="movie-card-title">{movie.Title}</h3>
          <span className="movie-card-year">{movie.Year}</span>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
