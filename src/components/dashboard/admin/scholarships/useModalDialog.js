"use client";

import { useEffect, useRef } from "react";

export function useModalDialog(isOpen, onClose) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };

    dialog.addEventListener("close", handleClose);

    let cleanups = [() => dialog.removeEventListener("close", handleClose)];

    // Fallback for browsers that do not support HTMLDialogElement.prototype.closedBy
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;

      const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      const onPointerDown = (event) => {
        pressedOutside = isOutside(event);
      };

      const onPointerUp = (event) => {
        if (pressedOutside && isOutside(event) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      cleanups.push(
        () => dialog.removeEventListener("pointerdown", onPointerDown),
        () => dialog.removeEventListener("pointerup", onPointerUp)
      );
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [onClose]);

  return dialogRef;
}
