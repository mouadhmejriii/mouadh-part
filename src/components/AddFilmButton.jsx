import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { ROUTES } from '../utils/routes.js';

function AddFilmButton({ className = 'btn btn--primary' }) {
  return (
    <Link to={ROUTES.ajout} className={className}>
      <Icon name="plus" size={18} />
      Ajouter un film
    </Link>
  );
}

export default AddFilmButton;
