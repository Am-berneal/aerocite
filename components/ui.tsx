"use client";

import Link from "next/link";
import clsx from "clsx";
import { motion, type HTMLMotionProps } from "framer-motion";
import Icon from "./Icon";

export function PageHeader({
  title,
  eyebrow,
  backHref,
  right,
}: {
  title: string;
  eyebrow?: string;
  backHref?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 bg-primary text-on-primary border-b border-primary/70">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {backHref && (
            <Link
              href={backHref}
              aria-label="Back"
              className="w-9 h-9 shrink-0 flex items-center justify-center border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Icon name="arrow_back" size={20} />
            </Link>
          )}
          <div className="min-w-0">
            <h1 className="font-headline text-lg truncate">{title}</h1>
            {eyebrow && (
              <p className="font-mono text-[11px] text-primary-container/80 truncate">
                {eyebrow}
              </p>
            )}
          </div>
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </header>
  );
}

export function Container({
  className,
  children,
  wide = false,
}: {
  className?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-4 lg:px-8 py-5",
        wide ? "max-w-6xl" : "max-w-6xl",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Card({
  className,
  children,
  hover = false,
  glow = false,
  ...rest
}: HTMLMotionProps<"div"> & { hover?: boolean; glow?: boolean }) {
  return (
    <motion.div
      className={clsx(
        "bg-surface border border-outline-variant rounded-xl",
        hover && "transition-shadow hover:shadow-lg",
        glow && "block-glow",
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reveal — animates a content "block" in once it scrolls into view,
 * rather than all at once on page load. Used to give each section of a
 * page (hero, stat block, table, form) its own entrance beat.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
}) {
  const offset =
    direction === "up"
      ? { y: distance }
      : direction === "down"
      ? { y: -distance }
      : direction === "left"
      ? { x: distance }
      : direction === "right"
      ? { x: -distance }
      : {};

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * RevealGroup — staggers a set of block children in as a group scrolls
 * into view (used for rows of cards/sections instead of one Reveal each).
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.5, ease: [0.2, 0, 0, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Badge({
  tone = "neutral",
  icon,
  children,
  className,
}: {
  tone?: "success" | "warning" | "error" | "secondary" | "neutral";
  icon?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const tones: Record<string, string> = {
    success: "bg-success-container text-on-success-container border-success/40",
    warning: "bg-warning-container text-on-warning-container border-warning/50",
    error: "bg-error-container text-on-error-container border-error/40",
    secondary: "bg-secondary-container text-on-secondary-container border-secondary/40",
    neutral: "bg-surface-container text-on-surface-variant border-outline-variant",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-label text-xs tabular-nums",
        tones[tone],
        className
      )}
    >
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: HTMLMotionProps<"button"> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
}) {
  const variants: Record<string, string> = {
    primary: "bg-primary text-on-primary hover:opacity-90",
    secondary: "bg-secondary text-on-secondary hover:opacity-90",
    ghost: "bg-transparent text-on-surface hover:bg-surface-container",
    outline:
      "bg-surface border border-outline-variant text-on-surface hover:bg-surface-container",
  };
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.015 }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-label text-sm transition-colors",
        variants[variant],
        className
      )}
      {...rest}
    >
      {children}
    </motion.button>
  );
}

export function StatRing({
  value,
  total,
  size = 160,
  label,
}: {
  value: number;
  total: number;
  size?: number;
  label?: string;
}) {
  const pct = total === 0 ? 0 : value / total;
  const r = (size - 24) / 2;
  const circumference = 2 * Math.PI * r;
  const dash = circumference * pct;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={14}
          className="stroke-surface-container-high"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={14}
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - dash }}
          transition={{ duration: 1.1, ease: [0.2, 0, 0, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono font-bold text-3xl text-primary tabular-nums">
          {value}/{total}
        </span>
        {label && (
          <span className="font-label text-xs text-on-surface-variant mt-0.5">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

export const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.06 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.2, 0, 0, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}
