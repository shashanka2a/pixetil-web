"use client";

import { useEffect, useId, useState } from "react";
import { ChevronUp } from "lucide-react";

/**
 * Single passive rAF-throttled scroll controller that updates CSS custom
 * properties directly on DOM nodes to avoid React re-renders while scrolling.
 */
export function useOpticalScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const root = document.documentElement;

    const update = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const docProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
      root.style.setProperty("--scroll-progress", docProgress.toFixed(4));

      if (prefersReduced) {
        root.style.setProperty("--hero-scroll", "0");
        root.style.setProperty("--proof-scroll", "0");
        root.style.setProperty("--end-scroll", "0");
        return;
      }

      const hero = document.getElementById("overview");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        const hp = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
        root.style.setProperty("--hero-scroll", hp.toFixed(4));
      }

      const proof = document.querySelector(".proof");
      if (proof) {
        const rect = proof.getBoundingClientRect();
        const vh = window.innerHeight;
        const pp = Math.min(
          1,
          Math.max(-1, (rect.top + rect.height / 2 - vh / 2) / vh),
        );
        root.style.setProperty("--proof-scroll", pp.toFixed(4));
      }

      const end = document.querySelector(".end");
      if (end) {
        const rect = end.getBoundingClientRect();
        const vh = window.innerHeight;
        const ep = Math.min(
          1,
          Math.max(0, (vh - rect.top) / Math.max(1, vh + rect.height * 0.45)),
        );
        root.style.setProperty("--end-scroll", ep.toFixed(4));
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

/**
 * Observes [data-reveal] elements once and marks them [data-in="true"].
 * Immediately marks everything visible when reduced motion is enabled.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (!nodes.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.setAttribute("data-in", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);
}

/**
 * Inline geometric Pixetil mark with subtle hover specular sheen.
 */
export function BrandMark({ size = 33 }: { size?: number }) {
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
          <stop stopColor="#ffffff" />
          <stop offset=".57" stopColor="#d6d6d6" />
          <stop offset="1" stopColor="#a3a3a3" />
        </linearGradient>
        <linearGradient
          id={"silver-" + uid}
          x1="29"
          y1="17"
          x2="8"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#eeeeee" />
          <stop offset="1" stopColor="#999999" />
        </linearGradient>
        <clipPath id={"mark-clip-" + uid}>
          <path d="M6.5 36.5 16.1 12A11 11 0 0 1 26.4 5h11a20 20 0 0 1 0 40H24.2l4.9-12h8.3a8 8 0 0 0 0-16H27.1l-4.2 10.5c-2.1 5.4-8.2 9-16.4 9Z" />
          <path d="M6 41c7.7 0 14.4-2.6 18.3-6.8l-6.9 17.1C15.3 56.7 11.5 59 6 59H0l6-18Z" />
        </clipPath>
      </defs>
      <path
        d="M6.5 36.5 16.1 12A11 11 0 0 1 26.4 5h11a20 20 0 0 1 0 40H24.2l4.9-12h8.3a8 8 0 0 0 0-16H27.1l-4.2 10.5c-2.1 5.4-8.2 9-16.4 9Z"
        fill={"url(#pearl-" + uid + ")"}
      />
      <path
        d="M6 41c7.7 0 14.4-2.6 18.3-6.8l-6.9 17.1C15.3 56.7 11.5 59 6 59H0l6-18Z"
        fill={"url(#silver-" + uid + ")"}
      />
      <g clipPath={"url(#mark-clip-" + uid + ")"}>
        <rect
          className="mark-glint"
          x="-26"
          y="-8"
          width="18"
          height="82"
          fill="rgba(255,255,255,0.45)"
          transform="rotate(22 32 32)"
        />
      </g>
    </svg>
  );
}

/**
 * Optical viewfinder frame with SVG hairline corner brackets, calibrated right
 * focus scale, gliding bottom vernier slider (linked to active photo index),
 * and focus-lock reticle flash on slide change / pick / rating.
 */
