import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  id: string;
  key?: React.Key;
}

export default function Card({
  children,
  className = "",
  glowOnHover = true,
  padding = "md",
  id,
  ...props
}: CardProps) {
  const paddings = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  const glowStyle = glowOnHover ? "box-glow-hover transition-all duration-500 hover:-translate-y-1" : "";

  return (
    <div
      id={id}
      className={`bg-white/90 backdrop-blur-md border border-slate-200 rounded-xl shadow-xs overflow-hidden ${glowStyle} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
