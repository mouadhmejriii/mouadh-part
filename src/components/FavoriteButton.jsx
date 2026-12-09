import Icon from './Icon.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import '../styles/favorites.css';

function FavoriteButton({ film, variant = 'icon' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const actif = isFavorite(film.id);
  const className = `fav-btn fav-btn--${variant} ${actif ? 'fav-btn--active' : ''}`;

  if (variant === 'full') {
    return (
      <button type="button" className={`btn ${className}`} onClick={() => toggleFavorite(film.id)}>
        <Icon name="heart" size={18} filled={actif} />
        {actif ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => toggleFavorite(film.id)}
      aria-pressed={actif}
      aria-label={`Favori : ${film.titre}`}
      title={actif ? 'Retirer des favoris' : 'Ajouter aux favoris'}
    >
      <Icon name="heart" size={18} filled={actif} />
    </button>
  );
}

export default FavoriteButton;
