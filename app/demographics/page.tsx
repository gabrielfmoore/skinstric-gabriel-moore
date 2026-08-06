"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressionButton } from "@/components/ProgressionButton";
import {
  loadDemographics,
  sortedScores,
  updateSelected,
  type DemographicCategory,
  type SelectedDemographics,
} from "@/lib/demographicsStorage";
import type { PhaseTwoData } from "@/lib/skinstricApi";
import { useProgressionEntrance } from "@/hooks/useProgressionEntrance";
import styles from "./page.module.css";

const CATEGORIES: { id: DemographicCategory; label: string }[] = [
  { id: "race", label: "Race" },
  { id: "age", label: "Age" },
  { id: "gender", label: "Sex" },
];

const formatLabel = (label: string) =>
  label.replace(/\b\w/g, (char) => char.toUpperCase());

const DemographicsPage = () => {
  const router = useRouter();
  const enter = useProgressionEntrance();
  const [data, setData] = useState<PhaseTwoData | null>(null);
  const [selected, setSelected] = useState<SelectedDemographics | null>(null);
  const [category, setCategory] = useState<DemographicCategory>("race");

  useEffect(() => {
    const stored = loadDemographics();
    if (!stored) {
      router.replace("/upload");
      return;
    }
    setData(stored.data);
    setSelected(stored.selected);
  }, [router]);

  const selectItem = (label: string) => {
    if (!selected) return;
    setSelected({ ...selected, [category]: label });
    updateSelected(category, label);
  };

  if (!data || !selected) return null;

  const scores = sortedScores(data[category]);
  const activeLabel = selected[category];
  const activePercent =
    scores.find((s) => s.label === activeLabel)?.percent ?? 0;

  const gaugeSize = 384;
  const strokeWidth = 2;
  const radius = (gaugeSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - activePercent / 100);

  return (
    <main className={styles.page}>
      <div className={styles.demographicsWrapper}>
        <div className={styles.demographics}>
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`${styles.demographicType} ${category === id ? styles.selected : ""}`}
              onClick={() => setCategory(id)}
              aria-pressed={category === id}
            >
              <span className={styles.demographicTypeTitle}>
                {formatLabel(selected[id])}
              </span>
              <span className={styles.demographicTypeValue}>{label}</span>
            </button>
          ))}
        </div>
        <div className={styles.demographic}>
          <span className={styles.demographicTitle}>
            {formatLabel(activeLabel)}
          </span>
          <div
            className={styles.gauge}
            role="img"
            aria-label={`${activePercent}% confidence`}
          >
            <svg
              className={styles.gaugeSvg}
              viewBox={`0 0 ${gaugeSize} ${gaugeSize}`}
              aria-hidden="true"
            >
              <circle
                className={styles.gaugeTrack}
                cx={gaugeSize / 2}
                cy={gaugeSize / 2}
                r={radius}
                strokeWidth={strokeWidth}
              />
              <circle
                className={styles.gaugeProgress}
                cx={gaugeSize / 2}
                cy={gaugeSize / 2}
                r={radius}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <p className={styles.gaugeValue}>
              {activePercent}
              <span className={styles.gaugePercent}>%</span>
            </p>
          </div>
        </div>
        <div className={styles.probabilities}>
          <div className={styles.probabilitiesHeader}>
            <span>{CATEGORIES.find((c) => c.id === category)?.label}</span>
            <span>A. I. Confidence</span>
          </div>
          <ul className={styles.probabilitiesList}>
            {scores.map(({ label, percent }) => {
              const active = label === activeLabel;
              return (
                <li key={label}>
                  <button
                    type="button"
                    className={`${styles.probabilityItem} ${active ? styles.probabilitySelected : ""}`}
                    onClick={() => selectItem(label)}
                    aria-pressed={active}
                  >
                    <span className={styles.probabilityLabel}>
                      <span className={styles.diamond} aria-hidden="true" />
                      {formatLabel(label)}
                    </span>
                    <span className={styles.probabilityValue}>{percent} %</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <ProgressionButton
        direction="left"
        label="Back"
        animateEntrance={enter}
        onClick={() => router.push("/analysis-hub")}
      />
    </main>
  );
};

export default DemographicsPage;
