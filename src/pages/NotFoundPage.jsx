import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { ROUTES } from '../utils/routes.js';

function NotFoundPage() {
  useDocumentTitle('Page introuvable');

  return (
    <div className="container page status-page">
      <span className="status-page__icon">
        <Icon name="film" size={32} />
      </span>
      <h1>Page introuvable</h1>
      <p>Cette page n’existe pas ou a été déplacée.</p>
      <Link to={ROUTES.accueil} className="btn btn--primary">
        <Icon name="arrow-left" size={18} />
        Retour à l’accueil
      </Link>
    </div>
  );
}

export default NotFoundPage;
