import { Link, useNavigate } from 'react-router-dom';
import FilmForm from '../components/FilmForm.jsx';
import Icon from '../components/Icon.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useNotification } from '../hooks/useNotification.js';
import { createFilm } from '../services/filmService.js';
import { FILM_VIDE } from '../utils/filmValues.js';
import { ROUTES } from '../utils/routes.js';

function AddFilmPage() {
  const navigate = useNavigate();
  const { notify } = useNotification();

  async function handleSubmit(film) {
    const filmCree = await createFilm(film);
    notify(`« ${filmCree.titre} » a été ajouté.`);
    navigate(ROUTES.films);
  }

  return (
    <div className="container page page--narrow">
      <Link to={ROUTES.films} className="back-link">
        <Icon name="arrow-left" size={18} />
        Retour à la liste
      </Link>
      <PageHeader title="Ajouter un film" subtitle="Les champs marqués d’un * sont obligatoires." />
      <FilmForm
        initialValues={FILM_VIDE}
        onSubmit={handleSubmit}
        submitLabel="Ajouter le film"
        submittingLabel="Ajout en cours…"
        errorTitle="Impossible d’ajouter le film"
        cancelTo={ROUTES.films}
      />
    </div>
  );
}

export default AddFilmPage;
