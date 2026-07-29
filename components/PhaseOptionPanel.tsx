import Image from "next/image";
import { DiamondField } from "@/components/DiamondField";
import styles from "./PhaseOptionPanel.module.css";

const PHASE_DIAMOND_SIZE = 280;

const PHASE_ICONS = {
  shutter: {
    src: "/shutter.svg",
    alt: "Take a photo",
    text: (
      <>
        Allow A.I. <br /> to Scan Your Face
      </>
    ),
  },
  gallery: {
    src: "/gallery.svg",
    alt: "Choose from gallery",
    text: (
      <>
        Allow A.I. <br /> access Gallery
      </>
    ),
  },
};

type PhaseOptionIcon = keyof typeof PHASE_ICONS;

interface PhaseOptionPanelProps {
  icon: PhaseOptionIcon;
  onClick?: () => void;
  hideAnnotation?: boolean;
  children?: React.ReactNode;
}

export const PhaseOptionPanel = ({
  icon,
  onClick,
  hideAnnotation = false,
  children,
}: PhaseOptionPanelProps) => {
  const { src, alt, text } = PHASE_ICONS[icon];
  const centerStyle = { "--phase-diamond-size": `${PHASE_DIAMOND_SIZE}px` };
  const interactive = Boolean(onClick);

  return (
    <div className={styles.panel} data-icon={icon}>
      <div className={styles.center} style={centerStyle as any}>
        <DiamondField squareSize={PHASE_DIAMOND_SIZE} inline className={styles.diamondField} />

        <div className={`${styles.annotation} ${hideAnnotation ? styles.annotationHidden : ""}`}>
          <div className={styles.annotationArm}>
            <div className={styles.annotationLine} aria-hidden="true" />
            <div className={styles.annotationLabel}>
              <div className={styles.annotationDot} aria-hidden="true" />
              <p className={styles.annotationText}>{text}</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={styles.iconWrap}
          onClick={onClick}
          disabled={!interactive}
          aria-label={alt}
        >
          <span className={styles.iconFrame}>
            <span className={styles.iconBackdrop}>
              <Image src={src} alt="" width={100} height={100} className={styles.iconImage} />
            </span>
          </span>
        </button>

        {children}
      </div>
    </div>
  );
};
