"use client";

import React from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  download?: boolean | string;
  target?: string;
  rel?: string;
  strength?: number;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  download,
  target,
  rel,
  ariaLabel,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={`inline-flex items-center justify-center transition-colors duration-200 ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      className={`inline-flex items-center justify-center transition-colors duration-200 ${className}`}
    >
      {children}
    </button>
  );
}
