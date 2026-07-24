import Link from "next/link";
import styles from "./IconButton.module.css";

interface IconButtonProps {
  direction: "left" | "right";
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const IconButton = ({
  direction,
  label,
  href,
  onClick,
  className = "",
}: IconButtonProps) => {
  const classNames = `${styles.iconButton} ${styles[direction]} ${className}`.trim();

  const content = (
    <>
      <span className={styles.label}>{label}</span>
      <span className={styles.diamond} aria-hidden="true">
        <span className={styles.diamondIcon}>
          <span className={styles.play} />
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classNames}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classNames}>
        {content}
      </button>
    );
  }

  return <span className={classNames}>{content}</span>;
};
