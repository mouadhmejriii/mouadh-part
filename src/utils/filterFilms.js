export function normaliser(texte) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

export function filterFilms(films, { recherche = '' } = {}) {
  const terme = normaliser(recherche);
  return films.filter((film) => normaliser(film.titre).includes(terme));
}
