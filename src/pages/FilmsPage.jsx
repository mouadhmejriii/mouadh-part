import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFilms } from '../hooks/useFilms.js';

function FilmsPage() {
  useDocumentTitle('Films');
  const { films, loading, error, reload } = useFilms();

  let content;
  if (error) {
    content = (
      <ErrorMessage title="Impossible de charger les films" error={error} onRetry={reload} />
    );
  } else if (!loading && films.length === 0) {
    content = (
      <EmptyState
        title="Aucun film dans le catalogue"
        text="Le catalogue est vide pour le moment. Les films ajoutés apparaîtront ici."
      />
    );
  } else {
    content = <MovieGrid films={films} loading={loading} />;
  }

  return (
    <div className="container page">
      <PageHeader
        title="Catalogue des films"
        subtitle={loading ? 'Chargement du catalogue…' : `${films.length} film(s) disponible(s)`}
      />
      {content}
    </div>
  );
}

export default FilmsPage;
