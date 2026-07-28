"use client";

import { useEffect } from "react";
import { DashedSquare } from "@/components/DashedSquare";
import styles from "./LoadingDiamondField.module.css";

interface LoadingDiamondFieldProps {
  onComplete?: () => void;
}

const LAYERS = [
  { scale: 1, opacity: 1 },
  { scale: 1.1, opacity: 0.6 },
  { scale: 1.2, opacity: 0.3 },
] as const;

const TOTAL_DURATION_MS = 4000;

export const LoadingDiamondField = ({ onComplete }: LoadingDiamondFieldProps) => {
  useEffect(() => {
    if (!onComplete) {
      return;
    }

    const timeout = setTimeout(onComplete, TOTAL_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.stage}>
        <div className={styles.stack}>
          {LAYERS.map((layer) => (
            <div
              key={layer.scale}
              className={styles.layer}
              style={
                {
                  "--scale": layer.scale,
                  opacity: layer.opacity,
                } as React.CSSProperties
              }
            >
              <DashedSquare className={styles.square} />
            </div>
          ))}
        </div>

        <div className={`${styles.cover} ${styles.coverRight}`} />
        <div className={`${styles.cover} ${styles.coverLeft}`} />
      </div>
    </div>
  );
};
