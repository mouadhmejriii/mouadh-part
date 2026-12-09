import Icon from './Icon.jsx';
import { formatNote } from '../utils/format.js';

function Rating({ note, className = '' }) {
  return (
    <span className={`rating ${className}`} aria-label={`Note : ${formatNote(note)} sur 10`}>
      <Icon name="star" size={14} filled />
      <span aria-hidden="true">
        {formatNote(note)}
        <span className="rating__max">/10</span>
      </span>
    </span>
  );
}

export default Rating;
