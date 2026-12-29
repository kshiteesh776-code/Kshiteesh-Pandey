"use client";

import { motion } from "framer-motion";

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Original animated geometric monogram for Kshiteesh Pandey (KP).
 * Clean, minimal ink circle with a stroke-drawn KP path and an electric-blue cloud vertex.
 */
export function BrandLogo({ size = 30, className }: BrandLogoProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
      initial="rest"
      whileHover="hover"
    >
      <circle cx="18" cy="18" r="18" fill="#0E0E0E" />
      <motion.path
        d="M11.5 10.5V25.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <motion.path
        d="M18.5 10.5L12.5 17.5L19 25.5"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <motion.path
        d="M21 10.5H23.5C25.9 10.5 27.4 11.9 27.4 14.1C27.4 16.3 25.9 17.8 23.5 17.8H21V25.5"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.85, delay: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <motion.circle
        cx="26.8"
        cy="23.8"
        r="2.2"
        fill="#2F55FF"
        variants={{
          rest: { scale: 1 },
          hover: { scale: 1.35, transition: { type: "spring", stiffness: 450, damping: 18 } },
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.65, duration: 0.3 }}
      />
    </motion.svg>
  );
}
