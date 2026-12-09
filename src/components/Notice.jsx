import Icon from './Icon.jsx';
import '../styles/feedback.css';

function Notice({ message, onClose }) {
  return (
    <div className="notice" role="status">
      <p>{message}</p>
      <button type="button" className="notice__close" onClick={onClose} aria-label="Fermer le message">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}

export default Notice;
