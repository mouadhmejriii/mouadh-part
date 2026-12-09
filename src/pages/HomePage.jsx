import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Icon from '../components/Icon.jsx';
import MovieGrid from '../components/MovieGrid.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFilms } from '../hooks/useFilms.js';
import { ROUTES } from '../utils/routes.js';
import '../styles/home.css';

const FEATURES = [
  {
    icon: 'film',
    title: 'Un catalogue complet',
    text: 'Parcourez tous les films avec leur affiche, leur genre, leur année et leur note sur 10.',
  },
  {
    icon: 'search',
    title: 'Recherche instantanée',
    text: 'Retrouvez un film par son titre et filtrez le catalogue par genre en un clic.',
  },
  {
    icon: 'heart',
    title: 'Vos coups de cœur',
    text: 'Ajoutez vos films préférés aux favoris : ils restent enregistrés sur votre appareil.',
  },
];

const TOP_COUNT = 4;

function HomePage() {
  useDocumentTitle('');
  const { films, loading, error, reload } = useFilms();

  const topFilms = [...films].sort((a, b) => b.note - a.note).slice(0, TOP_COUNT);

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__eyebrow">
            <Icon name="film" size={16} /> Votre cinémathèque personnelle
          </p>
          <h1 className="hero__title">
            Tous vos films, <span className="hero__highlight">au même endroit</span>.
          </h1>
          <p className="hero__text">
            CinéTech est une application de gestion de films : découvrez le catalogue, consultez la
            fiche détaillée de chaque film et gardez vos préférés à portée de main.
          </p>
          <div className="hero__actions">
            <Link to={ROUTES.films} className="btn btn--primary btn--lg">
              Découvrir les films
              <Icon name="arrow-right" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container features" aria-labelledby="features-title">
        <h2 id="features-title" className="section-title">
          Pourquoi CinéTech ?
        </h2>
        <ul className="features__grid">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="feature-card">
              <span className="feature-card__icon">
                <Icon name={feature.icon} size={22} />
              </span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__text">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container top-films" aria-labelledby="top-title">
        <div className="top-films__header">
          <h2 id="top-title" className="section-title">
            Les mieux notés
          </h2>
          <Link to={ROUTES.films} className="top-films__link">
            Tout voir <Icon name="arrow-right" size={16} />
          </Link>
        </div>
        {error ? (
          <ErrorMessage title="Impossible de charger les films" error={error} onRetry={reload} />
        ) : (
          <MovieGrid films={topFilms} loading={loading} skeletonCount={TOP_COUNT} />
        )}
      </section>
    </div>
  );
}

export default HomePage;
