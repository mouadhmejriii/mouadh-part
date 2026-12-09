# Intégration avec le travail de Yahia

Ce document décrit **ce que l’interface de Mouadh attend du module de Yahia** et **comment brancher les deux parties**.

- **Mouadh** : interface et affichage (accueil, liste, recherche, filtre, détails, favoris).
- **Yahia** : service API REST, opérations CRUD, formulaires d’ajout et de modification, validation, gestion des erreurs HTTP.

---

## 1. Principe : une seule porte d’entrée pour les données

Aucune page ni aucun composant de l’interface n’appelle l’API directement. Ils passent **tous** par :

```
src/services/filmService.js
```

Ce fichier expose les 5 fonctions du contrat et les délègue à une « source » :

```js
import * as source from './mockFilmApi.js'; // ⚠️ Source de démonstration (actuelle)
```

Pour l’intégration, **seule cette ligne change** :

```js
import * as source from './filmApi.js'; // ✅ Module API de Yahia
```

---

## 2. Contrat de données commun

Chaque film respecte **exactement** cette structure. Les noms des propriétés ne doivent pas être modifiés.

```js
{
  id: 1,
  titre: "Inception",
  realisateur: "Christopher Nolan",
  genre: "Science-fiction",
  annee: 2010,
  duree: 148,
  note: 8.8,
  affiche: "https://example.com/inception.jpg"
}
```

| Propriété | Type | Utilisation dans l’interface |
|-----------|------|------------------------------|
| `id` | nombre (ou texte) | URL `/films/:id`, favoris. Comparé en texte : `1` et `"1"` sont équivalents. |
| `titre` | texte | Cartes, détails, recherche par titre |
| `realisateur` | texte | Page de détails |
| `genre` | texte | Cartes, détails, filtre par genre (la liste des genres est calculée à partir des films) |
| `annee` | nombre | Cartes, détails |
| `duree` | nombre (**minutes**) | Détails, affichée « 2 h 28 min » |
| `note` | nombre **de 0 à 10** | Cartes, détails, tri « Les mieux notés », affichée « 8,8/10 » |
| `affiche` | texte (URL) | Cartes, détails. URL vide ou invalide → visuel de remplacement automatique |

---

## 3. Fonctions attendues du module de Yahia

Le module de Yahia (par exemple `src/services/filmApi.js`) doit **exporter ces 5 fonctions nommées**. Toutes renvoient une **Promise** (fonctions `async`).

| Fonction | Résultat en cas de succès | Utilisée par |
|----------|---------------------------|--------------|
| `getFilms()` | `Promise<Film[]>` : tous les films | Liste des films, accueil (« Les mieux notés »), favoris |
| `getFilmById(id)` | `Promise<Film>` : le film demandé | Page de détails |
| `createFilm(film)` | `Promise<Film>` : le film créé **avec son `id`** | Formulaire d’ajout (Yahia) |
| `updateFilm(id, film)` | `Promise<Film>` : le film mis à jour | Formulaire de modification (Yahia) |
| `deleteFilm(id)` | `Promise<void>` (la valeur renvoyée n’est pas utilisée) | Bouton **Supprimer** de la page de détails |

### Format des erreurs

En cas d’échec, la Promise doit être **rejetée avec un objet `Error`** qui contient :

- `message` : un texte **en français, lisible par l’utilisateur** (il est affiché tel quel dans l’interface) ;
- `status` : le code HTTP (nombre), quand il existe.

```js
const error = new Error('Aucun film ne correspond à l’identifiant 42.');
error.status = 404;
throw error;
```

L’interface réagit ainsi :

| Situation | Affichage |
|-----------|-----------|
| `getFilmById` rejette avec `status === 404` | Page **« Film introuvable »** avec lien vers le catalogue |
| Toute autre erreur de lecture (`getFilms`, `getFilmById`) | Message d’erreur avec `error.message` + bouton **Réessayer** |
| `deleteFilm` rejette | Le message `error.message` s’affiche dans la boîte de confirmation, qui reste ouverte |
| Erreur sans `message` | Message par défaut : « Le service des films ne répond pas. Vérifiez votre connexion. » (lecture) ou « La suppression a échoué. Réessayez. » (suppression) |

### Exemple de forme attendue (signatures uniquement)

L’implémentation HTTP (URL de l’API, `fetch`, validation, gestion des codes HTTP) appartient à Yahia. Seule la forme compte pour l’interface :

```js
// src/services/filmApi.js — module de Yahia
export async function getFilms() { /* ... */ }            // → Film[]
export async function getFilmById(id) { /* ... */ }       // → Film (ou erreur status 404)
export async function createFilm(film) { /* ... */ }      // → Film créé (avec id)
export async function updateFilm(id, film) { /* ... */ }  // → Film mis à jour
export async function deleteFilm(id) { /* ... */ }        // → rien
```

