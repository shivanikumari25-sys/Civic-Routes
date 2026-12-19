
import { useEffect } from "react";
import { X } from "lucide-react";
import "./Modal.css";

function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cr-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className={`cr-modal-content cr-modal-${size}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cr-modal-title"
      >
        <div className="cr-modal-header">
          <h2 id="cr-modal-title">{title}</h2>

          <button
            type="button"
            className="cr-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        <div className="cr-modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
