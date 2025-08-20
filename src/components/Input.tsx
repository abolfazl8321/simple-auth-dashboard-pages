"use client";
import React, { forwardRef } from "react";
import styles from "./Input.module.scss";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string | undefined;
  label?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ error, label, ...props }, ref) => {
  return (
    <div className={styles.wrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input ref={ref} className={styles.input} dir="rtl" {...props} />
      {error && <div className={styles.error}>{error}</div>}
    </div>
  );
});

Input.displayName = "Input";
export default Input;
