import * as source from './mockFilmApi.js';

export function getFilms() {
  return source.getFilms();
}

export function getFilmById(id) {
  return source.getFilmById(id);
}

export function createFilm(film) {
  return source.createFilm(film);
}

export function updateFilm(id, film) {
  return source.updateFilm(id, film);
}

export function deleteFilm(id) {
  return source.deleteFilm(id);
}
