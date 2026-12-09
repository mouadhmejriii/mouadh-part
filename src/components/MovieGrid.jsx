import MovieCard from './MovieCard.jsx';
import '../styles/films.css';

function MovieGrid({ films, loading = false, skeletonCount = 8 }) {
  if (loading) {
    return (
      <ul className="movie-grid" aria-busy="true" aria-label="Chargement des films">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <li key={index} className="movie-skeleton">
            <div className="movie-skeleton__poster" />
            <div className="movie-skeleton__line" />
            <div className="movie-skeleton__line movie-skeleton__line--short" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="movie-grid">
      {films.map((film, index) => (
        <li key={film.id} className="movie-grid__item" style={{ '--index': index }}>
          <MovieCard film={film} />
        </li>
      ))}
    </ul>
  );
}

export default MovieGrid;
