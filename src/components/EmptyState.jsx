import Icon from './Icon.jsx';
import '../styles/feedback.css';

function EmptyState({ icon = 'film', title, text, children }) {
  return (
    <div className="feedback" role="status">
      <span className="feedback__icon">
        <Icon name={icon} size={28} />
      </span>
      <h2 className="feedback__title">{title}</h2>
      {text && <p className="feedback__text">{text}</p>}
      {children && <div className="feedback__actions">{children}</div>}
    </div>
  );
}

export default EmptyState;
