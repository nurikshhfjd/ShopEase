import { useEffect, useRef } from "react";

export default function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    dialogRef.current?.focus();

    function closeOnEscape(event) {
      if (event.key === "Escape") onClose?.();
    }

    function keepFocusInside(event) {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const controls = [...dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )];
      if (controls.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("keydown", keepFocusInside);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  function closeIfBackdrop(event) {
    if (event.target === event.currentTarget) onClose?.();
  }

  return (
    <div className="common-modal-backdrop" onMouseDown={closeIfBackdrop}>
      <section ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="common-modal-title" className="common-modal" tabIndex={-1}>
        <button type="button" className="common-modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        {title && <h2 id="common-modal-title">{title}</h2>}
        {children}
      </section>
    </div>
  );
}
