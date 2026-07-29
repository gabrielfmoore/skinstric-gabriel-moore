import styles from "./CameraTips.module.css";

interface CameraTipsProps {
  variant?: "dark" | "light";
  visible?: boolean;
  className?: string;
}

const TIPS = ["Neutral Expression", "Frontal Pose", "Adequate Lighting"];

export const CameraTips = ({ variant = "dark", visible = true, className = "" }: CameraTipsProps) => {
  return (
    <div
      className={`${styles.tips} ${variant === "light" ? styles.light : ""} ${visible ? styles.visible : ""} ${className}`.trim()}
      aria-hidden={!visible}
    >
      <p className={styles.heading}>To get better results make sure to have</p>
      <ul className={styles.list}>
        {TIPS.map((tip) => (
          <li key={tip} className={styles.item}>
            <span className={styles.diamond} aria-hidden="true" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  );
};
