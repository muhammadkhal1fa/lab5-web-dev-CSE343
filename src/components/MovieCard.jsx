function MovieCard({ movie, onRemove }) {
  return (
    <div className="movie-card">
      <div className="movie-header">
        <div>
          <h3>{movie.title}</h3>
          <p className="movie-rating">
            {"⭐".repeat(movie.rating)} <span>({movie.rating}/5)</span>
          </p>
        </div>
        <button className="remove-btn" onClick={() => onRemove(movie.id)}>
          Remove
        </button>
      </div>
      <p className="movie-review">
        {movie.review ? movie.review : "No review added."}
      </p>
    </div>
  );
}

export default MovieCard;
