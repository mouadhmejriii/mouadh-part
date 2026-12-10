import { request } from './apiClient.js';
import { reponseInvalide } from './apiErrors.js';

const RESOURCE = '/movies';

const CHAMPS_FILM = ['id', 'titre', 'realisateur', 'genre', 'annee', 'duree', 'note', 'affiche'];

function preparerFilm(film) {
  return {
    titre: film.titre.trim(),
    realisateur: film.realisateur.trim(),
    genre: film.genre,
    annee: Number(film.annee),
    duree: Number(film.duree),
    note: Number(film.note),
    affiche: film.affiche.trim(),
  };
}

function estFilmComplet(donnee) {
  return (
    typeof donnee === 'object' &&
    donnee !== null &&
    CHAMPS_FILM.every((champ) => donnee[champ] !== undefined && donnee[champ] !== null)
  );
}

function verifierFilm(donnee) {
  if (!estFilmComplet(donnee)) {
    throw reponseInvalide('le film reçu est incomplet.');
  }
  return {
    id: donnee.id,
    titre: String(donnee.titre),
    realisateur: String(donnee.realisateur),
    genre: String(donnee.genre),
    annee: Number(donnee.annee),
    duree: Number(donnee.duree),
    note: Number(donnee.note),
    affiche: String(donnee.affiche),
  };
}

function cheminFilm(id) {
  return `${RESOURCE}/${encodeURIComponent(id)}`;
}

export async function getFilms() {
  const donnees = await request(RESOURCE);
  if (!Array.isArray(donnees)) {
    throw reponseInvalide('une liste de films était attendue.');
  }
  return donnees.filter(estFilmComplet).map(verifierFilm);
}

export async function getFilmById(id) {
  return verifierFilm(await request(cheminFilm(id)));
}

export async function createFilm(film) {
  return verifierFilm(await request(RESOURCE, { method: 'POST', body: preparerFilm(film) }));
}

export async function updateFilm(id, film) {
  return verifierFilm(
    await request(cheminFilm(id), { method: 'PUT', body: preparerFilm(film) }),
  );
}

export async function deleteFilm(id) {
  await request(cheminFilm(id), { method: 'DELETE' });
}
