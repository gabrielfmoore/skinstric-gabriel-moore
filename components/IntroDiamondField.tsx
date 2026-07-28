import { DashedSquare } from "@/components/DashedSquare";
import styles from "./IntroDiamondField.module.css";

export interface IntroDiamondLayer {
  scale: number;
  rotateDuration: string;
  opacity?: number;
}

interface IntroDiamondFieldProps {
  layers?: IntroDiamondLayer[];
  squareSize?: number;
  inline?: boolean;
  className?: string;
}

const DEFAULT_LAYERS: IntroDiamondLayer[] = [
  { scale: 1.2, rotateDuration: "80s", opacity: 0.3 },
  { scale: 1.1, rotateDuration: "96s", opacity: 0.6 },
  { scale: 1, rotateDuration: "120s", opacity: 1 },
];

export const IntroDiamondField = ({
  layers = DEFAULT_LAYERS,
  squareSize = 376,
  inline = false,
  className = "",
}: IntroDiamondFieldProps) => {
  return (
    <div
      className={`${styles.field} ${inline ? styles.inline : ""} ${className}`.trim()}
      style={{ "--square-size": `${squareSize}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className={styles.stack}>
        {layers.map((layer, index) => (
          <div
            key={index}
            className={styles.layer}
            style={
              {
                "--scale": layer.scale,
                "--rotate-duration": layer.rotateDuration,
                opacity: layer.opacity ?? 1,
              } as React.CSSProperties
            }
          >
            <DashedSquare className={styles.square} size={squareSize} />
          </div>
        ))}
      </div>
    </div>
  );
};
