import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog.jsx';
import Icon from './Icon.jsx';
import { useNotification } from '../hooks/useNotification.js';
import { deleteFilm } from '../services/filmService.js';

function DeleteFilmButton({ film, onDeleted, className = 'btn btn--danger' }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);
  const { notify } = useNotification();

  function ouvrir() {
    setError(null);
    setConfirming(true);
  }

  async function confirmer() {
    setDeleting(true);
    setError(null);
    try {
      await deleteFilm(film.id);
      notify(`« ${film.titre} » a été supprimé.`);
      setConfirming(false);
      onDeleted?.(film.id);
    } catch (err) {
      if (err.status === 404) {
        notify(`« ${film.titre} » n’existait plus dans l’API.`, 'error');
        setConfirming(false);
        onDeleted?.(film.id);
      } else {
        setError(err);
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button type="button" className={className} onClick={ouvrir}>
        <Icon name="trash" size={18} />
        Supprimer
      </button>

      {confirming && (
        <ConfirmDialog
          open
          title="Supprimer ce film ?"
          message={`« ${film.titre} » sera définitivement supprimé de l’API. Cette action est irréversible.`}
          confirmLabel="Supprimer"
          busy={deleting}
          error={error?.message}
          onConfirm={confirmer}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  );
}

export default DeleteFilmButton;
