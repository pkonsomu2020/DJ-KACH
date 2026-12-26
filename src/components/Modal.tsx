import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

const Modal = ({ label, onClose, className = "", children }: { label: string; onClose: () => void; className?: string; children: ReactNode }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={label} className={`relative w-full ${className}`} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-red-600">
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
