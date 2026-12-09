export function normaliser(texte) {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

export function getGenres(films) {
  const totaux = new Map();
  films.forEach((film) => totaux.set(film.genre, (totaux.get(film.genre) ?? 0) + 1));

  return [...totaux.entries()]
    .map(([nom, total]) => ({ nom, total }))
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}

export function filterFilms(films, { recherche = '', genre = '' } = {}) {
  const terme = normaliser(recherche);

  return films.filter((film) => {
    const correspondTitre = normaliser(film.titre).includes(terme);
    const correspondGenre = !genre || film.genre === genre;
    return correspondTitre && correspondGenre;
  });
}
