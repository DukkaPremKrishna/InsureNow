import './FormField.css';

export default function FormField({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  options,      // for select
  error,
  icon: Icon,
  required = false,
  rows,         // for textarea
}) {
  const id = `field-${name}`;

  return (
    <div className={`form-field ${error ? 'form-field--error' : ''}`}>
      <label htmlFor={id} className="form-field__label">
        {label} {required && <span className="form-field__req">*</span>}
      </label>

      <div className="form-field__wrap">
        {Icon && <span className="form-field__icon"><Icon size={15} /></span>}

        {type === 'select' ? (
          <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            className={`form-field__input ${Icon ? 'form-field__input--icon' : ''}`}
          >
            <option value="">Select an option...</option>
            {options?.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        ) : type === 'textarea' ? (
          <textarea
            id={id}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            rows={rows || 3}
            className={`form-field__input form-field__textarea ${Icon ? 'form-field__input--icon' : ''}`}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`form-field__input ${Icon ? 'form-field__input--icon' : ''}`}
          />
        )}
      </div>

      {error && <span className="form-field__error">{error}</span>}
    </div>
  );
}
