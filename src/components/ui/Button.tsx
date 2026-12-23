import React from "react";
import Link from "next/link";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  icon,
  iconPosition = "right",
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#030712] focus-visible:ring-offset-slate-50 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2 gap-2",
    lg: "text-base px-6 py-3 gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-cyan-500/25 hover:brightness-110 active:scale-[0.98]",
    secondary:
      "dark:bg-white/[0.06] dark:hover:bg-white/[0.1] bg-slate-100 hover:bg-slate-200 dark:text-slate-100 text-slate-800 border dark:border-white/10 border-slate-200/90 hover:border-slate-300 active:scale-[0.98] shadow-sm",
    outline:
      "border dark:border-cyan-500/40 border-indigo-600/40 dark:text-cyan-300 text-indigo-700 dark:hover:bg-cyan-500/10 hover:bg-indigo-50 dark:hover:border-cyan-400 hover:border-indigo-600 active:scale-[0.98]",
    ghost:
      "dark:text-slate-300 text-slate-700 hover:dark:text-white hover:text-slate-950 dark:hover:bg-white/[0.06] hover:bg-slate-100 active:scale-[0.98]",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    const isExternal = /^https?:\/\//.test(href) || target === "_blank";
    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={combinedClasses}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled} {...props}>
      {content}
    </button>
  );
}
