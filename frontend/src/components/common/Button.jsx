
import { Loader2 } from "lucide-react";
import "./Button.css";

function Button({
  children,
  type = "button",
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      className={`cr-button cr-button-${variant} cr-button-${size} 
        ${fullWidth ? "cr-button-full" : ""} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && <Loader2 className="cr-button-loader" size={18} />}
      {loading ? "Please wait..." : children}
    </button>
  );
}

export default Button;