> La source de démonstration `src/services/mockFilmApi.js` respecte déjà ce contrat (y compris l’erreur `status = 404`). Elle peut servir de référence pour tester le module de Yahia.

---

## 4. Routes et points d’intégration des formulaires

Les chemins sont définis une seule fois dans `src/utils/routes.js` :

| Constante / fonction | Chemin | Page |
|----------------------|--------|------|
| `ROUTES.accueil` | `/` | Accueil (Mouadh) |
| `ROUTES.films` | `/films` | Liste (Mouadh) |
| `ROUTES.details` / `filmUrl(id)` | `/films/:id` | Détails (Mouadh) |
| `ROUTES.favoris` | `/favoris` | Favoris (Mouadh) |
| `ROUTES.ajout` | `/films/ajouter` | **Formulaire d’ajout (Yahia)** |
| `ROUTES.modification` / `modificationUrl(id)` | `/films/:id/modifier` | **Formulaire de modification (Yahia)** |

Déjà en place dans l’interface :

- le bouton **Ajouter un film** (page `/films`) mène à `ROUTES.ajout` ;
- le bouton **Modifier** (page de détails) mène à `modificationUrl(film.id)` ;
- ces deux routes affichent pour l’instant `src/pages/IntegrationPage.jsx` (page temporaire).

Pour les formulaires de Yahia :

- l’identifiant du film à modifier se lit avec `useParams()` : `const { id } = useParams();` ;
- après un enregistrement réussi, rediriger vers la fiche : `navigate(filmUrl(film.id))` ;
- pour afficher un message de confirmation sur la liste des films, il suffit de passer `state.message` :

```js
navigate(ROUTES.films, { state: { message: '« Inception » a été ajouté au catalogue.' } });
```

---

## 5. Étapes d’intégration

1. **Ajouter le module de Yahia** dans `src/services/` (par exemple `filmApi.js`) avec les 5 fonctions de la section 3.
2. **Changer la source** dans `src/services/filmService.js` :
   ```js
   import * as source from './filmApi.js';
   ```
3. **Brancher les formulaires** dans `src/App.jsx` :
   ```jsx
   {/* remplace <IntegrationPage mode="ajout" /> */}
   <Route path={ROUTES.ajout} element={<AjoutFilmPage />} />
   {/* remplace <IntegrationPage mode="modification" /> */}
   <Route path={ROUTES.modification} element={<ModifierFilmPage />} />
   ```
   (les noms `AjoutFilmPage` / `ModifierFilmPage` sont des exemples : utiliser ceux des composants de Yahia).
4. **Supprimer les fichiers temporaires** :
   - `src/services/demoFilms.js`
   - `src/services/mockFilmApi.js`
   - `src/pages/IntegrationPage.jsx`
5. **Vérifier** :
   ```bash
   npm run lint
   npm run build
   npm run dev
   ```

### Liste de vérification après intégration

- [ ] `/films` affiche les films de l’API (et plus les films de démonstration).
- [ ] La recherche par titre et le filtre par genre fonctionnent avec les vraies données.
- [ ] `/films/:id` affiche toutes les informations ; un identifiant inconnu affiche « Film introuvable ».
- [ ] **Supprimer** retire bien le film côté API, puis revient à la liste avec un message.
- [ ] **Modifier** ouvre le formulaire de Yahia avec le bon film.
- [ ] **Ajouter un film** ouvre le formulaire de Yahia ; le nouveau film apparaît dans la liste.
- [ ] API arrêtée : la liste affiche un message d’erreur et le bouton **Réessayer** fonctionne.
- [ ] Les favoris restent cohérents (un film supprimé disparaît des favoris).

---

## 6. Favoris : aucune dépendance à l’API

Les favoris sont gérés uniquement côté navigateur :

- contexte : `src/context/FavoritesProvider.jsx`, accès avec le hook `useFavorites()` ;
- stockage : `localStorage`, clé `cinetech:favoris`, qui contient **seulement les identifiants** des films (ex. `["1","5"]`) ;
- les informations des films sont toujours relues via `getFilms()`, donc toujours à jour ;
- si un film n’existe plus, il est retiré automatiquement des favoris à l’ouverture de la page **Mes favoris**, et immédiatement s’il est supprimé depuis sa page de détails.

Le module de Yahia n’a rien à faire pour les favoris. Si un formulaire de Yahia supprime un film ailleurs, il peut appeler `removeFavorite(id)` (via `useFavorites()`), mais ce n’est pas obligatoire.
