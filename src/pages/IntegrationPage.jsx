import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { ROUTES, filmUrl } from '../utils/routes.js';

const CONTENUS = {
  ajout: {
    titre: 'Ajouter un film',
    texte: 'Le formulaire d’ajout sera fourni par le module de Yahia lors de l’intégration.',
  },
  modification: {
    titre: 'Modifier le film',
    texte: 'Le formulaire de modification sera fourni par le module de Yahia lors de l’intégration.',
  },
};

function IntegrationPage({ mode }) {
  const { id } = useParams();
  const contenu = CONTENUS[mode];
  useDocumentTitle(contenu.titre);

  const retour = id ? filmUrl(id) : ROUTES.films;

  return (
    <div className="container page status-page">
      <span className="status-page__icon">
        <Icon name={mode === 'ajout' ? 'plus' : 'edit'} size={32} />
      </span>
      <h1>{contenu.titre}</h1>
      <p>{contenu.texte}</p>
      <Link to={retour} className="btn btn--primary">
        <Icon name="arrow-left" size={18} />
        Retour
      </Link>
    </div>
  );
}

export default IntegrationPage;
