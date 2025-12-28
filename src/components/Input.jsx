import { useField } from "formik";

const Input = ({ label, ...props }) => {
  const [field, meta] = useField(props);
  const hasError = meta.touched && meta.error;

  const getIcon = () => {
    switch (props.name) {
      case 'name':
        return '👤';
      case 'email':
        return '📧';
      case 'password':
        return '🔒';
      case 'confirmPassword':
        return '🔐';
      default:
        return '✨';
    }
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor={props.id || props.name}>
        {getIcon()} {label}
      </label>

      <div className="field__control">
        <input
          {...field}
          {...props}
          id={props.id || props.name}
          className={`field__input ${hasError ? "field__input--error" : ""}`}
          aria-invalid={hasError ? "true" : "false"}
          aria-describedby={`${props.name}-error`}
        />

        {hasError ? (
          <span className="field__error" id={`${props.name}-error`} aria-live="polite">
            ⚠️ {meta.error}
          </span>
        ) : null}
      </div>

      <div className="field__reserve" aria-hidden="true" />
    </div>
  );
};

export default Input;
