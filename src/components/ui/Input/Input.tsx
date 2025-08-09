"use client";
import React, { forwardRef } from "react";
import styles from "./Input.module.scss";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ error, ...props }, ref) => {
    return (
        <div className={styles.inputWrapper}>
            <input ref={ref} {...props} className={`${styles.input} ${error ? styles.error : ""}`} />
            {error && <span className={styles.errorMessage}>{error}</span>}
        </div>
    );
});

Input.displayName = "Input";
export default Input;
