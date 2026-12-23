import React from "react";

export interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide" | "full";
}

export function PageContainer({
  children,
  className = "",
  size = "default",
}: PageContainerProps) {
  const sizeStyles = {
    narrow: "max-w-4xl",
    default: "max-w-7xl",
    wide: "max-w-screen-2xl",
    full: "max-w-full",
  };

  return (
    <div
      className={`w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${sizeStyles[size]} ${className}`}
    >
      {children}
    </div>
  );
}
