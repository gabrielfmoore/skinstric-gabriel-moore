import Image from "next/image";
import { IntroDiamondField } from "@/components/IntroDiamondField";
import styles from "./PhaseOptionPanel.module.css";

const PHASE_DIAMOND_SIZE = 280;

const PHASE_ICONS = {
  shutter: {
    src: "/shutter.svg",
    alt: "Take a photo",
    backdropClassName: styles.iconBackdrop,
    imageClassName: `${styles.iconImage} ${styles.iconImageShutter}`,
    imageFill: false,
    annotation: {
      layerClassName: styles.annotationBelow,
      armClassName: styles.annotationArmUpRight,
      labelClassName: styles.annotationLabelUpRight,
      dotClassName: styles.annotationDot,
      textClassName: styles.annotationText,
      text: (
        <>
          Allow A.I. <br /> to Scan Your Face
        </>
      ),
    },
  },
  gallery: {
    src: "/gallery.svg",
    alt: "Choose from gallery",
    backdropClassName: `${styles.iconBackdrop} ${styles.iconBackdropGallery}`,
    imageClassName: `${styles.iconImage} ${styles.iconImageGallery}`,
    imageFill: false,
    annotation: {
      layerClassName: styles.annotationBelow,
      armClassName: styles.annotationArmDownLeft,
      labelClassName: styles.annotationLabelDownLeft,
      dotClassName: styles.annotationDotGallery,
      textClassName: styles.annotationTextRight,
      text: (
        <>
          Allow A.I. <br /> access Gallery
        </>
      ),
    },
  },
} as const;

type PhaseOptionIcon = keyof typeof PHASE_ICONS;

interface PhaseOptionPanelProps {
  icon: PhaseOptionIcon;
}

export const PhaseOptionPanel = ({ icon }: PhaseOptionPanelProps) => {
  const { src, alt, backdropClassName, imageClassName, imageFill, annotation } = PHASE_ICONS[icon];

  return (
    <div className={styles.panel}>
      <div
        className={styles.center}
        style={{ "--phase-diamond-size": `${PHASE_DIAMOND_SIZE}px` } as React.CSSProperties}
      >
        <IntroDiamondField squareSize={PHASE_DIAMOND_SIZE} inline className={styles.diamondField} />

        {annotation ? (
          <div className={`${styles.annotation} ${annotation.layerClassName}`}>
            <div className={`${styles.annotationArm} ${annotation.armClassName}`}>
              <div className={styles.annotationLine} aria-hidden="true" />
              <div className={`${styles.annotationLabel} ${annotation.labelClassName}`}>
                <div className={annotation.dotClassName} aria-hidden="true" />
                {"text" in annotation && annotation.text ? (
                  <p className={annotation.textClassName}>{annotation.text}</p>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <div className={styles.iconWrap}>
          <div className={styles.iconFrame}>
            <div className={backdropClassName}>
              {imageFill ? (
                <Image src={src} alt={alt} fill className={imageClassName} />
              ) : (
                <Image src={src} alt={alt} width={100} height={100} className={imageClassName} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
