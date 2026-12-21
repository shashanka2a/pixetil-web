"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Flag, Heart, MinusCircle, ZoomIn, ZoomOut } from "lucide-react";
import { EASE } from "./motion";

const organizeEvents = [
  {
    name: "All photos",
    count: 41,
    thumbs: ["1042-sm", "1044-sm", "1047-sm", "1048-sm", "1049-sm", "1053-sm"],
  },
  {
    name: "Details",
    count: 5,
    thumbs: ["1048-sm", "1045-sm", "1049-sm"],
  },
  {
    name: "Ceremony",
    count: 9,
    thumbs: ["1044-sm", "1053-sm", "1047-sm"],
  },
  {
    name: "Portraits",
    count: 11,
    thumbs: ["1042-sm", "1049-sm", "1047-sm", "1044-sm"],
  },
  {
    name: "Reception",
    count: 16,
    thumbs: ["1045-sm", "1048-sm", "1053-sm", "1042-sm"],
  },
];

export function OrganizeSim() {
  const [selected, setSelected] = useState(0);
  const ev = organizeEvents[selected];
  return (
    <div className="wf-sim">
      <div className="wf-sim-head">
        <span className="wf-sim-label">Interactive simulation · library events</span>
        <span className="wf-sim-meta">{ev.count} photos</span>
      </div>
      <div className="wf-pills" role="tablist" aria-label="Sample shoot events">
        {organizeEvents.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={selected === i}
            className={selected === i ? "wf-pill active" : "wf-pill"}
            onClick={() => setSelected(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="wf-org-grid" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {ev.thumbs.map((thumb, i) => (
            <motion.div
              key={ev.name + "-" + thumb}
              className="wf-org-thumb"
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.32, delay: i * 0.045, ease: EASE }}
            >
              <img src={"/images/" + thumb + ".webp"} alt="" loading="lazy" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function CompareSim() {
  const [split, setSplit] = useState(50);
  const [zoom, setZoom] = useState(false);

  return (
    <div className="wf-sim">
      <div className="wf-sim-head">
        <span className="wf-sim-label">Interactive simulation · split &amp; linked zoom</span>
        <button
          type="button"
          className="wf-inline-btn"
          aria-pressed={zoom}
          onClick={() => setZoom((z) => !z)}
        >
          {zoom ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
          {zoom ? "1× Fit" : "2× Zoom"}
        </button>
      </div>
      <div className="wf-compare-box">
        <div
          className={zoom ? "wf-compare-img zoomed" : "wf-compare-img"}
          aria-hidden="true"
        >
          <img
            src="/images/1047.webp"
            alt=""
            className="wf-cmp-base"
            loading="lazy"
          />
          <div
            className="wf-cmp-overlay"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <img src="/images/1042.webp" alt="" loading="lazy" />
          </div>
          <div className="wf-cmp-divider" style={{ left: split + "%" }}>
            <span className="wf-cmp-knob" />
          </div>
          <span className="wf-cmp-tag left">IMG_1042</span>
          <span className="wf-cmp-tag right">IMG_1047</span>
        </div>
        <input
          type="range"
          min="10"
          max="90"
          value={split}
          aria-label="Comparison divider position"
          className="wf-cmp-range"
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
    </div>
  );
}

type FrameState = "pick" | "reject" | "none";

const selectSamples = [
  { id: "1042", file: "IMG_1042.JPG", thumb: "1042-sm" },
  { id: "1047", file: "IMG_1047.JPG", thumb: "1047-sm" },
  { id: "1049", file: "IMG_1049.JPG", thumb: "1049-sm" },
];

export function SelectSim() {
  const [states, setStates] = useState<FrameState[]>(["pick", "none", "pick"]);
  const [favs, setFavs] = useState<boolean[]>([true, false, false]);

  const picks = states.filter((s) => s === "pick").length;
  const favCount = favs.filter(Boolean).length;
  const rejects = states.filter((s) => s === "reject").length;

  const setFrameState = (idx: number, next: FrameState) =>
    setStates((prev) =>
      prev.map((v, i) => (i === idx ? (v === next ? "none" : next) : v)),
    );

  const toggleFav = (idx: number) =>
    setFavs((prev) => prev.map((v, i) => (i === idx ? !v : v)));

  return (
    <div className="wf-sim">
      <div className="wf-sim-head">
        <span className="wf-sim-label">Interactive simulation · selection states</span>
        <span className="wf-sim-meta" aria-live="polite">
          {picks} picked · {favCount} fav{rejects > 0 ? ` · ${rejects} rejected` : ""}
        </span>
      </div>
      <div className="wf-select-grid">
        {selectSamples.map((s, i) => (
          <div
            key={s.id}
            className={"wf-select-card state-" + states[i]}
          >
            <div className="wf-select-thumb">
              <img src={"/images/" + s.thumb + ".webp"} alt={s.file} loading="lazy" />
              <span className="wf-select-name">{s.file}</span>
            </div>
            <div className="wf-select-actions">
              <button
                type="button"
                aria-label={`Pick ${s.file}`}
                aria-pressed={states[i] === "pick"}
                className={states[i] === "pick" ? "active-pick" : ""}
                onClick={() => setFrameState(i, "pick")}
              >
                <Flag size={13} fill={states[i] === "pick" ? "currentColor" : "none"} />
              </button>
              <button
                type="button"
                aria-label={`Favourite ${s.file}`}
                aria-pressed={favs[i]}
                className={favs[i] ? "active-fav" : ""}
                onClick={() => toggleFav(i)}
              >
                <Heart size={13} fill={favs[i] ? "currentColor" : "none"} />
              </button>
              <button
                type="button"
                aria-label={`Reject ${s.file}`}
                aria-pressed={states[i] === "reject"}
                className={states[i] === "reject" ? "active-reject" : ""}
                onClick={() => setFrameState(i, "reject")}
              >
                <MinusCircle size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const exportPresets = [
  { id: "web", label: "Web · 2048px", detail: "sRGB JPEG · Quality 82" },
  { id: "social", label: "Social · 4:5", detail: "1080×1350 · Watermark" },
  { id: "print", label: "Print · Full", detail: "Original resolution · Clean" },
];

export function ExportSim() {
  const [preset, setPreset] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "done">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const choosePreset = (i: number) => {
    setPreset(i);
    if (status === "done") setStatus("idle");
  };

  const runExport = () => {
    if (status === "running") return;
    setStatus("running");
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setStatus("done");
    }, 950);
  };

  return (
    <div className="wf-sim">
      <div className="wf-sim-head">
        <span className="wf-sim-label">Interactive simulation · preset export</span>
        <span className="wf-sim-meta">{exportPresets[preset].detail}</span>
      </div>
      <div className="wf-export-row">
        <div className="wf-pills" role="radiogroup" aria-label="Export presets">
          {exportPresets.map((p, i) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={preset === i}
              className={preset === i ? "wf-pill active" : "wf-pill"}
              onClick={() => choosePreset(i)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="wf-export-run"
          onClick={runExport}
          disabled={status === "running"}
        >
          <span className="wf-exp-ring" aria-hidden="true">
            {status === "done" ? (
              <motion.span
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="wf-exp-check"
              >
                <Check size={13} />
              </motion.span>
            ) : (
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                />
                {status === "running" && (
                  <motion.circle
                    cx="10"
                    cy="10"
                    r="8"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    transform="rotate(-90 10 10)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, ease: EASE }}
                  />
                )}
              </svg>
            )}
          </span>
          {status === "idle"
            ? "Simulate export"
            : status === "running"
              ? "Exporting…"
              : "5 files ready"}
        </button>
      </div>
    </div>
  );
}
