"use client";

import { DashedSquare } from "@/components/DashedSquare";
import styles from "./DiamondField.module.css";

export interface DiamondLayer {
  scale: number;
  rotateDuration: string;
  opacity?: number;
}

interface DiamondFieldProps {
  layers?: DiamondLayer[];
  squareSize?: number;
  inline?: boolean;
  className?: string;
  exitRight?: boolean;
  spin?: boolean;
  dark?: boolean;
}

const DEFAULT_LAYERS: DiamondLayer[] = [
  { scale: 1.2, rotateDuration: "80s", opacity: 0.3 },
  { scale: 1.1, rotateDuration: "96s", opacity: 0.6 },
  { scale: 1, rotateDuration: "120s", opacity: 1 },
];

export const DiamondField = ({
  layers = DEFAULT_LAYERS,
  squareSize = 376,
  inline = false,
  className = "",
  exitRight = false,
  spin = true,
  dark = false,
}: DiamondFieldProps) => {
  const fieldClasses = [
    styles.field,
    inline && styles.inline,
    exitRight && styles.fieldExitRight,
    dark && styles.dark,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={fieldClasses} style={{ "--square-size": `${squareSize}px` } as any} aria-hidden="true">
      <div className={styles.stack}>
        {layers.map((layer, index) => {
          const layerStyle = {
            "--scale": layer.scale,
            "--layer-boost": `var(--diamond-layer-scale-${index}, 1)`,
            "--rotate-duration": layer.rotateDuration,
            opacity: layer.opacity ?? 1,
          };

          return (
            <div
              key={index}
              className={`${styles.layer} ${spin ? "" : styles.layerStatic}`.trim()}
              style={layerStyle as any}
            >
              <DashedSquare className={styles.square} size={squareSize} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
