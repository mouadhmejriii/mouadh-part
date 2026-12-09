import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import { useFavorites } from '../hooks/useFavorites.js';
import { ROUTES } from '../utils/routes.js';
import '../styles/favorites.css';

const LINKS = [
  { to: ROUTES.accueil, label: 'Accueil', end: true },
  { to: ROUTES.films, label: 'Films' },
];

function Navbar() {
  const { count } = useFavorites();

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo />
        <nav aria-label="Navigation principale">
          <ul className="navbar__links">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className="navbar__link">
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to={ROUTES.favoris} className="navbar__link">
                <Icon name="heart" size={18} />
                Favoris
                <span className={`navbar__badge ${count === 0 ? 'navbar__badge--empty' : ''}`}>
                  {count}
                  <span className="sr-only"> film(s)</span>
                </span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
