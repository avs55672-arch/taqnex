"use client";

import { useEffect, useRef, type ReactNode } from "react";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  className?: string;
  children: ReactNode;
  onKey?: (key: string) => void;
};

export function Dialog({ open, onClose, label, className = "", children, onKey }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !onKey) {
      return;
    }

    const handle = (event: KeyboardEvent) => onKey(event.key);
    window.addEventListener("keydown", handle);

    return () => window.removeEventListener("keydown", handle);
  }, [open, onKey]);

  const content = open ? children : null;

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`modal ${className}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) {
          onClose();
        }
      }}
    >
      {content}
    </dialog>
  );
}
