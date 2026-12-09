import { useMemo } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import Icon from '../components/Icon.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import Notice from '../components/Notice.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFilms } from '../hooks/useFilms.js';
import { filterFilms, getGenres } from '../utils/filterFilms.js';
import { ROUTES } from '../utils/routes.js';

function messageAucunResultat(recherche, genre) {
  if (recherche && genre) {
    return `Aucun film du genre « ${genre} » ne correspond à « ${recherche} ».`;
  }
  if (genre) {
    return `Aucun film du genre « ${genre} » pour le moment.`;
  }
  return `Aucun titre ne correspond à « ${recherche} ». Vérifiez l’orthographe ou essayez un autre titre.`;
}

function FilmsPage() {
  useDocumentTitle('Films');
  const { films, loading, error, reload } = useFilms();

  const [searchParams, setSearchParams] = useSearchParams();
  const recherche = searchParams.get('q') ?? '';
  const genre = searchParams.get('genre') ?? '';

  function updateParam(name, value) {
    setSearchParams(
      (params) => {
        if (value) params.set(name, value);
        else params.delete(name);
        return params;
      },
      { replace: true },
    );
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  const location = useLocation();
  const navigate = useNavigate();
  const flashMessage = location.state?.message;

  function closeFlashMessage() {
    navigate(location.pathname + location.search, { replace: true });
  }

  const genres = useMemo(() => getGenres(films), [films]);
  const filmsAffiches = useMemo(
    () => filterFilms(films, { recherche, genre }),
    [films, recherche, genre],
  );

  let content;
  if (error) {
    content = (
      <ErrorMessage title="Impossible de charger les films" error={error} onRetry={reload} />
    );
  } else if (loading) {
    content = <MovieGrid films={[]} loading />;
  } else if (films.length === 0) {
    content = (
      <EmptyState
        title="Aucun film dans le catalogue"
        text="Le catalogue est vide pour le moment. Les films ajoutés apparaîtront ici."
      />
    );
  } else if (filmsAffiches.length === 0) {
    content = (
      <EmptyState icon="search" title="Aucun film trouvé" text={messageAucunResultat(recherche, genre)}>
        <button type="button" className="btn btn--primary" onClick={resetFilters}>
          Réinitialiser les filtres
        </button>
      </EmptyState>
    );
  } else {
    content = <MovieGrid films={filmsAffiches} />;
  }

  let subtitle = `${filmsAffiches.length} film(s) affiché(s) sur ${films.length}`;
  if (loading) subtitle = 'Chargement du catalogue…';
  else if (error) subtitle = 'Catalogue momentanément indisponible';

  return (
    <div className="container page">
      <PageHeader title="Catalogue des films" subtitle={subtitle}>
        <Link to={ROUTES.ajout} className="btn btn--primary">
          <Icon name="plus" size={18} />
          Ajouter un film
        </Link>
      </PageHeader>

      {flashMessage && <Notice message={flashMessage} onClose={closeFlashMessage} />}

      <div className="films-toolbar">
        <SearchBar value={recherche} onChange={(value) => updateParam('q', value)} />
        {!loading && !error && films.length > 0 && (
          <GenreFilter
            genres={genres}
            value={genre}
            onChange={(value) => updateParam('genre', value)}
            total={films.length}
          />
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        {!loading && !error && `${filmsAffiches.length} film(s) trouvé(s)`}
      </p>

      {content}
    </div>
  );
}

export default FilmsPage;
