import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import FilmDetailsPage from './pages/FilmDetailsPage.jsx';
import FilmsPage from './pages/FilmsPage.jsx';
import HomePage from './pages/HomePage.jsx';
import IntegrationPage from './pages/IntegrationPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { ROUTES } from './utils/routes.js';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={ROUTES.accueil} element={<HomePage />} />
        <Route path={ROUTES.films} element={<FilmsPage />} />
        <Route path={ROUTES.details} element={<FilmDetailsPage />} />
        <Route path={ROUTES.favoris} element={<FavoritesPage />} />

        <Route path={ROUTES.ajout} element={<IntegrationPage mode="ajout" />} />
        <Route path={ROUTES.modification} element={<IntegrationPage mode="modification" />} />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
