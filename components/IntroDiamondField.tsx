import { DashedSquare } from "@/components/DashedSquare";
import styles from "./IntroDiamondField.module.css";

export interface IntroDiamondLayer {
  scale: number;
  rotateDuration: string;
  opacity?: number;
}

interface IntroDiamondFieldProps {
  layers?: IntroDiamondLayer[];
}

const DEFAULT_LAYERS: IntroDiamondLayer[] = [
  { scale: 1.2, rotateDuration: "80s", opacity: 0.3 },
  { scale: 1.1, rotateDuration: "100s", opacity: 0.6 },
  { scale: 1, rotateDuration: "120s", opacity: 1 },
];

export const IntroDiamondField = ({
  layers = DEFAULT_LAYERS,
}: IntroDiamondFieldProps) => {
  return (
    <div className={styles.field} aria-hidden="true">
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
            <DashedSquare className={styles.square} />
          </div>
        ))}
      </div>
    </div>
  );
};
