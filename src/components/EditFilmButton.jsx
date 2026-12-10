import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { modificationUrl } from '../utils/routes.js';

function EditFilmButton({ id, className = 'btn btn--secondary' }) {
  return (
    <Link to={modificationUrl(id)} className={className}>
      <Icon name="edit" size={18} />
      Modifier
    </Link>
  );
}

export default EditFilmButton;
