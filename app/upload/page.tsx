"use client";

import { useRouter } from "next/navigation";
import { PhaseOptionPanel } from "@/components/PhaseOptionPanel";
import { ProgressionButton } from "@/components/ProgressionButton";
import introStyles from "../introduction/page.module.css";
import styles from "./page.module.css";

const Upload = () => {
  const router = useRouter();

  return (
    <main className="relative flex min-h-full flex-1 flex-col">
      <p className={introStyles.subheading}>To start analysis</p>

      <div className={styles.split}>
        <div className={styles.half}>
          <PhaseOptionPanel icon="shutter" />
        </div>
        <div className={styles.half}>
          <PhaseOptionPanel icon="gallery" />
        </div>
      </div>

      <ProgressionButton
        direction="left"
        label="Back"
        onClick={() => router.push("/introduction")}
      />
    </main>
  );
};

export default Upload;
