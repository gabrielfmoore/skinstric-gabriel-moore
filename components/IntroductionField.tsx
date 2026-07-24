"use client";

import { useState } from "react";
import styles from "./IntroductionField.module.css";

interface IntroductionFieldProps {
  id: string;
  hint: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export const IntroductionField = ({
  id,
  hint,
  placeholder,
  value,
  onChange,
}: IntroductionFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={styles.wrapper}>
      <label className={styles.hint} htmlFor={id}>
        {isFocused ? placeholder : hint}
      </label>

      <div className={styles.inputGroup}>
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

        <span className={styles.underline} aria-hidden="true" />
      </div>
    </div>
  );
};
