import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from './FormField.jsx';
import Icon from './Icon.jsx';
import PosterPreview from './PosterPreview.jsx';
import { valeursVersFilm } from '../utils/filmValues.js';
import { GENRES } from '../utils/genres.js';
import { ANNEE_MIN, anneeMax, CHAMPS, validerChamp, validerFilm } from '../utils/validation.js';
import { MESSAGE_IMAGE_INVALIDE, verifierImage } from '../utils/verifierImage.js';
import '../styles/forms.css';

const AIDES = {
  annee: `Entre ${ANNEE_MIN} et ${anneeMax()}`,
  duree: 'Nombre entier de minutes',
  note: 'De 0 à 10, la virgule est acceptée',
  affiche: 'Lien direct vers une image (https://…)',
};

function FilmForm({ initialValues, onSubmit, submitLabel, submittingLabel, errorTitle, cancelTo }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [imageInvalide, setImageInvalide] = useState(null);
  const [apercu, setApercu] = useState(initialValues.affiche.trim());
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const genres =
    initialValues.genre && !GENRES.includes(initialValues.genre)
      ? [initialValues.genre, ...GENRES]
      : GENRES;

  function erreurDe(nom) {
    if (errors[nom]) return errors[nom];
    if (nom === 'affiche' && imageInvalide && imageInvalide === values.affiche.trim()) {
      return MESSAGE_IMAGE_INVALIDE;
    }
    return '';
  }

  const nombreErreurs = CHAMPS.filter((nom) => erreurDe(nom)).length;

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) =>
      current[name] ? { ...current, [name]: validerChamp(name, value) } : current,
    );
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    const message = validerChamp(name, value);
    setErrors((current) => ({ ...current, [name]: message }));

    if (name === 'affiche' && !message) {
      const url = value.trim();
      setApercu(url);
      verifierImage(url).then((ok) => {
        if (!ok) setImageInvalide(url);
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const nouvellesErreurs = validerFilm(values);
    setErrors(nouvellesErreurs);
    setSubmitError(null);

    const premierChampFaux = CHAMPS.find((nom) => nouvellesErreurs[nom]);
    if (premierChampFaux) {
      form.elements.namedItem(premierChampFaux).focus();
      return;
    }

    setSubmitting(true);
    try {
      const url = values.affiche.trim();
      if (!(await verifierImage(url))) {
        setImageInvalide(url);
        setSubmitting(false);
        form.elements.namedItem('affiche').focus();
        return;
      }

      await onSubmit(valeursVersFilm(values));
    } catch (err) {
      setSubmitError(err);
      setSubmitting(false);
    }
  }

  function fieldProps(nom) {
    const id = `film-${nom}`;
    const erreur = erreurDe(nom);
    let describedBy;
    if (erreur) describedBy = `${id}-error`;
    else if (AIDES[nom]) describedBy = `${id}-hint`;

    return {
      id,
      name: nom,
      value: values[nom],
      onChange: handleChange,
      onBlur: handleBlur,
      className: 'input',
      'aria-required': true,
      'aria-invalid': erreur ? true : undefined,
      'aria-describedby': describedBy,
    };
  }

  function fieldMeta(nom) {
    return { id: `film-${nom}`, required: true, hint: AIDES[nom], error: erreurDe(nom) };
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="form-alert" role="alert">
          <Icon name="alert" size={20} />
          <div>
            <p className="form-alert__title">{errorTitle}</p>
            <p>{submitError.message}</p>
            {submitError.details?.length > 0 && (
              <ul>
                {submitError.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <fieldset className="form__section">
        <legend className="form__legend">Informations</legend>
        <div className="form__grid">
          <FormField label="Titre" {...fieldMeta('titre')}>
            <input {...fieldProps('titre')} type="text" autoComplete="off" />
          </FormField>

          <div className="form__grid form__grid--2">
            <FormField label="Réalisateur" {...fieldMeta('realisateur')}>
              <input {...fieldProps('realisateur')} type="text" autoComplete="off" />
            </FormField>

            <FormField label="Genre" {...fieldMeta('genre')}>
              <select {...fieldProps('genre')}>
                <option value="">Choisir un genre…</option>
                {genres.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </div>
      </fieldset>

      <fieldset className="form__section">
        <legend className="form__legend">Caractéristiques</legend>
        <div className="form__grid form__grid--3">
          <FormField label="Année" {...fieldMeta('annee')}>
            <input {...fieldProps('annee')} type="text" inputMode="numeric" placeholder="2010" />
          </FormField>

          <FormField label="Durée (minutes)" {...fieldMeta('duree')}>
            <input {...fieldProps('duree')} type="text" inputMode="numeric" placeholder="148" />
          </FormField>

          <FormField label="Note sur 10" {...fieldMeta('note')}>
            <input {...fieldProps('note')} type="text" inputMode="decimal" placeholder="8,8" />
          </FormField>
        </div>
      </fieldset>

      <fieldset className="form__section">
        <legend className="form__legend">Affiche</legend>
        <div className="affiche-field">
          <FormField label="URL de l’affiche" {...fieldMeta('affiche')}>
            <input {...fieldProps('affiche')} type="url" inputMode="url" placeholder="https://…" />
          </FormField>
          <PosterPreview
            url={apercu}
            invalide={imageInvalide === apercu}
            onError={setImageInvalide}
          />
        </div>
      </fieldset>

      <div className="form__footer">
        {nombreErreurs > 0 && (
          <p className="form__summary" role="status">
            <Icon name="alert" size={16} />
            {nombreErreurs === 1
              ? '1 champ à corriger avant l’envoi.'
              : `${nombreErreurs} champs à corriger avant l’envoi.`}
          </p>
        )}
        <div className="form__actions">
          <Link to={cancelTo} className="btn btn--ghost">
            Annuler
          </Link>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? (
              <span className="btn__spinner" aria-hidden="true" />
            ) : (
              <Icon name="check" size={18} />
            )}
            {submitting ? submittingLabel : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}

export default FilmForm;
