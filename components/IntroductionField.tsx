"use client";

import { useState } from "react";
import { hasNonLetterCharacters, INVALID_FIELD_HINT } from "@/lib/introductionStorage";
import styles from "./IntroductionField.module.css";

interface IntroductionFieldProps {
  id: string;
  hint: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  animateEntrance?: boolean;
  isExiting?: boolean;
}

export const IntroductionField = ({
  id,
  hint,
  placeholder,
  value,
  onChange,
  animateEntrance = false,
  isExiting = false,
}: IntroductionFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const shouldAnimate = animateEntrance && !isExiting;
  const hasValue = value.trim().length > 0;
  const showPlaceholderHint = isFocused || hasValue;
  const hintText = hasNonLetterCharacters(value)
    ? INVALID_FIELD_HINT
    : showPlaceholderHint
      ? placeholder
      : hint;

  return (
    <div className={`${styles.wrapper} ${isExiting ? styles.exiting : ""}`}>
      <label
        className={styles.hint}
        htmlFor={id}
        data-entrance={shouldAnimate ? "intro-hint" : undefined}
        data-exiting={isExiting ? "intro-hint" : undefined}
      >
        {hintText}
      </label>

      <div className={styles.inputGroup}>
        <span
          className={styles.fieldReveal}
          data-entrance={shouldAnimate ? "intro-field" : undefined}
          data-exiting={isExiting ? "intro-field" : undefined}
        >
          <input
            id={id}
            className={styles.field}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={isFocused ? "" : placeholder}
            autoComplete="off"
            size={Math.max(value.length, placeholder.length)}
          />
        </span>

        <span className={styles.underline} aria-hidden="true" />
      </div>
    </div>
  );
};
