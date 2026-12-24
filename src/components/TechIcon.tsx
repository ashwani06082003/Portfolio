import React from "react";
import {
  BarChart3,
  Database,
  DatabaseZap,
  Gauge,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const iconBoxClass =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]";

export function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  // Backend
  if (key.includes(".net framework") || key.includes("asp.net core")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="5" fill="#512BD4" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="8.5"
            fontWeight="800"
            fill="#FFFFFF"
          >
            .NET
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("asp.net mvc") || key.includes("razor pages")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="5" fill="#512BD4" fillOpacity="0.16" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="7.2"
            fontWeight="800"
            fill="#7C5CE6"
          >
            MVC
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("ado.net")) {
    return (
      <span className={`${iconBoxClass} text-[#7C5CE6]`} aria-hidden="true">
        <DatabaseZap className="h-4 w-4" />
      </span>
    );
  }

  if (key.includes("node.js")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 2.2 3.5 7.1v9.8L12 21.8l8.5-4.9V7.1L12 2.2Z"
            fill="#5FA04E"
            fillOpacity="0.18"
            stroke="#5FA04E"
            strokeWidth="1.7"
          />
          <text
            x="12"
            y="14.7"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="7.2"
            fontWeight="800"
            fill="#5FA04E"
          >
            JS
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("identity")) {
    return (
      <span className={`${iconBoxClass} text-[var(--accent)]`} aria-hidden="true">
        <ShieldCheck className="h-4 w-4" />
      </span>
    );
  }

  // Frontend
  if (key.includes("next.js") || key.includes("react")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <circle cx="12" cy="12" r="2" fill="#0EA5E9" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#0EA5E9"
            strokeWidth="1.5"
          />
        </svg>
      </span>
    );
  }

  if (key.includes("typescript")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <text
            x="16.5"
            y="18.5"
            textAnchor="end"
            fontFamily="system-ui, sans-serif"
            fontSize="10.5"
            fontWeight="800"
            fill="#FFFFFF"
          >
            TS
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#06B6D4">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      </span>
    );
  }

  if (key.includes("bootstrap")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="5" fill="#7952B3" />
          <text
            x="12"
            y="16.5"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="13"
            fontWeight="800"
            fill="#FFFFFF"
          >
            B
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("jquery")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="5" fill="#0769AD" fillOpacity="0.16" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="9"
            fontWeight="800"
            fill="#2B8AD4"
          >
            jQ
          </text>
        </svg>
      </span>
    );
  }

  if (key.includes("html5")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" fill="#E34F26" />
          <path
            d="M7.8 8h8.4l-.3 2.5H10.4l.2 2h5.1l-.4 4-3.3 1-3.3-1-.2-2"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  // Databases
  if (key.includes("mssql") || key.includes("sql server")) {
    return (
      <span className={`${iconBoxClass} text-[#CC2927]`} aria-hidden="true">
        <Database className="h-4 w-4" />
      </span>
    );
  }

  if (key.includes("postgresql")) {
    return (
      <span className={`${iconBoxClass} text-[#336791]`} aria-hidden="true">
        <Database className="h-4 w-4" />
      </span>
    );
  }

  if (key.includes("mysql")) {
    return (
      <span className={`${iconBoxClass} text-[#4479A1]`} aria-hidden="true">
        <Database className="h-4 w-4" />
      </span>
    );
  }

  if (key.includes("ssms") || key.includes("query")) {
    return (
      <span className={`${iconBoxClass} text-[var(--accent)]`} aria-hidden="true">
        <Gauge className="h-4 w-4" />
      </span>
    );
  }

  // Auth, Payments & SaaS
  if (key.includes("razorpay")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path d="M14.5 3 8.8 21h3.6L19 3h-4.5Z" fill="#3395FF" />
          <path d="M5 12.2 10.6 9 7.8 21H4.5l.5-8.8Z" fill="#0C2451" className="dark:fill-[#60A5FA]" />
        </svg>
      </span>
    );
  }

  if (key.includes("google oauth")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <path
            d="M21.6 12.2c0-.7-.1-1.3-.2-2H12v3.8h5.4c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"
            fill="#4285F4"
          />
          <path
            d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6C4.8 19.8 8.1 22 12 22Z"
            fill="#34A853"
          />
          <path
            d="M6.4 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9V7.5H3.1C2.4 8.9 2 10.4 2 12s.4 3.1 1.1 4.5l3.3-2.6Z"
            fill="#FBBC05"
          />
          <path
            d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z"
            fill="#EA4335"
          />
        </svg>
      </span>
    );
  }

  if (key.includes("looker")) {
    return (
      <span className={`${iconBoxClass} text-[#4285F4]`} aria-hidden="true">
        <BarChart3 className="h-4 w-4" />
      </span>
    );
  }

  if (key.includes("cron") || key.includes("zip")) {
    return (
      <span className={`${iconBoxClass} text-[var(--accent)]`} aria-hidden="true">
        <Workflow className="h-4 w-4" />
      </span>
    );
  }

  // Tools
  if (key.includes("visual studio")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M17.2 2.5 9.5 10 4.6 6.2 3 7.5v9l1.6 1.3 4.9-3.8 7.7 7.5 3.8-1.8V4.3l-3.8-1.8Z"
            fill="#007ACC"
          />
          <path
            d="M17 7.2 11.4 12 17 16.8V7.2Z"
            fill="#FFFFFF"
            fillOpacity="0.92"
          />
        </svg>
      </span>
    );
  }

  if (key.includes("github")) {
    return (
      <span className={`${iconBoxClass} text-[var(--text-primary)]`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      </span>
    );
  }

  if (key.includes("vercel")) {
    return (
      <span className={`${iconBoxClass} text-[var(--text-primary)]`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M12 4 21 20H3L12 4Z" />
        </svg>
      </span>
    );
  }

  if (key.includes("filezilla")) {
    return (
      <span className={iconBoxClass} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <rect width="24" height="24" rx="5" fill="#BF0000" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontFamily="system-ui, sans-serif"
            fontSize="9.5"
            fontWeight="800"
            fill="#FFFFFF"
          >
            FZ
          </text>
        </svg>
      </span>
    );
  }

  return (
    <span className={`${iconBoxClass} text-[var(--accent)]`} aria-hidden="true">
      <Server className="h-4 w-4" />
    </span>
  );
}
