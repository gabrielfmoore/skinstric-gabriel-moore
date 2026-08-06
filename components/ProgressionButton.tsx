import { IconButton } from "@/components/IconButton";
import styles from "./ProgressionButton.module.css";

interface ProgressionButtonProps {
  direction: "left" | "right";
  label: string;
  href?: string;
  onClick?: () => void;
  hidden?: boolean;
  animateEntrance?: boolean;
  className?: string;
  hideLabel?: boolean;
}

export const ProgressionButton = ({
  direction,
  label,
  href,
  onClick,
  hidden = false,
  animateEntrance = false,
  className = "",
  hideLabel = false,
}: ProgressionButtonProps) => {
  return (
    <IconButton
      direction={direction}
      label={label}
      href={href}
      onClick={onClick}
      hideLabel={hideLabel}
      entranceKey={animateEntrance ? `progression-${direction}` : undefined}
      className={`${styles.progression} ${styles[direction]} ${animateEntrance ? styles.enter : ""} ${hidden ? styles.hidden : ""} ${className}`.trim()}
    />
  );
};
