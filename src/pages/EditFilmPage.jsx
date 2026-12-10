import { Link, useNavigate, useParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FilmForm from '../components/FilmForm.jsx';
import Icon from '../components/Icon.jsx';
import Loader from '../components/Loader.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useFilm } from '../hooks/useFilm.js';
import { useNotification } from '../hooks/useNotification.js';
import { updateFilm } from '../services/filmService.js';
import { filmVersValeurs } from '../utils/filmValues.js';
import { filmUrl, ROUTES } from '../utils/routes.js';

function EditFilmPage() {
  const { id } = useParams();
  return <EditFilm key={id} id={id} />;
}

function EditFilm({ id }) {
  const navigate = useNavigate();
  const { notify } = useNotification();
  const { film, loading, error, reload } = useFilm(id);

  async function handleSubmit(valeurs) {
    const filmModifie = await updateFilm(id, valeurs);
    notify(`« ${filmModifie.titre} » a été modifié.`);
    navigate(filmUrl(id));
  }

  if (loading) return <Loader label="Chargement du film…" />;

  if (error) {
    const introuvable = error.status === 404;
    return (
      <div className="container page">
        <ErrorMessage
          title={introuvable ? 'Film introuvable' : 'Impossible de charger le film'}
          error={error}
          onRetry={introuvable ? undefined : reload}
        >
          <Link to={ROUTES.films} className="btn btn--ghost">
            <Icon name="arrow-left" size={18} />
            Retour à la liste
          </Link>
        </ErrorMessage>
      </div>
    );
  }

  return (
    <div className="container page page--narrow">
      <Link to={filmUrl(id)} className="back-link">
        <Icon name="arrow-left" size={18} />
        Retour au film
      </Link>
      <PageHeader title="Modifier le film" subtitle={`Modification de « ${film.titre} »`} />
      <FilmForm
        initialValues={filmVersValeurs(film)}
        onSubmit={handleSubmit}
        submitLabel="Enregistrer les modifications"
        submittingLabel="Enregistrement…"
        errorTitle="Impossible de modifier le film"
        cancelTo={filmUrl(id)}
      />
    </div>
  );
}

export default EditFilmPage;
