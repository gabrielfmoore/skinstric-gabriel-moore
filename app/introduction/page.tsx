"use client";

import { useEffect, useState } from "react";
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
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  useEffect(() => {
    setName(loadName());
    setLocation(loadLocation());
  }, []);

  const currentValue = step === "name" ? name : location;
  const isCurrentStepValid = isValidField(currentValue);
  const { hint, placeholder } = STEP_CONFIG[step];

  const handleBack = () => {
    if (isSubmitting) {
      return;
    }

    setSubmitError(null);
    setSubmitSuccess(null);

    if (step === "name") {
      clearIntroduction();
      setName("");
      setLocation("");
      setStep("name");
      router.push("/");
      return;
    }

    setStep("name");
  };

  const handleProceed = async () => {
    setSubmitError(null);
    setSubmitSuccess(null);

    if (step === "name") {
      if (!isValidField(name)) {
        return;
      }

      saveName(name);
      setStep("location");
      return;
    }

    if (!isValidField(location)) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedLocation = location.trim();

    saveLocation(trimmedLocation);
    setIsSubmitting(true);

    try {
      const result = await submitPhaseOne({
        name: trimmedName,
        location: trimmedLocation,
      });
      setSubmitSuccess(result.message);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-full flex-1 flex-col">
      <p className={styles.subheading}>To start analysis</p>
      <IntroDiamondField />

      <IntroductionField
        id={`introduction-${step}`}
        hint={hint}
        placeholder={placeholder}
        value={currentValue}
        onChange={step === "name" ? setName : setLocation}
      />

      {submitError ? (
        <p className={`${styles.feedback} ${styles.error}`} role="alert">
          {submitError}
        </p>
      ) : null}

      {submitSuccess ? (
        <p className={`${styles.feedback} ${styles.success}`} role="status">
          {submitSuccess}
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
