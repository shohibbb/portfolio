import React from "react";

export type ToolId =
  | "python"
  | "pytorch"
  | "tensorflow"
  | "n8n"
  | "sql"
  | "scikitlearn"
  | "streamlit"
  | "looker"
  | "nextjs";

interface ToolLogoProps {
  id: ToolId;
  className?: string;
}

export function ToolLogo({ id, className = "h-4 w-4" }: ToolLogoProps) {
  switch (id) {
    case "python":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M11.914 2C6.81 2 7.13 4.212 7.13 4.212l.006 2.29h4.87v.688H5.2S2 6.827 2 11.868c0 5.041 2.794 4.862 2.794 4.862h1.667v-2.34s-.09-2.794 2.75-2.794h4.737s2.66.043 2.66-2.57V4.614S17.018 2 11.914 2zm-2.63 1.508a.86.86 0 1 1 0 1.72.86.86 0 0 1 0-1.72z" />
          <path d="M12.086 22c5.104 0 4.784-2.212 4.784-2.212l-.006-2.29h-4.87v-.688h6.806S22 17.173 22 12.132c0-5.041-2.794-4.862-2.794-4.862h-1.667v2.34s.09 2.794-2.75 2.794H10.05s-2.66-.043-2.66 2.57v4.412S6.982 22 12.086 22zm2.63-1.508a.86.86 0 1 1 0-1.72.86.86 0 0 1 0 1.72z" />
        </svg>
      );

    case "pytorch":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M12.005 2L6.29 7.715a8.078 8.078 0 0 0 0 11.428 8.078 8.078 0 0 0 11.428 0 8.078 8.078 0 0 0 0-11.428l-1.454 1.454a6.02 6.02 0 0 1 0 8.52 6.02 6.02 0 0 1-8.52 0 6.02 6.02 0 0 1 0-8.52L12.005 4.91V2zm3.26 4.08a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3z" />
        </svg>
      );

    case "tensorflow":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M12.37 2.2 3.5 7.3v4.12l5.7-3.28v11.64l3.17 1.82V2.2zm.76 0v19.4l3.17-1.82v-5.37l2.4 1.38v-3.5l-2.4-1.38V8.14l5.7 3.28V7.3l-8.87-5.1z" />
        </svg>
      );

    case "n8n":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="4.5" cy="12" r="2.2" />
          <circle cx="11.5" cy="12" r="2.2" />
          <circle cx="19" cy="7" r="2.2" />
          <circle cx="19" cy="17" r="2.2" />
          <path d="M6.7 12h2.6" />
          <path d="M13.5 11.2 17 8.1" />
          <path d="M13.5 12.8 17 15.9" />
        </svg>
      );

    case "sql":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
        </svg>
      );

    case "scikitlearn":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="6.5"
            transform="rotate(-18 12 12)"
          />
          <circle cx="8.5" cy="14" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="12" cy="11.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="9.5" r="1.4" fill="currentColor" stroke="none" />
          <path d="M6.5 15.5c2.5-2 5.5-4.2 10.5-6.5" />
        </svg>
      );

    case "streamlit":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 4.2 15.6 10.5 21.5 7.5 19.2 18.2H4.8L2.5 7.5l5.9 3L12 4.2zm-5.6 15.6h11.2v1.6H6.4v-1.6z" />
        </svg>
      );

    case "looker":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="14.5" cy="13.5" r="4.5" />
          <circle cx="8" cy="7.5" r="2.3" />
          <circle cx="6.2" cy="15.8" r="1.7" />
          <path d="M10 9.1 11.4 10.4" />
          <path d="M7.9 15.1 10.1 14.3" />
        </svg>
      );

    case "nextjs":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 1 0 6.18 17.85L10.35 9.75v6.4H8.6V7.5h1.85l6.86 8.85A8.25 8.25 0 1 1 20.25 12c0 1.48-.39 2.86-1.08 4.06l1.36 1.75A9.96 9.96 0 0 0 22 12c0-5.52-4.48-10-10-10zm2.4 5.5h1.75v5.1l-1.75-2.25V7.5z" />
        </svg>
      );
  }
}
