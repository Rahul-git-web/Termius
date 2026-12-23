import React, { useId } from "react";

export type TermiusLogoSize = "sm" | "md" | "lg";
export type TermiusLogoVariant = "brand" | "mono";

export interface TermiusLogoProps {
  /** Whether to display the "Termius" wordmark beside the icon mark. */
  showText?: boolean;
  /** Controls the icon and wordmark scale. */
  size?: TermiusLogoSize;
  /** "brand" renders the cyan-indigo-purple mark; "mono" inherits currentColor. */
  variant?: TermiusLogoVariant;
  /** Optional subtitle displayed beneath the wordmark (e.g. role label). */
  subtitle?: string;
  /** Renders the wordmark in uppercase tracking when true. */
  uppercase?: boolean;
  className?: string;
  textClassName?: string;
}

const SIZE_CONFIG: Record<
  TermiusLogoSize,
  { icon: number; iconClass: string; textClass: string; subtitleClass: string; gapClass: string }
> = {
  sm: {
    icon: 32,
    iconClass: "w-8 h-8",
    textClass: "text-base font-extrabold tracking-wide",
    subtitleClass: "text-[9px] tracking-widest",
    gapClass: "gap-2.5",
  },
  md: {
    icon: 36,
    iconClass: "w-8 h-8 sm:w-9 sm:h-9",
    textClass: "text-sm sm:text-base font-black tracking-wider",
    subtitleClass: "text-[8px] sm:text-[10px] tracking-widest",
    gapClass: "gap-2.5 sm:gap-3",
  },
  lg: {
    icon: 48,
    iconClass: "w-12 h-12",
    textClass: "text-xl sm:text-2xl font-black tracking-wider",
    subtitleClass: "text-xs tracking-widest",
    gapClass: "gap-3",
  },
};

export function TermiusLogo({
  showText = true,
  size = "md",
  variant = "brand",
  subtitle,
  uppercase = false,
  className = "",
  textClassName = "",
}: TermiusLogoProps) {
  const rawId = useId();
  const gradId = `termius-logo-grad-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const cfg = SIZE_CONFIG[size];
  const isMono = variant === "mono";

  return (
    <span className={`inline-flex items-center ${cfg.gapClass} min-w-0 ${className}`}>
      <svg
        width={cfg.icon}
        height={cfg.icon}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${cfg.iconClass} shrink-0 transition-transform duration-300 group-hover:scale-105 ${isMono
            ? ""
            : "drop-shadow-[0_4px_12px_rgba(79,70,229,0.28)] group-hover:drop-shadow-[0_4px_16px_rgba(6,182,212,0.38)]"
          }`}
      >
        {!isMono && (
          <defs>
            <linearGradient
              id={gradId}
              x1="2"
              y1="30"
              x2="30"
              y2="2"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="52%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        )}

        {/* Rounded geometric container */}
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill={isMono ? "none" : `url(#${gradId})`}
          stroke={isMono ? "currentColor" : "rgba(255,255,255,0.18)"}
          strokeWidth={isMono ? "2" : "1"}
        />

        {/* Terminal prompt chevron (>) */}
        <path
          d="M9.5 11.25L15 16L9.5 20.75"
          stroke={isMono ? "currentColor" : "#ffffff"}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Minimal command cursor bar (_) */}
        <line
          x1="16.75"
          y1="20.75"
          x2="22.5"
          y2="20.75"
          stroke={isMono ? "currentColor" : "#ffffff"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Subtle node/orbit accent dot */}
        <circle
          cx="22.75"
          cy="10"
          r="2"
          fill={isMono ? "currentColor" : "#a5f3fc"}
        />
      </svg>

      {showText && (
        <span className="flex flex-col min-w-0 leading-tight">
          <span
            className={`${cfg.textClass} truncate ${isMono
                ? "text-current"
                : "bg-clip-text text-transparent dark:bg-gradient-to-r dark:from-white dark:via-slate-100 dark:to-cyan-300 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-600"
              } ${uppercase ? "uppercase" : ""} ${textClassName}`}
          >
            Termius
          </span>
          {subtitle && (
            <span
              className={`${cfg.subtitleClass} font-mono uppercase truncate -mt-0.5 ${isMono
                  ? "text-current opacity-75"
                  : "dark:text-cyan-400/80 text-indigo-600"
                }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
