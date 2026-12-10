const DELAI_MS = 8000;
const cache = new Map();

export const MESSAGE_IMAGE_INVALIDE =
  'Aucune image n’a pu être chargée à cette adresse. Vérifiez l’URL de l’affiche.';

export function verifierImage(url) {
  if (!cache.has(url)) {
    const promesse = new Promise((resolve) => {
      const image = new Image();
      const minuteur = setTimeout(() => terminer(false), DELAI_MS);

      function terminer(ok) {
        clearTimeout(minuteur);
        image.onload = null;
        image.onerror = null;
        resolve(ok);
      }

      image.onload = () => terminer(image.naturalWidth > 0);
      image.onerror = () => terminer(false);
      image.src = url;
    });

    promesse.then((ok) => {
      if (!ok) cache.delete(url);
    });
    cache.set(url, promesse);
  }
  return cache.get(url);
}
