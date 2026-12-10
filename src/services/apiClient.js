import { ApiError, ERREURS, erreurHttp, reponseInvalide } from './apiErrors.js';

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

export const DELAI_MAX_MS = 10000;

export async function request(path, { method = 'GET', body } = {}) {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), DELAI_MAX_MS);

  let response;
  let text;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controleur.signal,
    });
    text = await response.text();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new ApiError('Le serveur met trop de temps à répondre. Réessayez dans un instant.', {
        code: ERREURS.DELAI,
      });
    }
    throw new ApiError(
      `Impossible de contacter l’API (${API_URL}). Vérifiez qu’elle est lancée avec « npm start ».`,
      { code: ERREURS.CONNEXION },
    );
  } finally {
    clearTimeout(minuteur);
  }

  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      if (!response.ok) throw erreurHttp(response.status, null);
      throw reponseInvalide('le contenu reçu n’est pas du JSON.', response.status);
    }
  }

  if (!response.ok) {
    throw erreurHttp(response.status, data);
  }

  return data;
}
