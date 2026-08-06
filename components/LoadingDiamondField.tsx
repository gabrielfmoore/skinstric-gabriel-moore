"use client";

import { useEffect } from "react";
import { DashedSquare } from "@/components/DashedSquare";
import { TIMINGS, checkReducedMotion } from "@/lib/animations";
import styles from "./LoadingDiamondField.module.css";

interface LoadingDiamondFieldProps {
  onComplete?: () => void;
}

const LAYERS = [
  { scale: 1, opacity: 1 },
  { scale: 1.1, opacity: 0.6 },
  { scale: 1.2, opacity: 0.3 },
];

export const LoadingDiamondField = ({ onComplete }: LoadingDiamondFieldProps) => {
  useEffect(() => {
    if (!onComplete) return;

    if (checkReducedMotion()) {
      onComplete();
      return;
    }

    const timeout = setTimeout(onComplete, TIMINGS.home.loader);
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className={styles.field} aria-hidden="true">
      <div className={styles.stage}>
        <div className={styles.stack}>
          {LAYERS.map((layer) => {
            const layerStyle = {
              "--scale": layer.scale,
              opacity: layer.opacity,
            };

            return (
              <div key={layer.scale} className={styles.layer} style={layerStyle as any}>
                <DashedSquare className={styles.square} />
              </div>
            );
          })}
        </div>

        <div className={`${styles.cover} ${styles.coverRight}`} />
        <div className={`${styles.cover} ${styles.coverLeft}`} />
      </div>
    </div>
  );
};
