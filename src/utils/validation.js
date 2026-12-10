export const ANNEE_MIN = 1888;

export function anneeMax() {
  return new Date().getFullYear();
}

export function versNombre(texte) {
  const propre = String(texte).trim().replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(propre) ? Number(propre) : NaN;
}

function estUrlWeb(texte) {
  try {
    const url = new URL(texte);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

const REGLES = {
  titre(valeur) {
    return valeur.trim() ? '' : 'Le titre est obligatoire.';
  },

  realisateur(valeur) {
    return valeur.trim() ? '' : 'Le réalisateur est obligatoire.';
  },

  genre(valeur) {
    return valeur ? '' : 'Veuillez sélectionner un genre.';
  },

  annee(valeur) {
    if (!valeur.trim()) return 'L’année est obligatoire.';
    const annee = versNombre(valeur);
    if (!Number.isInteger(annee)) return 'L’année doit être un nombre entier (ex. 2010).';
    if (annee < ANNEE_MIN || annee > anneeMax()) {
      return `L’année doit être comprise entre ${ANNEE_MIN} et ${anneeMax()}.`;
    }
    return '';
  },

  duree(valeur) {
    if (!valeur.trim()) return 'La durée est obligatoire.';
    const duree = versNombre(valeur);
    if (Number.isNaN(duree)) return 'La durée doit être un nombre de minutes (ex. 148).';
    if (duree <= 0) return 'La durée doit être strictement positive.';
    if (!Number.isInteger(duree)) return 'La durée doit être un nombre entier de minutes.';
    return '';
  },

  note(valeur) {
    if (!valeur.trim()) return 'La note est obligatoire.';
    const note = versNombre(valeur);
    if (Number.isNaN(note)) return 'La note doit être un nombre (ex. 8,5).';
    if (note < 0 || note > 10) return 'La note doit être comprise entre 0 et 10.';
    return '';
  },

  affiche(valeur) {
    if (!valeur.trim()) return 'L’URL de l’affiche est obligatoire.';
    if (!estUrlWeb(valeur.trim())) {
      return 'Saisissez une URL valide commençant par http:// ou https://.';
    }
    return '';
  },
};

export const CHAMPS = Object.keys(REGLES);

export function validerChamp(nom, valeur) {
  return REGLES[nom](String(valeur ?? ''));
}

export function validerFilm(valeurs) {
  const erreurs = {};
  for (const nom of CHAMPS) {
    const message = validerChamp(nom, valeurs[nom]);
    if (message) erreurs[nom] = message;
  }
  return erreurs;
}
