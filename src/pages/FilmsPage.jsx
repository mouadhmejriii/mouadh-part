import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import PageHeader from '../components/PageHeader.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFilms } from '../hooks/useFilms.js';
import { filterFilms } from '../utils/filterFilms.js';

function FilmsPage() {
  useDocumentTitle('Films');
  const { films, loading, error, reload } = useFilms();

  const [searchParams, setSearchParams] = useSearchParams();
  const recherche = searchParams.get('q') ?? '';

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

  const filmsAffiches = useMemo(() => filterFilms(films, { recherche }), [films, recherche]);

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
      <EmptyState
        icon="search"
        title="Aucun film trouvé"
        text={`Aucun titre ne correspond à « ${recherche} ». Vérifiez l’orthographe ou essayez un autre titre.`}
      >
        <button type="button" className="btn btn--primary" onClick={resetFilters}>
          Effacer la recherche
        </button>
      </EmptyState>
    );
  } else {
    content = <MovieGrid films={filmsAffiches} />;
  }

  const subtitle = loading
    ? 'Chargement du catalogue…'
    : `${filmsAffiches.length} film(s) affiché(s) sur ${films.length}`;

  return (
    <div className="container page">
      <PageHeader title="Catalogue des films" subtitle={subtitle} />

      <div className="films-toolbar">
        <SearchBar value={recherche} onChange={(value) => updateParam('q', value)} />
      </div>

      <p className="sr-only" aria-live="polite">
        {!loading && !error && `${filmsAffiches.length} film(s) trouvé(s)`}
      </p>

      {content}
    </div>
  );
}

export default FilmsPage;
