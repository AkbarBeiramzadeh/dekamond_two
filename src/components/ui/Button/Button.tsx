"use client";
import React from "react";
import styles from "./Button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    loading?: boolean;
}

export default function Button({ loading, children, ...props }: ButtonProps) {
    return (
        <button className={styles.button} disabled={loading || props.disabled} {...props}>
            {loading ? "Loading..." : children}
        </button>
    );
}
