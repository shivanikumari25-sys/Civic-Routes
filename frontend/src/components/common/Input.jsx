
import { forwardRef } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import "./Input.css";

const Input = forwardRef(function Input(
  {
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    icon: Icon,
    className = "",
    ...props
  },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password"
      ? showPassword ? "text" : "password"
      : type;

  return (
    <div className={`cr-input-group ${className}`}>
      {label && (
        <label htmlFor={name} className="cr-input-label">
          {label}
          {required && <span className="cr-required">*</span>}
        </label>
      )}

      <div className={`cr-input-wrapper ${error ? "cr-input-error" : ""}`}>
        {Icon && <Icon size={18} className="cr-input-icon" />}

        <input
          ref={ref}
          id={name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className="cr-input-field"
          {...props}
        />

        {type === "password" && (
          <button
            type="button"
            className="cr-password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && <p className="cr-input-error-text">{error}</p>}
    </div>
  );
});

export default Input;
