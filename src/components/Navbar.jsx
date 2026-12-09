import { useEffect, useState } from 'react';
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
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo />

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          {count > 0 && !menuOpen && (
            <span className="navbar__toggle-badge" aria-hidden="true">
              {count}
            </span>
          )}
        </button>

        <nav
          id="menu-principal"
          className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}
          aria-label="Navigation principale"
        >
          <ul className="navbar__links">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.end} className="navbar__link" onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to={ROUTES.favoris} className="navbar__link" onClick={closeMenu}>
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
