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
  onSubmit?: () => void;
  animateEntrance?: boolean;
  isExiting?: boolean;
  autoFocus?: boolean;
}

export const IntroductionField = ({
  id,
  hint,
  placeholder,
  value,
  onChange,
  onSubmit,
  animateEntrance = false,
  isExiting = false,
  autoFocus = false,
}: IntroductionFieldProps) => {
  const [focused, setFocused] = useState(false);
  
  const animate = animateEntrance && !isExiting;
  const hasValue = value.trim().length > 0;
  const showPlaceholder = focused || hasValue;
  
  const hintText = hasNonLetterCharacters(value)
    ? INVALID_FIELD_HINT
    : showPlaceholder
      ? placeholder
      : hint;
      
  const sizingText = value || placeholder;
  
  const animAttrs = {
    "data-entrance": animate ? "intro-field" : undefined,
    "data-exiting": isExiting ? "intro-field" : undefined,
  };

  return (
    <div className={styles.wrapper}>
      <label
        className={styles.hint}
        htmlFor={id}
        data-entrance={animate ? "intro-hint" : undefined}
        data-exiting={isExiting ? "intro-hint" : undefined}
      >
        {hintText}
      </label>

      <div className={styles.inputGroup}>
        <span className={styles.fieldReveal} {...animAttrs}>
          <span className={styles.fieldSizer} data-value={sizingText}>
            <input
              id={id}
              className={styles.field}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onSubmit?.();
                }
              }}
              placeholder={focused ? "" : placeholder}
              autoComplete="off"
              autoFocus={autoFocus}
            />
            <span className={styles.underline} aria-hidden="true" />
          </span>
        </span>
      </div>
    </div>
  );
};
