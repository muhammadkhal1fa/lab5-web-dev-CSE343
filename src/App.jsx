import { useState } from "react";
import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Inception",
      rating: 5,
      review: "Mind-bending plot and amazing soundtrack.",
    },
    {
      id: 2,
      title: "Interstellar",
      rating: 4,
      review: "Emotional sci-fi journey with stunning visuals.",
    },
  ]);

  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  function handleAddMovie(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newMovie = {
      id: Date.now(),
      title: trimmedTitle,
      rating: Number(rating),
      review: review.trim(),
    };

    setMovies([...movies, newMovie]);
    setTitle("");
    setRating(5);
    setReview("");
  }

  function handleRemoveMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Movies Watch List</h1>
        <p>Save the movies you watched with star ratings and reviews.</p>
      </header>

      <form className="movie-form" onSubmit={handleAddMovie}>
        <h2>Add a Movie</h2>

        <label htmlFor="title">Movie Title</label>
        <input
          id="title"
          type="text"
          placeholder="e.g., The Dark Knight"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Star Rating</label>
        <div className="star-picker">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={star <= rating ? "star-btn active" : "star-btn"}
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} stars`}
            >
              ⭐
            </button>
          ))}
          <span className="rating-label">{rating} / 5</span>
        </div>

        <label htmlFor="review">Review Comment</label>
        <textarea
          id="review"
          rows="2"
          placeholder="Write a short review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
        />

        <button type="submit" className="add-btn">
          Add Movie
        </button>
      </form>

      <section className="movie-list">
        <h2>Watched Movies ({movies.length})</h2>
        {movies.length === 0 ? (
          <p className="empty-state">No movies yet. Add one above!</p>
        ) : (
          movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onRemove={handleRemoveMovie}
            />
          ))
        )}
      </section>
    </div>
  );
}

export default App;
