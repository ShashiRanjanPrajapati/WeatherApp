"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface SpinnerProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export default function Spinner({
  size = 24,
  className = "",
  animate = true,
}: SpinnerProps) {
  return (
    <Loader2
      className={`${animate ? "animate-spin" : ""} ${className}`}
      size={size}
    />
  );
}
