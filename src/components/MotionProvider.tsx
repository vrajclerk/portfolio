"use client";

import React from "react";
import { MotionConfig } from "motion/react";

interface MotionProviderProps {
  enabled?: boolean;
  children: React.ReactNode;
}

/**
 * Global Motion configuration provider synchronized with Payload CMS animation settings
 * and the user's OS prefers-reduced-motion setting.
 */
export function MotionProvider({ enabled = true, children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion={enabled ? "user" : "always"}>
      {children}
    </MotionConfig>
  );
}
