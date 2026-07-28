"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IntroductionField } from "@/components/IntroductionField";
import { IntroDiamondField } from "@/components/IntroDiamondField";
import { ProgressionButton } from "@/components/ProgressionButton";
import {
  isValidField,
  loadLocation,
  loadName,
  clearIntroduction,
  saveLocation,
  saveName,
} from "@/lib/introductionStorage";
import { submitPhaseOne } from "@/lib/skinstricApi";
import { INTRO_EXIT_MS } from "@/lib/introAnimation";
import styles from "./page.module.css";

type Step = "name" | "location";

const STEP_CONFIG = {
  name: {
    hint: "Click to type",
    placeholder: "Introduce yourself",
  },
  location: {
    hint: "Where are you from?",
    placeholder: "Where are you from?",
  },
} as const;

const Introduction = () => {
  const router = useRouter();
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    setName(loadName());
    setLocation(loadLocation());
  }, []);

  useLayoutEffect(() => {
    document.body.setAttribute("data-intro-ready", "");

    return () => {
      document.body.removeAttribute("data-intro-ready");
    };
  }, []);

  const currentValue = step === "name" ? name : location;
  const isCurrentStepValid = isValidField(currentValue);
  const { hint, placeholder } = STEP_CONFIG[step];

  const playExitThen = (action: () => void) => {
    if (isExiting) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      action();
      return;
    }

    setIsExiting(true);
    window.setTimeout(() => {
      action();
      setIsExiting(false);
    }, INTRO_EXIT_MS);
  };

  const handleBack = () => {
    if (isSubmitting || isExiting) {
      return;
    }

    setSubmitError(null);

    if (step === "name") {
      playExitThen(() => {
        clearIntroduction();
        setName("");
        setLocation("");
        setStep("name");
        router.push("/");
      });
      return;
    }

    playExitThen(() => setStep("name"));
  };

  const handleProceed = async () => {
    if (isExiting) {
      return;
    }

    setSubmitError(null);

    if (step === "name") {
      if (!isValidField(name)) {
        return;
      }

      playExitThen(() => {
        saveName(name);
        setStep("location");
      });
      return;
    }

    if (!isValidField(location)) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedLocation = location.trim();

    saveLocation(trimmedLocation);

    void submitPhaseOne({
      name: trimmedName,
      location: trimmedLocation,
    }).catch((error) => {
      console.error(error);
    });

    playExitThen(() => router.push("/upload"));
  };

  return (
    <main className="relative flex min-h-full flex-1 flex-col">
      <p className={styles.subheading} data-entrance="intro-subheading">
        To start analysis
      </p>
      <IntroDiamondField />

      <IntroductionField
        key={step}
        id={`introduction-${step}`}
        hint={hint}
        placeholder={placeholder}
        value={currentValue}
        onChange={step === "name" ? setName : setLocation}
        animateEntrance
        isExiting={isExiting}
      />

      {submitError ? (
        <p className={`${styles.feedback} ${styles.error}`} role="alert">
          {submitError}
        </p>
      ) : null}

      <ProgressionButton
        direction="left"
        label="Back"
        onClick={handleBack}
        hidden={isSubmitting}
      />
      <ProgressionButton
        direction="right"
        label="Proceed"
        onClick={handleProceed}
        hidden={!isCurrentStepValid || isSubmitting}
      />
    </main>
  );
};

export default Introduction;
