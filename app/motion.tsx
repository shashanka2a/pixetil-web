"use client";

import {
  useId,
  useRef,
  useState,
  type ReactNode,
  type HTMLAttributes,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const TIMING = {
  hover: 0.18,
  button: 0.22,
  reveal: 0.56,
  photo: 0.7,
  svg: 0.85,
  stagger: 0.08,
} as const;

export const VIEWPORT_ONCE = { once: true, amount: "some" } as const;

/**
 * Reusable upward fade reveal synced to viewport entry.
 * Renders immediately visible when prefers-reduced-motion is enabled.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = TIMING.reveal,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reusable stagger container for grid rows or stacked items.
 */
export function StaggerGroup({
  children,
  className,
  stagger = TIMING.stagger,
  delayChildren = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduced ? 0 : stagger,
            delayChildren: reduced ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 16,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduced ? 0 : TIMING.reveal, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Small 11px uppercase section label prefixed by an SVG line that draws horizontally.
 */
export function SectionLabel({
  children,
  immediate = false,
  delay = 0.08,
}: {
  children: ReactNode;
  immediate?: boolean;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <div className="eyebrow">
      <svg
        className="eyebrow-line"
        width="28"
        height="2"
        viewBox="0 0 28 2"
        fill="none"
        aria-hidden="true"
      >
        <motion.line
          x1="0"
          y1="1"
          x2="28"
          y2="1"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0, opacity: 0 }}
          {...(immediate
            ? { animate: { pathLength: 1, opacity: 1 } }
            : {
                whileInView: { pathLength: 1, opacity: 1 },
                viewport: VIEWPORT_ONCE,
              })}
          transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease: EASE }}
        />
      </svg>
      <span>{children}</span>
    </div>
  );
}

/**
 * Wrapper that plays an SVG icon sequence once on viewport entry and replays
 * on hover or keyboard focus via a monotonic playback key.
 */
export function AnimatedIcon({
  children,
  className,
  replayOnHover = true,
  ...rest
}: {
  children: (playKey: number, active: boolean) => ReactNode;
  className?: string;
  replayOnHover?: boolean;
} & Omit<HTMLAttributes<HTMLSpanElement>, "children">) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [replay, setReplay] = useState(0);

  const trigger = () => {
    if (replayOnHover && !reduced) setReplay((r) => r + 1);
  };

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={trigger}
      onFocus={trigger}
      {...rest}
    >
      {children(replay, reduced ? true : inView)}
    </span>
  );
}

/**
 * Inline Pixetil geometric P mark with subtle initial reveal on mount and
 * diagonal specular glint on hover.
 */
export function PixetilMark({
  size = 32,
  intro = false,
}: {
  size?: number;
  intro?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      className="brand-mark"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={"pearl-" + uid}
          x1="14"
          y1="6"
          x2="46"
          y2="47"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset=".57" stopColor="#D6D6D6" />
          <stop offset="1" stopColor="#A3A3A3" />
        </linearGradient>
        <linearGradient
          id={"silver-" + uid}
          x1="29"
          y1="17"
          x2="8"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EEEEEE" />
          <stop offset="1" stopColor="#999999" />
        </linearGradient>
        <clipPath id={"mark-clip-" + uid}>
          <path d="M6.5 36.5 16.1 12A11 11 0 0 1 26.4 5h11a20 20 0 0 1 0 40H24.2l4.9-12h8.3a8 8 0 0 0 0-16H27.1l-4.2 10.5c-2.1 5.4-8.2 9-16.4 9Z" />
          <path d="M6 41c7.7 0 14.4-2.6 18.3-6.8l-6.9 17.1C15.3 56.7 11.5 59 6 59H0l6-18Z" />
        </clipPath>
      </defs>
      <motion.path
        d="M6.5 36.5 16.1 12A11 11 0 0 1 26.4 5h11a20 20 0 0 1 0 40H24.2l4.9-12h8.3a8 8 0 0 0 0-16H27.1l-4.2 10.5c-2.1 5.4-8.2 9-16.4 9Z"
        fill={"url(#pearl-" + uid + ")"}
        initial={intro ? { opacity: 0, pathLength: 0 } : false}
        animate={{ opacity: 1, pathLength: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
      />
      <motion.path
        d="M6 41c7.7 0 14.4-2.6 18.3-6.8l-6.9 17.1C15.3 56.7 11.5 59 6 59H0l6-18Z"
        fill={"url(#silver-" + uid + ")"}
        initial={intro ? { opacity: 0, y: 4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: intro ? 0.14 : 0, ease: EASE }}
      />
      <g clipPath={"url(#mark-clip-" + uid + ")"}>
        <rect
          className="mark-glint"
          x="-28"
          y="-8"
          width="18"
          height="82"
          fill="rgba(255,255,255,0.42)"
          transform="rotate(22 32 32)"
        />
      </g>
    </svg>
  );
}
