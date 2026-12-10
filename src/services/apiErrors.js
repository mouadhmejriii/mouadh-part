export const ERREURS = {
  CONNEXION: 'CONNEXION',
  DELAI: 'DELAI',
  REPONSE_INVALIDE: 'REPONSE_INVALIDE',
  DONNEES_REFUSEES: 'DONNEES_REFUSEES',
  INTROUVABLE: 'INTROUVABLE',
  SERVEUR: 'SERVEUR',
  HTTP: 'HTTP',
};

export class ApiError extends Error {
  constructor(message, { code = ERREURS.HTTP, status = 0, details = [] } = {}) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

const NOMS_CHAMPS = {
  titre: 'titre',
  realisateur: 'réalisateur',
  genre: 'genre',
  annee: 'année',
  duree: 'durée',
  note: 'note',
  affiche: 'affiche',
};

function traduire(message) {
  let trouve = /^The field "(\w+)" is required\.$/.exec(message);
  if (trouve) return `Le champ « ${NOMS_CHAMPS[trouve[1]] ?? trouve[1]} » est obligatoire.`;

  trouve = /^The field "(\w+)" must be a number\.$/.exec(message);
  if (trouve) return `Le champ « ${NOMS_CHAMPS[trouve[1]] ?? trouve[1]} » doit être un nombre.`;

  const traductions = {
    'The rating must be between 0 and 10.': 'La note doit être comprise entre 0 et 10.',
    'The release year is invalid.': 'L’année de sortie est invalide.',
    'The duration must be greater than 0.': 'La durée doit être supérieure à 0.',
  };
  return traductions[message] ?? message;
}

export function erreurHttp(status, data) {
  if (status === 400) {
    const details = Array.isArray(data?.errors) ? data.errors.map(traduire) : [];
    return new ApiError('Les données envoyées ont été refusées par l’API.', {
      code: ERREURS.DONNEES_REFUSEES,
      status,
      details,
    });
  }

  if (status === 404) {
    return new ApiError('Film introuvable : il n’existe pas ou a été supprimé.', {
      code: ERREURS.INTROUVABLE,
      status,
    });
  }

  if (status >= 500) {
    return new ApiError(`Erreur interne du serveur (code ${status}). Réessayez plus tard.`, {
      code: ERREURS.SERVEUR,
      status,
    });
  }

  return new ApiError(`La requête a échoué (code ${status}).`, { code: ERREURS.HTTP, status });
}

export function reponseInvalide(precision, status = 0) {
  return new ApiError(`Réponse invalide de l’API : ${precision}`, {
    code: ERREURS.REPONSE_INVALIDE,
    status,
  });
}
