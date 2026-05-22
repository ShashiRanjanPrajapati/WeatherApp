"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "none";
  children: React.ReactNode;
  className?: string;
}

export default function Button({
  variant = "secondary",
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const baseStyles =
    "transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2 font-semibold";

  const variantStyles = {
    primary:
      "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/10 rounded-2xl text-sm px-6 py-3.5",
    secondary:
      "bg-slate-800/60 backdrop-blur-md border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-700/40 rounded-2xl p-2.5",
    ghost:
      "bg-transparent text-slate-400 hover:text-white",
    none: "",
  };

  const selectedStyles = variantStyles[variant];

  return (
    <button
      type={type}
      className={`${baseStyles} ${selectedStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
