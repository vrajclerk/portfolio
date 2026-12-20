"use client";

import React from "react";
import { motion } from "motion/react";

interface KineticHeadlineProps {
  text?: string | null;
  enabled?: boolean;
}

/**
 * Staggered kinetic hero display headline powered by spring physics.
 * Starts visible (opacity >= 0.88) so First Contentful / Largest Contentful Paint
 * is never delayed while still animating each word cleanly into final rest.
 */
export function KineticHeadline({ text, enabled = true }: KineticHeadlineProps) {
  const clean = text?.trim() || "Systems built to scale.";
  const words = clean.split(/\s+/);

  if (words.length <= 1) {
    const single = clean.endsWith(".") ? clean : `${clean}.`;
    return (
      <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-extrabold tracking-tight text-foreground leading-[1.08] break-words text-balance">
        {single}
      </h1>
    );
  }

  const lastWord = words[words.length - 1];
  const leadingWords = words.slice(0, -1);
  const formattedLast = lastWord.endsWith(".") ? lastWord : `${lastWord}.`;

  return (
    <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-extrabold tracking-tight text-foreground leading-[1.08] break-words text-balance">
      {leadingWords.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block mr-[0.24em]"
          initial={enabled ? { y: 12, opacity: 0.88 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 22,
            delay: enabled ? idx * 0.045 : 0,
          }}
        >
          {word}
        </motion.span>
      ))}
      <motion.span
        className="font-serif italic font-normal text-accent underline decoration-accent/40 decoration-wavy underline-offset-8 inline-block"
        initial={enabled ? { y: 14, opacity: 0.88 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 240,
          damping: 20,
          delay: enabled ? leadingWords.length * 0.045 + 0.03 : 0,
        }}
      >
        {formattedLast}
      </motion.span>
    </h1>
  );
}
