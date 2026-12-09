import { NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { ROUTES } from '../utils/routes.js';

const LINKS = [
  { to: ROUTES.accueil, label: 'Accueil', end: true },
  { to: ROUTES.films, label: 'Films' },
];

function Navbar() {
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
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
