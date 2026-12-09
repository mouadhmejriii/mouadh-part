import '../styles/feedback.css';

function Loader({ label = 'Chargement…' }) {
  return (
    <div className="loader" role="status" aria-busy="true">
      <span className="loader__spinner" aria-hidden="true" />
      <span className="loader__label">{label}</span>
    </div>
  );
}

export default Loader;
