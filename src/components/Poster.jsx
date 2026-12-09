import { useState } from 'react';
import Icon from './Icon.jsx';

function Poster({ src, title, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`poster poster--fallback ${className}`}
        role="img"
        aria-label={`Affiche indisponible pour ${title}`}
      >
        <Icon name="film" size={40} />
        <span>{title}</span>
      </div>
    );
  }

  return (
    <img
      className={`poster ${className}`}
      src={src}
      alt={`Affiche du film ${title}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default Poster;
