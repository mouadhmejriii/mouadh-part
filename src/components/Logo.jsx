import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/routes.js';

function Logo() {
  return (
    <Link to={ROUTES.accueil} className="logo" aria-label="CinéTech, retour à l'accueil">
      <svg className="logo__mark" viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="var(--color-surface-2)" />
        <path d="M14 26h36v22a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V26z" fill="var(--color-accent)" />
        <path d="M13 17.5l34-6.5 1.5 7.8-34 6.5z" fill="var(--color-text)" />
        <path
          d="M21 16l4.5 7M31 14l4.5 7M41 12l4.5 7"
          stroke="var(--color-surface-2)"
          strokeWidth="3"
        />
        <path d="M28 33l10 6-10 6z" fill="var(--color-surface-2)" />
      </svg>
      <span className="logo__text">
        Ciné<span className="logo__accent">Tech</span>
      </span>
    </Link>
  );
}

export default Logo;
