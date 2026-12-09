import { DEMO_FILMS } from './demoFilms.js';

const DELAI_RESEAU_MS = 450;

let films = structuredClone(DEMO_FILMS);

function repondre(valeur) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(valeur)), DELAI_RESEAU_MS);
  });
}

function erreurFilmIntrouvable(id) {
  const error = new Error(`Aucun film ne correspond à l’identifiant ${id}.`);
  error.status = 404;
  return error;
}

function trouverIndex(id) {
  return films.findIndex((film) => String(film.id) === String(id));
}

export function getFilms() {
  return repondre(films);
}

export async function getFilmById(id) {
  const index = trouverIndex(id);
  if (index === -1) {
    await repondre(null);
    throw erreurFilmIntrouvable(id);
  }
  return repondre(films[index]);
}

export function createFilm(film) {
  const nouveauFilm = { ...film, id: Math.max(0, ...films.map((f) => f.id)) + 1 };
  films = [...films, nouveauFilm];
  return repondre(nouveauFilm);
}

export async function updateFilm(id, film) {
  const index = trouverIndex(id);
  if (index === -1) throw erreurFilmIntrouvable(id);
  films[index] = { ...films[index], ...film, id: films[index].id };
  return repondre(films[index]);
}

export async function deleteFilm(id) {
  if (trouverIndex(id) === -1) throw erreurFilmIntrouvable(id);
  films = films.filter((film) => String(film.id) !== String(id));
  await repondre(null);
}
