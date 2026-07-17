import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  id: string;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  icon,
  iconPosition = "right",
  className = "",
  id,
  ...props
}: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-sky-600 hover:bg-sky-500 text-white focus:ring-sky-500 border border-sky-600 hover:border-sky-500 shadow-sm shadow-sky-100 active:scale-95",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-800 focus:ring-slate-300 border border-slate-200 hover:border-slate-300 active:scale-95",
    accent: "bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-500 hover:to-cyan-400 text-white focus:ring-sky-500 border border-transparent shadow-md shadow-sky-100 active:scale-95",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-600 hover:text-slate-900 focus:ring-slate-200 active:scale-95",
    outline: "bg-transparent border border-slate-200 hover:border-sky-400 hover:bg-sky-50/50 text-slate-600 hover:text-sky-600 focus:ring-slate-200 active:scale-95",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs font-medium gap-1.5",
    md: "px-4.5 py-2.5 text-sm font-medium gap-2",
    lg: "px-6 py-3.5 text-base font-semibold gap-2.5",
  };

  return (
    <button
      id={id}
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === "left" && <span className="flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="flex items-center">{icon}</span>}
    </button>
  );
}
