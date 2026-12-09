import '../styles/filters.css';

function GenreFilter({ genres, value, onChange, total }) {
  const options = [{ nom: '', label: 'Tous', total }, ...genres];

  return (
    <div className="genre-filter" role="group" aria-label="Filtrer par genre">
      {options.map((option) => {
        const actif = option.nom === value;
        return (
          <button
            key={option.nom || 'tous'}
            type="button"
            className={`genre-filter__chip ${actif ? 'genre-filter__chip--active' : ''}`}
            aria-pressed={actif}
            onClick={() => onChange(option.nom)}
          >
            {option.label ?? option.nom}
            <span className="genre-filter__count">{option.total}</span>
          </button>
        );
      })}
    </div>
  );
}

export default GenreFilter;
