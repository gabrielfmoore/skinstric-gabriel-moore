import styles from "./DashedSquare.module.css";

interface DashedSquareProps {
  className?: string;
  size?: number;
}

const VIEWBOX_SIZE = 602;
const DEFAULT_STROKE = 2;

/** Halfway between scaled stroke and a fixed 2px stroke for smaller squares. */
const getStrokeWidth = (size: number): number => {
  if (size >= 376) {
    return DEFAULT_STROKE;
  }

  const scaledPx = DEFAULT_STROKE * (size / VIEWBOX_SIZE);
  const splitPx = (scaledPx + DEFAULT_STROKE) / 2;

  return splitPx * (VIEWBOX_SIZE / size);
};

export const DashedSquare = ({ className = "", size = 376 }: DashedSquareProps) => {
  const strokeWidth = getStrokeWidth(size);

  return (
    <div
      className={`${styles.square} ${className}`.trim()}
      style={
        {
          "--dashed-square-size": `${size}px`,
          "--dashed-stroke-width": strokeWidth,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <svg className={styles.svg} viewBox="0 0 602 602">
        <rect className={styles.rect} x="1" y="1" width="600" height="600" />
      </svg>
    </div>
  );
};
