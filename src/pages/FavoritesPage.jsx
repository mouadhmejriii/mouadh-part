import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFavorites } from '../hooks/useFavorites.js';
import { useFilms } from '../hooks/useFilms.js';
import { ROUTES } from '../utils/routes.js';

function FavoritesPage() {
  useDocumentTitle('Mes favoris');
  const { films, loading, error, reload } = useFilms();
  const { favoriteIds, isFavorite, keepOnlyExisting } = useFavorites();

  useEffect(() => {
    if (!loading && !error) {
      keepOnlyExisting(films.map((film) => film.id));
    }
  }, [films, loading, error, keepOnlyExisting]);

  const favoris = useMemo(() => films.filter((film) => isFavorite(film.id)), [films, isFavorite]);

  let content;
  if (error) {
    content = (
      <ErrorMessage title="Impossible de charger vos favoris" error={error} onRetry={reload} />
    );
  } else if (loading) {
    content = <MovieGrid films={[]} loading skeletonCount={Math.max(favoriteIds.length, 1)} />;
  } else if (favoris.length === 0) {
    content = (
      <EmptyState
        icon="heart"
        title="Aucun favori pour le moment"
        text="Cliquez sur le cœur d’un film pour le retrouver ici, même après avoir fermé le navigateur."
      >
        <Link to={ROUTES.films} className="btn btn--primary">
          Découvrir les films
        </Link>
      </EmptyState>
    );
  } else {
    content = <MovieGrid films={favoris} />;
  }

  let subtitle = `${favoris.length} film(s) dans vos favoris`;
  if (loading) subtitle = 'Chargement…';
  else if (error) subtitle = 'Favoris momentanément indisponibles';

  return (
    <div className="container page">
      <PageHeader title="Mes favoris" subtitle={subtitle} />
      {content}
    </div>
  );
}

export default FavoritesPage;
