"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { IntroductionField } from "@/components/IntroductionField";
import { DiamondField } from "@/components/DiamondField";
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
import { TIMINGS, checkReducedMotion } from "@/lib/animations";
import { useProgressionEntrance } from "@/hooks/useProgressionEntrance";

type Step = "name" | "location";

const STEPS = {
  name: {
    hint: "Click to type",
    placeholder: "Introduce yourself",
  },
  location: {
    hint: "Where are you from?",
    placeholder: "Your location",
  },
} as const;

const Introduction = () => {
  const router = useRouter();
  const enter = useProgressionEntrance();
  const [step, setStep] = useState<Step>("name");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);
  const [diamondsExiting, setDiamondsExiting] = useState(false);

  useEffect(() => {
    setName(loadName());
    setLocation(loadLocation());
  }, []);

  useLayoutEffect(() => {
    document.body.dataset.intro = "ready";
    return () => {
      delete document.body.dataset.intro;
    };
  }, []);

  const value = step === "name" ? name : location;
  const valid = isValidField(value);
  const { hint, placeholder } = STEPS[step];

  const animateExit = (action: () => void, withDiamonds = false) => {
    if (exiting) return;

    if (checkReducedMotion()) {
      action();
      return;
    }

    setExiting(true);

    if (withDiamonds) {
      setTimeout(() => {
        requestAnimationFrame(() => setDiamondsExiting(true));
      }, TIMINGS.intro.fieldExit);
    }

    const duration = withDiamonds ? TIMINGS.intro.homeExit : TIMINGS.intro.fieldExit;

    setTimeout(action, duration);
  };

  // Reset exit flags after in-page step changes so the next field can enter.
  // Keep them set when navigating away so text stays clipped until unmount.
  const finishStepExit = (next: () => void) => {
    next();
    setExiting(false);
    setDiamondsExiting(false);
  };

  const handleBack = () => {
    if (submitting || exiting) return;

    setError(null);

    if (step === "name") {
      animateExit(() => {
        clearIntroduction();
        setName("");
        setLocation("");
        setStep("name");
        router.push("/");
      }, true);
      return;
    }

    animateExit(() => finishStepExit(() => setStep("name")));
  };

  const handleProceed = () => {
    if (exiting) return;

    setError(null);

    if (step === "name") {
      if (!valid) return;

      animateExit(() =>
        finishStepExit(() => {
          saveName(name);
          setStep("location");
        }),
      );
      return;
    }

    if (!valid) return;

    const trimmedName = name.trim();
    const trimmedLocation = location.trim();

    saveLocation(trimmedLocation);

    submitPhaseOne({
      name: trimmedName,
      location: trimmedLocation,
    }).catch((err) => {
      console.error(err);
    });

    animateExit(() => router.push("/upload"));
  };

  return (
    <main className="relative flex min-h-full flex-1 flex-col">
      <DiamondField exitRight={diamondsExiting} />

      <IntroductionField
        key={step}
        id={`introduction-${step}`}
        hint={hint}
        placeholder={placeholder}
        value={value}
        onChange={step === "name" ? setName : setLocation}
        onSubmit={handleProceed}
        animateEntrance
        isExiting={exiting}
        autoFocus={step === "location"}
      />

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <ProgressionButton direction="left" label="Back" onClick={handleBack} animateEntrance={enter} />
      <ProgressionButton
        direction="right"
        label="Proceed"
        onClick={handleProceed}
        animateEntrance={enter}
        hidden={!valid || submitting || exiting}
      />
    </main>
  );
};

export default Introduction;
