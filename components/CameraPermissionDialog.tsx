import { useEffect } from "react";
import styles from "./CameraPermissionDialog.module.css";

interface CameraPermissionDialogProps {
  open: boolean;
  onAllow: () => void;
  onDeny: () => void;
}

export const CameraPermissionDialog = ({ open, onAllow, onDeny }: CameraPermissionDialogProps) => {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDeny();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onDeny]);

  if (!open) return null;

  return (
    <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="camera-permission-title">
      <p id="camera-permission-title" className={styles.message}>
        Allow A.I. to access your camera
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.action} onClick={onDeny}>
          Deny
        </button>
        <button type="button" className={styles.action} onClick={onAllow}>
          Allow
        </button>
      </div>
    </div>
  );
};
