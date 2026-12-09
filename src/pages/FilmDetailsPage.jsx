import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import Poster from '../components/Poster.jsx';
import Rating from '../components/Rating.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { useFilm } from '../hooks/useFilm.js';
import { deleteFilm } from '../services/filmService.js';
import { formatDuree, formatNote } from '../utils/format.js';
import { ROUTES, modificationUrl } from '../utils/routes.js';
import '../styles/details.css';

function FilmDetailsPage() {
  const { id } = useParams();
  return <FilmDetails key={id} id={id} />;
}

function FilmDetails({ id }) {
  const { film, loading, error, reload } = useFilm(id);
  const notFound = error?.status === 404;
  useDocumentTitle(film?.titre ?? (notFound ? 'Film introuvable' : 'Détails du film'));

  if (loading) {
    return (
      <div className="container page">
        <Loader label="Chargement du film…" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="container page status-page">
        <span className="status-page__icon">
          <Icon name="film" size={32} />
        </span>
        <h1>Film introuvable</h1>
        <p>Ce film n’existe pas ou a été supprimé du catalogue.</p>
        <Link to={ROUTES.films} className="btn btn--primary">
          <Icon name="arrow-left" size={18} />
          Retour au catalogue
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page">
        <ErrorMessage title="Impossible de charger ce film" error={error} onRetry={reload} />
      </div>
    );
  }

  return <FilmSheet film={film} />;
}

function FilmSheet({ film }) {
  const navigate = useNavigate();
  const { removeFavorite } = useFavorites();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const facts = [
    { icon: 'user', label: 'Réalisateur', value: film.realisateur },
    { icon: 'tag', label: 'Genre', value: film.genre },
    { icon: 'calendar', label: 'Année', value: film.annee },
    { icon: 'clock', label: 'Durée', value: formatDuree(film.duree) },
    { icon: 'star', label: 'Note', value: `${formatNote(film.note)} / 10` },
  ];

  async function handleDelete() {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteFilm(film.id);
      removeFavorite(film.id);
      navigate(ROUTES.films, {
        replace: true,
        state: { message: `« ${film.titre} » a été supprimé du catalogue.` },
      });
    } catch (err) {
      setDeleteError(err.message || 'La suppression a échoué. Réessayez.');
      setDeleting(false);
    }
  }

  function closeDialog() {
    setConfirmOpen(false);
    setDeleteError(null);
  }

  return (
    <article className="details page">
      {film.affiche && (
        <div
          className="details__backdrop"
          style={{ backgroundImage: `url("${film.affiche}")` }}
          aria-hidden="true"
        />
      )}

      <div className="container details__inner">
        <Link to={ROUTES.films} className="details__back">
          <Icon name="arrow-left" size={18} />
          Retour au catalogue
        </Link>

        <div className="details__layout">
          <Poster src={film.affiche} title={film.titre} className="details__poster" />

          <div className="details__info">
            <div className="details__badges">
              <span className="chip">{film.genre}</span>
              <Rating note={film.note} className="rating--lg" />
            </div>

            <h1 className="details__title">{film.titre}</h1>
            <p className="details__subtitle">
              Un film de {film.realisateur} · {film.annee}
            </p>

            <dl className="details__facts">
              {facts.map((fact) => (
                <div key={fact.label} className="fact">
                  <dt className="fact__label">
                    <Icon name={fact.icon} size={16} />
                    {fact.label}
                  </dt>
                  <dd className="fact__value">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="details__actions">
              <FavoriteButton film={film} variant="full" />
              <Link to={modificationUrl(film.id)} className="btn btn--secondary">
                <Icon name="edit" size={18} />
                Modifier
              </Link>
              <button type="button" className="btn btn--danger" onClick={() => setConfirmOpen(true)}>
                <Icon name="trash" size={18} />
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Supprimer ce film ?"
        message={`« ${film.titre} » sera définitivement retiré du catalogue.`}
        confirmLabel="Supprimer"
        busy={deleting}
        error={deleteError}
        onConfirm={handleDelete}
        onCancel={closeDialog}
      />
    </article>
  );
}

export default FilmDetailsPage;
