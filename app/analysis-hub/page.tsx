"use client";

import { useRouter } from "next/navigation";
import { DiamondField } from "@/components/DiamondField";
import { ProgressionButton } from "@/components/ProgressionButton";
import { useProgressionEntrance } from "@/hooks/useProgressionEntrance";
import styles from "./page.module.css";

const OUTER_DIAGONAL = 762;
const MID_DIAGONAL = 682;
const INNER_DIAGONAL = 602;
const MAX_SCALE = 1.2;
const DIAMOND_SIZE = OUTER_DIAGONAL / (MAX_SCALE * Math.SQRT2);

const LAYERS = [
  { scale: MAX_SCALE, rotateDuration: "80s", opacity: 0.3 },
  { scale: MAX_SCALE * (MID_DIAGONAL / OUTER_DIAGONAL), rotateDuration: "96s", opacity: 0.6 },
  { scale: MAX_SCALE * (INNER_DIAGONAL / OUTER_DIAGONAL), rotateDuration: "120s", opacity: 1 },
];

const OPTIONS = [
  { id: "demographics", label: "Demographics", href: "/demographics" },
  { id: "cosmetic", label: "Cosmetic Concerns" },
  { id: "skin", label: <>Skin Type <br /> Details</> },
  { id: "weather", label: "Weather" },
];

const AnalysisHubPage = () => {
  const router = useRouter();
  const enter = useProgressionEntrance();

  return (
    <main className={styles.page}>
      <div
        className={styles.stage}
        style={
          {
            "--diamond-size": `${DIAMOND_SIZE}px`,
            "--outer-diagonal": `${OUTER_DIAGONAL}px`,
          } as React.CSSProperties
        }
      >
        <DiamondField
          squareSize={DIAMOND_SIZE}
          layers={LAYERS}
          inline
          spin={false}
          className={styles.diamonds}
        />

        <div className={styles.cluster}>
          {OPTIONS.map(({ id, label, href }) => (
            <button
              key={id}
              type="button"
              data-enabled={href ? "" : undefined}
              onClick={() => {
                if (href) router.push(href);
              }}
            >
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <ProgressionButton
        direction="left"
        label="Back"
        animateEntrance={enter}
        onClick={() => router.push("/upload")}
      />
      <ProgressionButton
        direction="right"
        label="Get Summary"
        animateEntrance={enter}
        onClick={() => {}}
      />
    </main>
  );
};

export default AnalysisHubPage;
