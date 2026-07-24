import styles from "./DashedSquare.module.css";

interface DashedSquareProps {
  className?: string;
  size?: number;
}

export const DashedSquare = ({ className = "", size = 376 }: DashedSquareProps) => {
  return (
    <div
      className={`${styles.square} ${className}`.trim()}
      style={{ "--dashed-square-size": `${size}px` } as React.CSSProperties}
      aria-hidden="true"
    >
      <svg className={styles.svg} viewBox="0 0 602 602">
        <rect className={styles.rect} x="1" y="1" width="600" height="600" />
      </svg>
    </div>
  );
};
