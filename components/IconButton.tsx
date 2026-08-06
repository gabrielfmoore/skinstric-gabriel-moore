import Link from "next/link";
import styles from "./IconButton.module.css";

interface IconButtonProps {
  direction: "left" | "right";
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  entranceKey?: string;
  hideLabel?: boolean;
}

export const IconButton = ({
  direction,
  label,
  href,
  onClick,
  className = "",
  entranceKey,
  hideLabel = false,
}: IconButtonProps) => {
  const classNames = `${styles.iconButton} ${styles[direction]} ${className}`.trim();

  const content = (
    <>
      {!hideLabel && <span className={styles.label}>{label}</span>}
      <span className={styles.diamond} aria-hidden="true">
        <span className={styles.diamondIcon}>
          <span className={styles.play} />
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={classNames}
        data-entrance={entranceKey}
        aria-label={hideLabel ? label : undefined}
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={classNames}
        data-entrance={entranceKey}
        aria-label={hideLabel ? label : undefined}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={classNames} data-entrance={entranceKey}>
      {content}
    </span>
  );
};
