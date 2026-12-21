"use client";

import React from "react";

interface ActionButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  download?: boolean | string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

/**
 * Clean polymorphic button/link. Intentionally avoids prepending `inline-flex`
 * when the caller passes a responsive display class (e.g. `hidden sm:inline-flex`),
 * preventing Tailwind v4 cascade overrides on narrow mobile screens.
 */
export function ActionButton({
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
}: ActionButtonProps) {
  const hasExplicitDisplay = /\b(hidden|block|flex|inline-flex|inline-block|grid)\b/.test(
    className
  );
  const baseClasses = `${hasExplicitDisplay ? "" : "inline-flex "}items-center justify-center transition-colors duration-200 ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        download={download}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        className={baseClasses}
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
      className={baseClasses}
    >
      {children}
    </button>
  );
}
