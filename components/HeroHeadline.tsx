import styles from "./HeroHeadline.module.css";

interface HeroHeadlineProps {
  hoveredSide: "left" | "right" | null;
}

const WORDS = ["Sophisticated", "skincare"] as const;

export const HeroHeadline = ({ hoveredSide }: HeroHeadlineProps) => {
  const positionClass =
    hoveredSide === "left"
      ? styles.atRight
      : hoveredSide === "right"
        ? styles.atLeft
        : styles.centered;

  return (
    <h1 className={styles.headline}>
      {WORDS.map((word, index) => (
        <span
          key={word}
          className={`${styles.word} ${styles[`line${index + 1}`]} ${positionClass}`}
        >
          {word}
        </span>
      ))}
    </h1>
  );
};
