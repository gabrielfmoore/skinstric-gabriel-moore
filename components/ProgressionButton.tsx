import { IconButton } from "@/components/IconButton";
import styles from "./ProgressionButton.module.css";

interface ProgressionButtonProps {
  direction: "left" | "right";
  label: string;
  href?: string;
  onClick?: () => void;
  hidden?: boolean;
  animateEntrance?: boolean;
}

export const ProgressionButton = ({
  direction,
  label,
  href,
  onClick,
  hidden = false,
  animateEntrance = false,
}: ProgressionButtonProps) => {
  return (
    <IconButton
      direction={direction}
      label={label}
      href={href}
      onClick={onClick}
      entranceKey={animateEntrance ? `progression-${direction}` : undefined}
      className={`${styles.progression} ${styles[direction]} ${hidden ? styles.hidden : ""}`}
    />
  );
};
