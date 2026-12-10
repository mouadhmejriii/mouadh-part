import Icon from './Icon.jsx';

function FormField({ id, label, required = false, hint, error, children }) {
  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && (
          <span className="field__required" aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p id={`${id}-error`} className="field__error">
          <Icon name="alert" size={15} />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="field__hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export default FormField;
