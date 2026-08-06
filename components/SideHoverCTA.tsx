"use client";

import Link from "next/link";
import { DashedSquare } from "@/components/DashedSquare";
import { IconButton } from "@/components/IconButton";
import { armProgressionEntrance } from "@/lib/progressionEntrance";
import styles from "./SideHoverCTA.module.css";

interface SideHoverCTAProps {
  side: "left" | "right";
  label: string;
  href: string;
  isOffScreen?: boolean;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
  armEntrance?: boolean;
}

export const SideHoverCTA = ({
  side,
  label,
  href,
  isOffScreen = false,
  onHoverStart,
  onHoverEnd,
  armEntrance = false,
}: SideHoverCTAProps) => {
  return (
    <Link
      href={href}
      data-side-cta=""
      className={`${styles.sideCta} ${styles[side]} ${isOffScreen ? styles.offScreen : ""}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={armEntrance ? () => armProgressionEntrance() : undefined}
    >
      <div className={styles.chevronField} data-entrance={`chevron-${side}`} aria-hidden="true">
        <div className={`${styles.chevronLayer} ${styles.chevronOuter}`}>
          <DashedSquare className={styles.chevronSquare} />
        </div>
        <div className={`${styles.chevronLayer} ${styles.chevronMiddle}`}>
          <DashedSquare className={styles.chevronSquare} />
        </div>
        <div className={`${styles.chevronLayer} ${styles.chevronInner}`}>
          <DashedSquare className={styles.chevronSquare} />
        </div>
      </div>

      <span data-entrance={`cta-${side}`} className={styles.cta}>
        <IconButton direction={side} label={label} />
      </span>
    </Link>
  );
};
