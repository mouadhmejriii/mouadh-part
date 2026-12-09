import Icon from './Icon.jsx';
import '../styles/filters.css';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar" role="search">
      <label htmlFor="film-search" className="sr-only">
        Rechercher un film par titre
      </label>
      <Icon name="search" size={18} className="search-bar__icon" />
      <input
        id="film-search"
        type="search"
        className="search-bar__input"
        placeholder="Rechercher un film par titre…"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => onChange('')}
          aria-label="Effacer la recherche"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