export function HeroViewfinderSvg({
  index,
  total,
  pulseKey,
  pulseKind,
}: {
  index: number;
  total: number;
  pulseKey: number;
  pulseKind: "focus" | "pick" | "rate";
}) {
  const pct = total > 1 ? (index / (total - 1)) * 100 : 0;
  const ticks = Array.from({ length: 13 }, (_, i) => i);

  return (
    <div className="viewfinder" aria-hidden="true">
      {/* Four crisp 8px hairline corner brackets — remount on slide change to lock in */}
      <span key={"c-" + index} className="vf-bracket-group">
        <svg className="vf-c vf-tl" width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M0.5 9.5V0.5H9.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="vf-c vf-tr" width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M0.5 0.5H9.5V9.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="vf-c vf-bl" width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M0.5 0.5V9.5H9.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="vf-c vf-br" width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M9.5 0.5V9.5H0.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      </span>

      {/* Right-edge calibrated vertical focus-scale ruler */}
      <svg
        className="vf-scale"
        width="10"
        height="120"
        viewBox="0 0 10 120"
        fill="none"
      >
        {ticks.map((t) => {
          const y = 4 + t * 9.33;
          const major = t % 3 === 0;
          return (
            <line
              key={t}
              x1={major ? 1 : 5}
              x2={9.5}
              y1={y}
              y2={y}
              stroke={major ? "rgba(255,255,255,0.44)" : "rgba(255,255,255,0.2)"}
              strokeWidth="1"
            />
          );
        })}
        <circle
          cx="1.5"
          cy={4 + (index / Math.max(1, total - 1)) * 112}
          r="1.8"
          fill="#a3d9ff"
          className="vf-scale-dot"
        />
      </svg>

      {/* Bottom vernier slide indicator */}
      <div className="vf-vernier">
        <svg viewBox="0 0 160 10" width="160" height="10" fill="none">
          <line
            x1="0"
            x2="160"
            y1="5"
            y2="5"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          {Array.from({ length: total }, (_, i) => {
            const x = (i / Math.max(1, total - 1)) * 156 + 2;
            return (
              <line
                key={i}
                x1={x}
                x2={x}
                y1={i === index ? 1 : 3}
                y2={i === index ? 9 : 7}
                stroke={
                  i === index ? "#a3d9ff" : "rgba(255,255,255,0.28)"
                }
                strokeWidth="1"
              />
            );
          })}
          <polygon
            points="0,0 4,0 2,3"
            fill="#a3d9ff"
            style={{
              transform: `translateX(${(pct / 100) * 156}px)`,
              transition: "transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        </svg>
      </div>

      {/* Transient optical focus ring pulse */}
      {pulseKey > 0 && (
        <svg
          key={"ret-" + pulseKey}
          className={"vf-reticle vf-reticle-" + pulseKind}
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
        >
          <circle
            cx="44"
            cy="44"
            r="34"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="214"
            className="reticle-ring"
          />
          <line x1="44" y1="2" x2="44" y2="14" stroke="currentColor" strokeWidth="1" />
          <line x1="44" y1="74" x2="44" y2="86" stroke="currentColor" strokeWidth="1" />
          <line x1="2" y1="44" x2="14" y2="44" stroke="currentColor" strokeWidth="1" />
          <line x1="74" y1="44" x2="86" y2="44" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
}

/**
 * Circular SVG stroke arc around the hero Flag pick button.
 */
export function FlagArcSvg({ active }: { active: boolean }) {
  return (
    <svg
      className={active ? "flag-arc active" : "flag-arc"}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="22"
        cy="22"
        r="20.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="128.8"
      />
    </svg>
  );
}

/**
 * Minimal 6-blade geometric aperture ring icon for the Tour trigger.
 */
export function TourApertureRing() {
  return (
    <svg
      className="tour-aperture"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="16"
        cy="16"
        r="14.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

/**
 * Subtle SVG ruler tick marks along the Workflow vertical progress rail.
 */
export function WorkflowRailTicks() {
  return (
    <svg
      className="step-rail-ticks"
      viewBox="0 0 8 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 21 }, (_, i) => {
        const y = i * 5;
        const major = i % 5 === 0;
        return (
          <line
            key={i}
            x1="0"
            x2={major ? 7 : 3.5}
            y1={y}
            y2={y}
            stroke={major ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.09)"}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

/**
 * Brief optical scanline + corner lock SVG sweep replayed on workflow step change.
 */
export function StageScanSvg() {
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      className="stage-scan"
      viewBox="0 0 100 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect
        className="stage-scan-line"
        x="0"
        y="-2"
        width="100"
        height="2.5"
        fill={"url(#scan-grad-" + uid + ")"}
      />
      <defs>
        <linearGradient id={"scan-grad-" + uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a3d9ff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#a3d9ff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#a3d9ff" stopOpacity="0.48" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Calibrated degree dial + rotating brass/silver ring + hairline crosshair
 * rendered inside the Step 2 Compare optical loupe.
 */
export function LoupeDialSvg({ angleDeg }: { angleDeg: number }) {
  const ticks = Array.from({ length: 36 }, (_, i) => i);
  return (
    <svg
      className="loupe-svg"
      viewBox="0 0 172 172"
      fill="none"
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: "86px 86px",
          transform: `rotate(${angleDeg}deg)`,
          transition: "transform 0.08s linear",
        }}
      >
        {ticks.map((i) => {
          const major = i % 3 === 0;
          return (
            <line
              key={i}
              x1="86"
              y1={major ? 6 : 9}
              x2="86"
              y2={major ? 14 : 13}
              stroke={
                major ? "rgba(255,255,255,0.52)" : "rgba(255,255,255,0.2)"
              }
              strokeWidth={major ? "1" : "0.75"}
              transform={`rotate(${i * 10} 86 86)`}
            />
          );
        })}
      </g>
      <circle
        cx="86"
        cy="86"
        r="72"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.75"
      />
      {/* Hairline center crosshair */}
      <line x1="86" y1="74" x2="86" y2="82" stroke="#a3d9ff" strokeWidth="1" strokeOpacity="0.85" />
      <line x1="86" y1="90" x2="86" y2="98" stroke="#a3d9ff" strokeWidth="1" strokeOpacity="0.85" />
      <line x1="74" y1="86" x2="82" y2="86" stroke="#a3d9ff" strokeWidth="1" strokeOpacity="0.85" />
      <line x1="90" y1="86" x2="98" y2="86" stroke="#a3d9ff" strokeWidth="1" strokeOpacity="0.85" />
      <circle cx="86" cy="86" r="1.2" fill="#a3d9ff" />
    </svg>
  );
}

/**
 * 6-tick radial SVG burst when a client heart is toggled ON inside the phone mockup.
 */
export function HeartBurstSvg() {
  return (
    <svg
      className="heart-burst"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <line
          key={deg}
          x1="20"
          y1="2"
          x2="20"
          y2="7"
          stroke="#a3d9ff"
          strokeWidth="1.4"
          strokeLinecap="round"
          transform={`rotate(${deg} 20 20)`}
          pathLength="1"
        />
      ))}
    </svg>
  );
}

/**
 * Curved SVG optical conduit drawing from the tapped heart on the phone
 * mockup down to the frosted-glass desktop sync toast pill.
 */
export function ProofSyncSvg({
  fromX,
  fromY,
  added,
}: {
  fromX: number;
  fromY: number;
  added: boolean;
}) {
  const startX = fromX;
  const startY = fromY;
  const endX = 50;
  const endY = 91;
  const ctrlX = startX + (50 - startX) * 0.25;
  const ctrlY = (startY + endY) * 0.56;
  const d = `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;

  return (
    <svg
      className="proof-sync-svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={d}
        fill="none"
        stroke={added ? "rgba(163, 217, 255, 0.42)" : "rgba(255,255,255,0.22)"}
        strokeWidth="0.35"
        strokeDasharray="1.5 1.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={d}
        fill="none"
        stroke={added ? "#a3d9ff" : "#a9adb2"}
        strokeWidth="1.4"
        pathLength="1"
        strokeDasharray="1"
        className="sync-trace"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * Bento 1 — Interactive duplicate-stack SVG visual with laser scan sweep
 * and circular 98% arc similarity gauge. Click to re-scan.
 */
export function DuplicatesVisual() {
  const [scanSeq, setScanSeq] = useState(0);
  return (
    <button
      type="button"
      className="bento-visual dup-visual bento-interactive"
      aria-label="Replay duplicate similarity scan"
      onClick={() => setScanSeq((s) => s + 1)}
      onMouseEnter={() => setScanSeq((s) => s + 1)}
    >
      <div className="dup-stack">
        <span className="dup-frame dup-back">
          <img src="/images/1049-sm.webp" alt="" loading="lazy" />
        </span>
        <span className="dup-frame dup-front">
          <img src="/images/1049-sm.webp" alt="" loading="lazy" />
          <svg
            key={"dup-scan-" + scanSeq}
            className={scanSeq > 0 ? "dup-laser active" : "dup-laser"}
            viewBox="0 0 60 60"
            fill="none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="0"
              x2="60"
              y2="0"
              stroke="#a3d9ff"
              strokeWidth="1.5"
            />
          </svg>
        </span>
      </div>

      {/* Hairline optical caliper link */}
      <svg
        className="dup-caliper"
        width="18"
        height="24"
        viewBox="0 0 18 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M1 12H17M13 8L17 12L13 16"
          stroke="rgba(163,217,255,0.55)"
          strokeWidth="1"
          pathLength="1"
          className="caliper-stroke"
        />
      </svg>

      <span className="match-pill">
        <svg
          key={"gauge-" + scanSeq}
          className={scanSeq > 0 ? "match-gauge active" : "match-gauge"}
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="10"
            cy="10"
            r="7.5"
            stroke="rgba(163,217,255,0.18)"
            strokeWidth="2"
          />
          <circle
            cx="10"
            cy="10"
            r="7.5"
            stroke="#a3d9ff"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="98 100"
            transform="rotate(-90 10 10)"
            className="match-gauge-arc"
          />
        </svg>
        98% match
      </span>
    </button>
  );
}

/**
 * Bento 2 — Interactive 3-line client filename list with stroke-drawn SVG
 * checkmarks; click the third row (`IMG_1088.JPG ?`) to resolve or reopen.
 */
export function ClientListVisual() {
  const [resolved, setResolved] = useState(false);

  return (
    <div className="bento-visual">
      <div className="match-list">
        <div className="match-row">
          <span>IMG_1049.JPG</span>
          <svg
            className="row-check"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.2 8.4L6.4 11.6L12.8 4.8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />
          </svg>
        </div>
        <div className="match-row">
          <span>IMG_1044.JPG</span>
          <svg
            className="row-check delay-1"
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.2 8.4L6.4 11.6L12.8 4.8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
            />
          </svg>
        </div>
        <button
          type="button"
          className={
            resolved ? "match-row match-toggle resolved" : "match-row match-toggle"
          }
          onClick={() => setResolved((r) => !r)}
          aria-pressed={resolved}
          aria-label={
            resolved
              ? "IMG_1088.JPG matched, click to mark for review"
              : "Resolve duplicate request for IMG_1088.JPG"
          }
        >
          <span>IMG_1088.JPG</span>
          {resolved ? (
            <svg
              key="ok"
              className="row-check instant"
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.2 8.4L6.4 11.6L12.8 4.8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="1"
              />
            </svg>
          ) : (
            <span className="status-warn-wrap" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8"
                  cy="8"
                  r="6"
                  stroke="#e5c07b"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  className="warn-ring"
                />
              </svg>
              <span className="status-warn">?</span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

/**
 * Bento 3 — Interactive read-only path badge with SVG lock shackle animation
 * and integrity check trace line.
 */
export function OriginalsVisual() {
  const [pulse, setPulse] = useState(0);
  return (
    <button
      type="button"
      className="bento-visual bento-interactive"
      aria-label="Verify read-only originals integrity"
      onClick={() => setPulse((p) => p + 1)}
      onMouseEnter={() => setPulse((p) => p + 1)}
    >
      <div className="path-badge">
        <div className="path-line">
          <svg
            key={"lock-" + pulse}
            className={pulse > 0 ? "lock-svg verify" : "lock-svg"}
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="lock-shackle"
              d="M5 7V5a3 3 0 0 1 6 0v2"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <rect
              x="3.2"
              y="7"
              width="9.6"
              height="6.8"
              rx="1.6"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <circle cx="8" cy="10.4" r="1" fill="currentColor" />
          </svg>
          <span>Macintosh HD / Shoots / RAW — Untouched</span>
        </div>
        <div className="path-meta-row">
          <span className="path-meta">
            {pulse > 0 ? "VERIFIED · READ-ONLY SIDECAR" : "READ-ONLY · LOCAL SIDECAR"}
          </span>
          <svg
            key={"trace-" + pulse}
            className={pulse > 0 ? "integrity-trace active" : "integrity-trace"}
            width="52"
            height="6"
            viewBox="0 0 52 6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 3 H34 L38 1 L42 5 L46 3 H52"
              stroke="#a3d9ff"
              strokeWidth="1"
              pathLength="1"
            />
          </svg>
        </div>
      </div>
    </button>
  );
}

/**
 * Sticky circular SVG progress indicator inside the FAQ left header showing
 * how many disclosure items are currently open (`openCount / total`).
 */
export function FaqDialSvg({ open, total }: { open: number; total: number }) {
  const ratio = total > 0 ? open / total : 0;
  return (
    <div className="faq-dial" aria-hidden="true">
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
        <circle
          cx="18"
          cy="18"
          r="15"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
        <circle
          cx="18"
          cy="18"
          r="15"
          stroke="#a3d9ff"
          strokeWidth="1.4"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={String(100 - ratio * 100)}
          transform="rotate(-90 18 18)"
          className="faq-dial-arc"
        />
        <circle
          cx="18"
          cy="18"
          r="1.8"
          fill={open > 0 ? "#a3d9ff" : "rgba(255,255,255,0.34)"}
        />
      </svg>
      <span>
        {String(open).padStart(2, "0")} / {String(total).padStart(2, "0")} OPEN
      </span>
    </div>
  );
}

/**
 * Crisp inline SVG `+` icon whose vertical stroke collapses smoothly on open.
 */
export function FaqPlusSvg() {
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
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        className="faq-plus-v"
        x1="10"
        y1="4"
        x2="10"
        y2="16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Subtle optical horizon arc & hairline cross-ticks behind the closing CTA.
 */
export function EndHorizonSvg() {
  return (
    <svg
      className="end-horizon-svg"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="600"
        cy="210"
        r="240"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="0.9"
        pathLength="1"
        className="horizon-arc"
      />
      <circle
        cx="600"
        cy="210"
        r="340"
        stroke="rgba(255,255,255,0.045)"
        strokeWidth="0.8"
        strokeDasharray="4 8"
      />
      <line
        x1="120"
        y1="210"
        x2="340"
        y2="210"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.8"
        pathLength="1"
        className="horizon-line"
      />
      <line
        x1="860"
        y1="210"
        x2="1080"
        y2="210"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="0.8"
        pathLength="1"
        className="horizon-line"
      />
    </svg>
  );
}

/**
 * End-of-roll hairline SVG divider above the footer.
 */
export function FooterDividerSvg() {
  return (
    <div className="footer-divider" aria-hidden="true">
      <svg className="footer-line-svg" viewBox="0 0 400 2" preserveAspectRatio="none">
        <line
          x1="400"
          y1="1"
          x2="0"
          y2="1"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          pathLength="1"
          className="footer-line-l"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg className="footer-diamond" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect
          x="6"
          y="2"
          width="5.6"
          height="5.6"
          transform="rotate(45 6 2)"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1"
        />
      </svg>
      <svg className="footer-line-svg" viewBox="0 0 400 2" preserveAspectRatio="none">
        <line
          x1="0"
          y1="1"
          x2="400"
          y2="1"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          pathLength="1"
          className="footer-line-r"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

/**
 * Circular SVG scroll-depth ring wrapping the footer Back-to-top chevron.
 */
export function TopDialSvg() {
  return (
    <span className="top-dial" aria-hidden="true">
      <svg className="top-dial-ring" viewBox="0 0 32 32" width="28" height="28" fill="none">
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke="#a3d9ff"
          strokeWidth="1.25"
          strokeDasharray="87.9646"
          transform="rotate(-90 16 16)"
          className="top-dial-progress"
        />
      </svg>
      <ChevronUp size={13} className="top-dial-arrow" />
    </span>
  );
}
