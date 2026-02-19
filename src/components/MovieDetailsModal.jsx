import { useEffect } from 'react';

const MovieDetailsModal = ({ movie, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!movie) return null;

  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-body">
          <div className="modal-poster">
            {posterUrl ? (
              <img src={posterUrl} alt={movie.Title} />
            ) : (
              <div className="modal-poster-placeholder">No Poster</div>
            )}
          </div>
          <div className="modal-info">
            <h2 id="modal-title" className="modal-title">
              {movie.Title}
            </h2>
            <p className="modal-year">({movie.Year})</p>
            {movie.Ratings && movie.Ratings.length > 0 && (
              <p className="modal-rating">
                <strong>Rating:</strong>{' '}
                {movie.Ratings[0].Value} {movie.Ratings[0].Source}
              </p>
            )}
            {movie.Genre && (
              <p className="modal-genre">
                <strong>Genre:</strong> {movie.Genre}
              </p>
            )}
            {movie.Actors && (
              <p className="modal-actors">
                <strong>Actors:</strong> {movie.Actors}
              </p>
            )}
            {movie.Plot && (
              <p className="modal-plot">
                <strong>Plot:</strong> {movie.Plot}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsModal;
