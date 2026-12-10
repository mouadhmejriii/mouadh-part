import Icon from './Icon.jsx';

function PosterPreview({ url, invalide, onError }) {
  let contenu;
  if (!url) {
    contenu = (
      <span className="poster-preview__empty">
        <Icon name="image" size={26} />
        Aperçu de l’affiche
      </span>
    );
  } else if (invalide) {
    contenu = (
      <span className="poster-preview__empty poster-preview__empty--error">
        <Icon name="alert" size={26} />
        Image introuvable
      </span>
    );
  } else {
    contenu = <img key={url} src={url} alt="Aperçu de l’affiche" onError={() => onError(url)} />;
  }

  return (
    <div className="poster-preview" aria-live="polite">
      {contenu}
    </div>
  );
}

export default PosterPreview;
