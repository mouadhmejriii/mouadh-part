import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';
import Poster from './Poster.jsx';
import Rating from './Rating.jsx';
import { filmUrl } from '../utils/routes.js';

function MovieCard({ film }) {
  const detailsUrl = filmUrl(film.id);

  return (
    <article className="movie-card">
      <div className="movie-card__media">
        <Link to={detailsUrl} tabIndex={-1} aria-hidden="true">
          <Poster src={film.affiche} title={film.titre} className="movie-card__poster" />
        </Link>
        <Rating note={film.note} className="movie-card__rating" />
        <FavoriteButton film={film} />
      </div>

      <div className="movie-card__body">
        <h3 className="movie-card__title" title={film.titre}>
          {film.titre}
        </h3>
        <p className="movie-card__meta">
          <span className="chip">{film.genre}</span>
          <span>{film.annee}</span>
        </p>
        <Link
          to={detailsUrl}
          className="btn btn--secondary movie-card__button"
          aria-label={`Voir les détails de ${film.titre}`}
        >
          Voir les détails
        </Link>
      </div>
    </article>
  );
}

export default MovieCard;
