"use client";

import { motion } from "motion/react";
import { EASE } from "./motion";

const STROKE = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.5,
};

/**
 * Step 1 — Organize: three photo outlines slide into a grid, folder draws
 * around them, and a subtle completion check appears.
 */
export function OrganizeIcon({
  playKey = 0,
  active = true,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="step-svg"
    >
      <motion.rect
        x="5.5"
        y="12"
        width="5"
        height="4.2"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
        initial={active ? { x: -3, opacity: 0.4 } : false}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
      />
      <motion.rect
        x="12"
        y="12"
        width="5"
        height="4.2"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
        initial={active ? { y: -3, opacity: 0.4 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.06, ease: EASE }}
      />
      <motion.rect
        x="5.5"
        y="17.8"
        width="5"
        height="4.2"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
        initial={active ? { y: 3, opacity: 0.4 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.12, ease: EASE }}
      />
      <motion.path
        d="M3 8.5a2 2 0 0 1 2-2h4.2l2.1 2.2H23a2 2 0 0 1 2 2v10.8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8.5Z"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { pathLength: 0.25 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
      />
      <motion.path
        d="M15.2 19.6l1.7 1.7 3.6-3.7"
        stroke={active ? "var(--accent)" : "currentColor"}
        {...STROKE}
        initial={active ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: active ? 1 : 0.48 }}
        transition={{ duration: 0.3, delay: active ? 0.48 : 0, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Step 2 — Compare: single frame separates into two frames while a vertical
 * comparison divider gently sweeps across.
 */
export function CompareIcon({
  playKey = 0,
  active = true,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="step-svg"
    >
      <motion.rect
        x="3.5"
        y="6.5"
        width="9"
        height="15"
        rx="2"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { x: 4, opacity: 0.5 } : false}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.rect
        x="15.5"
        y="6.5"
        width="9"
        height="15"
        rx="2"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { x: -4, opacity: 0.5 } : false}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.line
        x1="14"
        y1="3.5"
        x2="14"
        y2="24.5"
        stroke={active ? "var(--accent)" : "currentColor"}
        {...STROKE}
        initial={active ? { pathLength: 0, x: -2 } : false}
        animate={
          active
            ? { pathLength: 1, x: [0, 3, 0] }
            : { pathLength: 1, x: 0 }
        }
        transition={{
          pathLength: { duration: 0.35, delay: 0.2, ease: EASE },
          x: { duration: 0.65, delay: 0.28, ease: EASE },
        }}
      />
    </svg>
  );
}

/**
 * Step 3 — Select: photo frame appears, selection flag draws in, checkmark finishes.
 */
export function SelectIcon({
  playKey = 0,
  active = true,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="step-svg"
    >
      <motion.rect
        x="3.5"
        y="5.5"
        width="21"
        height="17"
        rx="2.5"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { pathLength: 0.25 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.path
        d="M10 19V9.5l7.5 3L10 15.5"
        stroke={active ? "var(--accent)" : "currentColor"}
        {...STROKE}
        initial={active ? { pathLength: 0, opacity: 0.4 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.4, delay: active ? 0.2 : 0, ease: EASE }}
      />
      <motion.path
        d="M16.5 18l1.6 1.6 3.1-3.2"
        stroke={active ? "var(--accent)" : "currentColor"}
        {...STROKE}
        initial={active ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: active ? 1 : 0.48 }}
        transition={{ duration: 0.28, delay: active ? 0.48 : 0, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Step 4 — Export: stacked outlines, downward arrow into folder, progress ring -> check.
 */
export function ExportIcon({
  playKey = 0,
  active = true,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="step-svg"
    >
      <motion.path
        d="M5 17.5V21a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3.5"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { pathLength: 0.25 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      />
      <motion.g
        initial={active ? { y: -4, opacity: 0.4 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.38, delay: active ? 0.14 : 0, ease: EASE }}
      >
        <line x1="14" y1="6.5" x2="14" y2="16" stroke="currentColor" {...STROKE} />
        <path d="M10.2 12.6L14 16.4l3.8-3.8" stroke="currentColor" {...STROKE} />
      </motion.g>
      <motion.circle
        cx="21"
        cy="8"
        r="4.2"
        stroke={active ? "var(--accent)" : "currentColor"}
        strokeWidth="1.25"
        strokeLinecap="round"
        initial={active ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: active ? 1 : 0.45 }}
        transition={{ duration: 0.42, delay: active ? 0.3 : 0, ease: EASE }}
      />
      <motion.path
        d="M19.2 8.1l1.2 1.2 2.4-2.5"
        stroke={active ? "var(--accent)" : "currentColor"}
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={active ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: active ? 1 : 0.45 }}
        transition={{ duration: 0.25, delay: active ? 0.56 : 0, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Feature 1 — Review duplicates (44px): two offset photo frames slide into
 * alignment, preferred frame highlights, checkmark marks keeper, copy softens.
 */
export function DuplicatesIcon({
  playKey = 0,
  active = false,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="feat-svg"
    >
      {/* Back copy frame — aligns slightly, then softens without disappearing */}
      <motion.rect
        x="8"
        y="9"
        width="22"
        height="26"
        rx="3.5"
        stroke="currentColor"
        {...STROKE}
        initial={active ? { x: -4, y: -3, opacity: 0.75 } : { opacity: 0.5 }}
        animate={
          active
            ? { x: 2, y: 1, opacity: 0.34 }
            : { x: -4, y: -3, opacity: 0.5 }
        }
        transition={{ duration: 0.7, ease: EASE }}
      />
      {/* Primary keeper frame */}
      <motion.rect
        x="15"
        y="12"
        width="22"
        height="26"
        rx="3.5"
        stroke="var(--accent)"
        {...STROKE}
        initial={active ? { x: 4, y: 2, opacity: 0.6 } : { opacity: 0.75 }}
        animate={
          active
            ? { x: 0, y: 0, opacity: 1 }
            : { x: 4, y: 2, opacity: 0.75 }
        }
        transition={{ duration: 0.7, ease: EASE }}
      />
      {/* Horizon line inside keeper frame */}
      <motion.path
        d="M19 31l5-5 4.2 3.8 2.8-2.6 2 2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={active ? { opacity: 0 } : { opacity: 0.4 }}
        animate={active ? { opacity: 0.68 } : { opacity: 0.4 }}
        transition={{ duration: 0.35, delay: 0.25, ease: EASE }}
      />
      {/* Checkmark marking preferred photograph */}
      <motion.path
        d="M21 20.5l3.1 3.1 6.4-6.6"
        stroke="var(--accent)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={active ? { pathLength: 0, opacity: 0 } : { pathLength: 0 }}
        animate={
          active
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: 0, opacity: 0 }
        }
        transition={{ duration: 0.38, delay: 0.52, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Feature 2 — Match a client list (44px): three filename rows with tiny
 * thumbnails, downward scanning line, matching rows receive checkmarks.
 */
export function ClientListIcon({
  playKey = 0,
  active = false,
}: {
  playKey?: number;
  active?: boolean;
}) {
  const rows = [11, 22, 33];
  return (
    <svg
      key={playKey}
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="feat-svg"
    >
      {rows.map((y, i) => (
        <g key={y}>
          <rect
            x="6"
            y={y}
            width="6"
            height="6"
            rx="1.2"
            stroke="currentColor"
            strokeWidth="1.35"
            opacity="0.72"
          />
          <line
            x1="15.5"
            y1={y + 3}
            x2={i === 1 ? 30 : 32}
            y2={y + 3}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity={i === 2 ? 0.5 : 0.78}
          />
          {i < 2 && (
            <motion.path
              d={`M35.5 ${y + 3.2}l2 2 4-4.2`}
              stroke="var(--accent)"
              {...STROKE}
              initial={active ? { pathLength: 0, opacity: 0 } : { pathLength: 0 }}
              animate={
                active
                  ? { pathLength: 1, opacity: 1 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{ duration: 0.28, delay: 0.28 + i * 0.2, ease: EASE }}
            />
          )}
          {i === 2 && (
            <motion.circle
              cx="38.2"
              cy={y + 3}
              r="2.1"
              stroke="currentColor"
              strokeWidth="1.35"
              opacity="0.62"
              initial={active ? { scale: 0.5, opacity: 0 } : false}
              animate={active ? { scale: 1, opacity: 0.65 } : { opacity: 0 }}
              transition={{ duration: 0.26, delay: 0.7, ease: EASE }}
            />
          )}
        </g>
      ))}
      {/* Scanning hairline sweeping down across the list */}
      <motion.line
        x1="4"
        y1="8"
        x2="44"
        y2="8"
        stroke="var(--accent)"
        strokeWidth="1.25"
        strokeLinecap="round"
        initial={active ? { y: 0, opacity: 0 } : { opacity: 0 }}
        animate={
          active
            ? { y: [0, 32], opacity: [0, 0.9, 0.9, 0] }
            : { opacity: 0 }
        }
        transition={{ duration: 0.85, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Feature 3 — Keep originals in place (44px): photo outline + shield drawn
 * around it, lock closes gently, copy slides out while original stays still.
 */
export function OriginalsIcon({
  playKey = 0,
  active = false,
}: {
  playKey?: number;
  active?: boolean;
}) {
  return (
    <svg
      key={playKey}
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="feat-svg"
    >
      {/* Stationary original photo inside shield */}
      <rect
        x="11"
        y="14"
        width="16"
        height="19"
        rx="2.5"
        stroke="currentColor"
        {...STROKE}
      />
      {/* Shield contour draws around original */}
      <motion.path
        d="M19 6.5l12 4.2v12.2c0 6.7-5 12-12 15.6C12 34.9 7 29.6 7 22.9V10.7l12-4.2Z"
        stroke="var(--accent)"
        {...STROKE}
        strokeOpacity="0.82"
        initial={active ? { pathLength: 0 } : { pathLength: 0.4 }}
        animate={active ? { pathLength: 1 } : { pathLength: 0.4 }}
        transition={{ duration: 0.72, ease: EASE }}
      />
      {/* Lock body + gentle closing shackle */}
      <motion.g
        initial={active ? { y: -2.2 } : false}
        animate={active ? { y: 0 } : {}}
        transition={{ duration: 0.36, delay: 0.48, ease: EASE }}
      >
        <path
          d="M16.2 22.5v-1.8a2.8 2.8 0 0 1 5.6 0v1.8"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </motion.g>
      <rect
        x="14.8"
        y="22.5"
        width="8.4"
        height="6"
        rx="1.3"
        stroke="var(--accent)"
        strokeWidth="1.4"
      />
      {/* Copy moves gently outward while original stays stationary */}
      <motion.g
        initial={active ? { x: -8, opacity: 0 } : { opacity: 0 }}
        animate={
          active
            ? { x: 0, opacity: 0.72 }
            : { x: -8, opacity: 0 }
        }
        transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
      >
        <rect
          x="33"
          y="18"
          width="9.5"
          height="12"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeDasharray="2 2"
        />
      </motion.g>
    </svg>
  );
}

/**
 * Compact curved handoff SVG illustrating: Phone selection -> approval -> desktop selection.
 */
export function ProofHandoffSvg({
  playKey,
  active,
}: {
  playKey: number;
  active: boolean;
}) {
  return (
    <svg
      key={playKey}
      className="handoff-svg"
      viewBox="0 0 220 34"
      fill="none"
      aria-hidden="true"
    >
      {/* Curved connecting path */}
      <path
        d="M16 17 C 66 2, 134 32, 188 17"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <motion.path
        d="M16 17 C 66 2, 134 32, 188 17"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={active ? { pathLength: 0 } : { pathLength: 0 }}
        animate={active ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.85, ease: EASE }}
      />
      {/* Node 1: Phone selection */}
      <circle cx="14" cy="17" r="4" fill="#141517" stroke="var(--accent)" strokeWidth="1.4" />
      {/* Midpoint: approval node */}
      <circle cx="102" cy="17" r="3" fill="#141517" stroke="rgba(255,255,255,0.4)" strokeWidth="1.25" />
      {/* Travelling accent dot */}
      {active && (
        <motion.circle
          r="2.8"
          fill="#A8D9FA"
          initial={{ offsetDistance: "0%", opacity: 0 }}
          animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
          style={{
            offsetPath: 'path("M16 17 C 66 2, 134 32, 188 17")',
          }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      )}
      {/* Final desktop selection checkmark */}
      <motion.circle
        cx="202"
        cy="17"
        r="10"
        fill="#141517"
        stroke="var(--accent)"
        strokeWidth="1.35"
        initial={active ? { scale: 0.7, opacity: 0 } : { opacity: 0.35 }}
        animate={active ? { scale: 1, opacity: 1 } : { opacity: 0.35 }}
        transition={{ duration: 0.32, delay: 0.65, ease: EASE }}
      />
      <motion.path
        d="M197.5 17.2l3 3 6-6.2"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={active ? { pathLength: 0, opacity: 0 } : { pathLength: 0 }}
        animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.3, delay: 0.78, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Custom camera shutter SVG beside/inside the Final CTA button that briefly
 * closes and reopens its aperture blades on hover.
 */
export function ShutterSvg({ closed }: { closed: boolean }) {
  const blades = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      className="shutter-svg"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <g>
        {blades.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 12 12)`}>
            <motion.line
              x1="12"
              y1="2.8"
              x2="17.8"
              y2="9.4"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              animate={{
                opacity: closed ? 1 : 0.72,
                x1: closed ? 11.4 : 12,
                y2: closed ? 10.6 : 9.4,
              }}
              transition={{ duration: 0.22, ease: EASE }}
            />
          </g>
        ))}
      </g>
      <motion.circle
        cx="12"
        cy="12"
        r="3.4"
        stroke="currentColor"
        strokeWidth="1.25"
        animate={{ r: closed ? 2.1 : 3.4 }}
        transition={{ duration: 0.22, ease: EASE }}
      />
    </svg>
  );
}

/**
 * Crisp inline SVG `+` morphing smoothly into a horizontal `−` via strokes.
 */
export function FaqPlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      className="faq-plus"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="4"
        y1="10"
        x2="16"
        y2="10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <motion.line
        x1="10"
        y1="4"
        x2="10"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ transformOrigin: "10px 10px" }}
        animate={{ scaleY: open ? 0 : 1, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.22, ease: EASE }}
      />
    </svg>
  );
}
