import { versNombre } from './validation.js';

export const FILM_VIDE = {
  titre: '',
  realisateur: '',
  genre: '',
  annee: '',
  duree: '',
  note: '',
  affiche: '',
};

export function filmVersValeurs(film) {
  return {
    titre: film.titre ?? '',
    realisateur: film.realisateur ?? '',
    genre: film.genre ?? '',
    annee: String(film.annee ?? ''),
    duree: String(film.duree ?? ''),
    note: String(film.note ?? '').replace('.', ','),
    affiche: film.affiche ?? '',
  };
}

export function valeursVersFilm(valeurs) {
  return {
    titre: valeurs.titre.trim(),
    realisateur: valeurs.realisateur.trim(),
    genre: valeurs.genre,
    annee: versNombre(valeurs.annee),
    duree: versNombre(valeurs.duree),
    note: versNombre(valeurs.note),
    affiche: valeurs.affiche.trim(),
  };
}
