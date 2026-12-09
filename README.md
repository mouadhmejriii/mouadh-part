# CinéTech — Gestion de films (partie Mouadh)

Application web React de gestion de films. Ce dépôt contient la partie **interface et affichage des films**, développée par **Mouadh**.
La partie API REST, opérations CRUD, formulaires d’ajout/modification et validation est développée séparément par **Yahia**. Les deux parties seront réunies lors de l’intégration (voir [INTEGRATION.md](INTEGRATION.md)).

## Fonctionnalités

| Page | URL | Contenu |
|------|-----|---------|
| Accueil | `/` | Nom et logo, présentation de l’application, bouton **Découvrir les films**, aperçu des films les mieux notés |
| Liste des films | `/films` | Cartes avec affiche, titre, genre, année et note sur 10 ; **recherche par titre** ; **filtre par genre** ; message si aucun film n’est trouvé |
| Détails d’un film | `/films/:id` | Titre, affiche, réalisateur, genre, année, durée, note ; boutons **Modifier** et **Supprimer** |
| Mes favoris (bonus) | `/favoris` | Films ajoutés aux favoris (Context API + `localStorage`) |
| Ajouter un film | `/films/ajouter` | *Point d’intégration* : formulaire fourni par Yahia |
| Modifier un film | `/films/:id/modifier` | *Point d’intégration* : formulaire fourni par Yahia |

Autres points :

- **Favoris** : cœur sur chaque carte, ajout/retrait, compteur dans la navigation, sauvegarde dans le navigateur.
- **Recherche et filtre** gardés dans l’URL (`/films?q=matrix&genre=Action`) : ils survivent au rechargement et au bouton Retour.
- **Recherche tolérante** : sans tenir compte des majuscules ni des accents (« comedie » trouve « Comédie »).
- **États de chargement** (cartes « squelettes », indicateur), **messages d’erreur** avec bouton Réessayer, page **Film introuvable**.
- **Suppression** avec boîte de confirmation, puis retour au catalogue avec un message.
- **Responsive** : mobile (menu hamburger), tablette et PC.
- **Accessibilité** : navigation au clavier, focus visible, textes pour lecteurs d’écran, contrastes suffisants, animations réduites si le système le demande (`prefers-reduced-motion`).

## Technologies

- React 19 (JavaScript, sans TypeScript)
- Vite 8
- React Router 7
- Context API (favoris)
- HTML5 / CSS3 (CSS natif avec variables, sans framework CSS)
- ESLint (vérification du code et des imports)

## Installation et démarrage

Prérequis : **Node.js 20.19 ou plus récent** (ou 22.12+) et npm.

```bash
npm install
npm run dev
```

Puis ouvrir l’adresse affichée dans le terminal (par défaut <http://localhost:5173>).

### Scripts disponibles

| Commande | Rôle |
|----------|------|
| `npm run dev` | Lance le serveur de développement (rechargement automatique) |
| `npm run build` | Crée la version de production dans `dist/` |
| `npm run preview` | Sert la version de production en local |
| `npm run lint` | Vérifie le code (imports inutilisés, variables non définies, règles des hooks React) |

## Données de démonstration

L’API de Yahia n’étant pas encore disponible, l’interface utilise **temporairement** des données de démonstration :

- `src/services/demoFilms.js` : 14 films de démonstration (**pas des données définitives**) ;
- `src/services/mockFilmApi.js` : implémentation en mémoire des 5 fonctions du contrat, avec un petit délai pour simuler le réseau.

Les modifications faites avec ces données (ex. suppression) sont perdues au rechargement de la page. Lors de l’intégration, ces deux fichiers sont remplacés par le service API de Yahia en **changeant une seule ligne** dans `src/services/filmService.js`. Toute la procédure est décrite dans [INTEGRATION.md](INTEGRATION.md).

Les affiches de démonstration sont chargées depuis le serveur d’images de TMDB. Si une affiche ne se charge pas, un visuel de remplacement s’affiche.

## Structure du projet

```
gestion-films-mouadh/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          Composants réutilisables
│   │   ├── Layout.jsx           structure commune (navigation, contenu, pied de page)
│   │   ├── Navbar.jsx           navigation + menu mobile + compteur de favoris
│   │   ├── Footer.jsx, Logo.jsx, Icon.jsx (icônes SVG)
│   │   ├── MovieCard.jsx        carte d'un film
│   │   ├── MovieGrid.jsx        grille de cartes + squelettes de chargement
│   │   ├── Poster.jsx           affiche avec visuel de remplacement
│   │   ├── Rating.jsx           note sur 10
│   │   ├── SearchBar.jsx        recherche par titre
│   │   ├── GenreFilter.jsx      filtre par genre
│   │   ├── FavoriteButton.jsx   bouton cœur
│   │   ├── ConfirmDialog.jsx    confirmation de suppression
│   │   └── PageHeader, Loader, ErrorMessage, EmptyState, Notice
│   ├── pages/               Une page par route
│   │   ├── HomePage.jsx, FilmsPage.jsx, FilmDetailsPage.jsx, FavoritesPage.jsx
│   │   ├── IntegrationPage.jsx  emplacement temporaire des formulaires de Yahia
│   │   └── NotFoundPage.jsx
│   ├── context/             Context API des favoris
│   │   ├── favoritesContext.js
│   │   └── FavoritesProvider.jsx  (état + sauvegarde localStorage)
│   ├── hooks/               Hooks personnalisés
│   │   ├── useFilms.js, useFilm.js    chargement des films
│   │   ├── useAsyncData.js            chargement / erreur / réessai (générique)
│   │   ├── useFavorites.js            accès au contexte des favoris
│   │   └── useDocumentTitle.js        titre de l'onglet
│   ├── services/            Accès aux données
│   │   ├── filmService.js     ⭐ interface unique utilisée par l'interface
│   │   ├── mockFilmApi.js     ⚠️ source de démonstration (temporaire)
│   │   └── demoFilms.js       ⚠️ données de démonstration (temporaire)
│   ├── styles/              Feuilles de style par fonctionnalité
│   ├── utils/               Fonctions utilitaires
│   │   ├── filterFilms.js     recherche et filtre par genre
│   │   ├── format.js          note « 8,8 », durée « 2 h 28 min »
│   │   └── routes.js          chemins de l'application (définis une seule fois)
│   ├── App.jsx              Déclaration des routes
│   ├── main.jsx             Point d'entrée (routeur + contexte des favoris)
│   └── index.css            Variables du design system, styles globaux, boutons
├── INTEGRATION.md           Contrat et procédure d'intégration avec Yahia
├── package.json
├── vite.config.js
└── README.md
```

## Design

Le design system suit le style « Dark Mode OLED », adapté aux plateformes de streaming :

- fond nuit `#0F0F23`, cartes `#1B1B30`, accent doré « projecteur » `#EAB308` pour les actions principales, rose `#FB7185` pour les favoris ;
- police **Inter** ;
- animations légères (150–400 ms) : apparition des cartes, survol, cœur, boîte de dialogue ;
- toutes les couleurs sont des variables CSS définies dans `src/index.css`.

## Intégration avec Yahia

Voir **[INTEGRATION.md](INTEGRATION.md)** : contrat de données, fonctions attendues du service de Yahia, points de connexion dans l’interface et étapes d’intégration.
