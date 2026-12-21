"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  Flag,
  FolderOpen,
  GalleryHorizontalEnd,
  HardDrive,
  Heart,
  Images,
  ListChecks,
  Menu,
  Monitor,
  PanelsTopLeft,
  Play,
  ScanSearch,
  Send,
  Star,
  X,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";
import {
  BrandMark,
  ClientListVisual,
  DuplicatesVisual,
  EndHorizonSvg,
  FaqDialSvg,
  FaqPlusSvg,
  FlagArcSvg,
  FooterDividerSvg,
  HeartBurstSvg,
  HeroViewfinderSvg,
  LoupeDialSvg,
  OriginalsVisual,
  ProofSyncSvg,
  StageScanSvg,
  TopDialSvg,
  TourApertureRing,
  WorkflowRailTicks,
  useOpticalScroll,
  useReveal,
} from "./optical";

const photos = [
  {
    id: 1049,
    alt: "Bride looking through layers of tulle",
    y: "54%",
    w: "73%",
  },
  {
    id: 1044,
    alt: "Newlyweds walking across a sunlit ridge",
    y: "95%",
    w: "82%",
  },
  {
    id: 1048,
    alt: "A bouquet in a shaft of afternoon light",
    y: "51%",
    w: "73%",
  },
  { id: 1047, alt: "A couple walking toward the sunset", y: "56%", w: "66%" },
  { id: 1053, alt: "A quiet moment among the redwoods", y: "100%", w: "80%" },
  {
    id: 1042,
    alt: "A sunlit portrait of a couple under a veil",
    y: "33%",
    w: "69%",
  },
  { id: 1045, alt: "Two hands meeting above the grass", y: "40%", w: "76%" },
];

const workflow = [
  {
    name: "Organize",
    mode: "LIBRARY",
    icon: Images,
    shot: "library",
    title: "One shoot, all in view.",
    description:
      "Choose a shoot folder and turn its subfolders into events. Browse the whole day in a mosaic or jump straight to the ceremony.",
    alt: "Pixetil’s mosaic view with wedding photographs organized by event",
  },
  {
    name: "Compare",
    mode: "COMPARE",
    icon: GalleryHorizontalEnd,
    shot: "compare",
    title: "See the smallest difference.",
    description:
      "Compare up to four frames with linked zoom. Click a face to check focus, then use the filmstrip to move through the sequence.",
    alt: "Two sunset portraits open side by side with linked zoom and the filmstrip below",
  },
  {
    name: "Select",
    mode: "SELECT",
    icon: Flag,
    shot: "selection",
    title: "Make the call.",
    description:
      "Flag your picks, rate a frame from one to five, or exclude it from delivery. You can undo a decision even after reopening the project.",
    alt: "A flagged frame with star ratings and selection controls",
  },
  {
    name: "Export",
    mode: "EXPORT",
    icon: Send,
    shot: "export",
    title: "Send the right files.",
    description:
      "Preview a crop, choose a watermark, and export for web, social, or print. Hand off originals and confirmed RAW companions to an editor.",
    alt: "An export preview with branding and output settings",
  },
];

const proofPhotos = [
  {
    id: "0001",
    file: "IMG_1042.JPG",
    label: "portrait under a veil",
    x: "41.54%",
    y: "40.76%",
    initial: true,
  },
  {
    id: "0002",
    file: "IMG_1043.JPG",
    label: "bride holding bouquet",
    x: "90.49%",
    y: "40.76%",
    initial: true,
  },
  {
    id: "0003",
    file: "IMG_1046.JPG",
    label: "couple walking on hill",
    x: "41.60%",
    y: "70.35%",
    initial: false,
  },
];

const questions = [
  [
    "Can I work without an internet connection?",
    "Yes. Import, review, filename matching, and export all work offline. You don’t need an account to use the desktop app. Only the optional online proofing service requires a connection.",
  ],
  [
    "Does Pixetil move or change my originals?",
    "Your photos stay in their existing folders. Pixetil stores ratings, picks, and exclusions separately on your computer. Each export goes into a new folder, so you can always return to the originals.",
  ],
  [
    "Can I use RAW files?",
    "Pixetil uses JPEGs for visual review. You can pair them with matching RAW files and include the confirmed originals in an editor handoff. RAW development stays in your editing software.",
  ],
  [
    "How do I bring in a client’s selections?",
    "Paste a list of filenames or import a TXT, CSV, or XLSX file. Pixetil shows which requests match, which are missing, and which need you to choose between files with the same name.",
  ],
  [
    "Is client proofing included?",
    "The optional gallery runs on a self-hosted proofing server. Once your studio connects a server, clients can choose favourites and add notes from their phones. You can also work entirely from filename lists.",
  ],
  [
    "Which computers can run Pixetil?",
    "The current desktop builds are for Apple silicon Macs and 64-bit Windows PCs. The Mac build is locally signed and has not been notarized by Apple. Windows builds are available as an installer or a portable app.",
  ],
];
const links = [
  ["Overview", "overview"],
  ["Workflow", "workflow"],
  ["Features", "features"],
  ["FAQ", "faq"],
];

function Brand() {
  return (
    <a className="brand" href="#overview" aria-label="Pixetil home">
      <BrandMark size={33} />
      Pixetil
    </a>
  );
}

function Header({ getApp }: { getApp: () => void }) {
  const [menu, show] = useState(false);
  const [active, setActive] = useState("overview");
  const [past, setPast] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function scroll() {
      setPast(window.scrollY > 40);
      setActive(
        links.reduce(
          (id, [, key]) =>
            (document.getElementById(key)?.getBoundingClientRect().top ??
              Infinity) <
            window.innerHeight * 0.38
              ? key
              : id,
          "overview",
        ),
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && menu) {
        show(false);
        toggle.current?.focus();
      }
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", escape);
    };
  }, [menu]);
  return (
    <header className={past || menu ? "header solid" : "header"}>
      <div
        className="wrap navrow"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) show(false);
        }}
      >
        <Brand />
        <nav
          aria-label="Main navigation"
          className={menu ? "expanded" : ""}
          id="main-nav"
        >
          {links.map(([name, id]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
            </a>
          ))}
        </nav>
        <button
          className="header-download"
          onClick={() => {
            show(false);
            getApp();
          }}
        >
          Download <ArrowDownToLine size={16} />
        </button>
        <button
          className="hamburger"
          ref={toggle}
          aria-expanded={menu}
          aria-controls="main-nav"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => show(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <svg
        className="scroll-vernier"
        viewBox="0 0 100 2"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="1"
          x2="100"
          y2="1"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </header>
  );
}

function Hero({ getApp, tour }: { getApp: () => void; tour: () => void }) {
  const [index, setIndex] = useState(0);
  const [stars, rate] = useState([5, 4, 0, 5, 3, 5, 0]);
  const [picks, mark] = useState([
    true,
    false,
    false,
    true,
    false,
    true,
    false,
  ]);
  const [interacted, setInteracted] = useState(false);
  const [hud, setHud] = useState<{
    seq: number;
    kind: "pick" | "unpick" | "rate" | "clear-rate";
    value?: number;
  } | null>(null);
  const [pulse, setPulse] = useState<{
    seq: number;
    kind: "focus" | "pick" | "rate";
  }>({ seq: 0, kind: "focus" });
  const hudSeq = useRef(0);
  const pulseSeq = useRef(0);
  const hudTimer = useRef<number | null>(null);
  const start = useRef<[number, number] | null>(null);
  const hero = useRef<HTMLElement>(null);
  const photo = photos[index];

  useEffect(() => {
    return () => {
      if (hudTimer.current !== null) window.clearTimeout(hudTimer.current);
    };
  }, []);

  const triggerPulse = (kind: "focus" | "pick" | "rate") => {
    pulseSeq.current += 1;
    setPulse({ seq: pulseSeq.current, kind });
  };

  const flashHud = (
    kind: "pick" | "unpick" | "rate" | "clear-rate",
    value?: number,
  ) => {
    hudSeq.current += 1;
    setHud({ seq: hudSeq.current, kind, value });
    if (hudTimer.current !== null) window.clearTimeout(hudTimer.current);
    hudTimer.current = window.setTimeout(() => {
      setHud(null);
    }, 480);
  };

  const update = (offset: number) => {
    setInteracted(true);
    setIndex((i) => (i + offset + photos.length) % photos.length);
    triggerPulse("focus");
  };
  const jump = (nextIndex: number) => {
    setInteracted(true);
    setIndex(nextIndex);
    triggerPulse("focus");
  };
  const score = (n: number) => {
    setInteracted(true);
    rate((s) => s.map((v, i) => (i === index ? n : v)));
    flashHud(n === 0 ? "clear-rate" : "rate", n);
    triggerPulse("rate");
  };
  const flag = () => {
    setInteracted(true);
    const nextPick = !picks[index];
    mark((p) => p.map((v, i) => (i === index ? nextPick : v)));
    flashHud(nextPick ? "pick" : "unpick");
    triggerPulse("pick");
  };
  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector("dialog[open]") ||
        (hero.current?.getBoundingClientRect().bottom ?? 0) < innerHeight / 2
      )
        return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        update(e.key === "ArrowRight" ? 1 : -1);
      }
      if (e.key.toLowerCase() === "p") flag();
      if (/^[0-5]$/.test(e.key)) score(Number(e.key));
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [index, picks]);
  return (
    <section
      className="hero"
      id="overview"
      ref={hero}
      aria-label="Pixetil photo preview"
      onTouchStart={(e) => {
        start.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current[0],
          dy = e.changedTouches[0].clientY - start.current[1];
        if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy))
          update(dx > 0 ? -1 : 1);
        start.current = null;
      }}
    >
      <div className="hero-art">
        {photos.map((p, i) => (
          <img
            key={p.id}
            alt={p.alt}
            aria-hidden={i !== index}
            className={i === index ? "live" : ""}
            style={{ objectPosition: "50% " + p.y, width: p.w }}
            fetchPriority={i === 0 ? "high" : "low"}
            src={"/images/" + p.id + ".webp"}
          />
        ))}
        <HeroViewfinderSvg
          index={index}
          total={photos.length}
          pulseKey={pulse.seq}
          pulseKind={pulse.kind}
        />
        <div className="hero-hud-layer" aria-hidden="true">
          {hud && (
            <div key={hud.seq} className="hero-hud" data-kind={hud.kind}>
              {hud.kind === "pick" && (
                <>
                  <Flag size={13} fill="currentColor" />
                  <span>FLAGGED · PICK</span>
                </>
              )}
              {hud.kind === "unpick" && (
                <>
                  <Flag size={13} />
                  <span>PICK CLEARED</span>
                </>
              )}
              {hud.kind === "rate" && (
                <>
                  <span className="hud-stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={12}
                        fill={
                          (hud.value ?? 0) >= n ? "currentColor" : "none"
                        }
                        className={(hud.value ?? 0) >= n ? "lit" : "dim"}
                      />
                    ))}
                  </span>
                  <span className="hud-val">{hud.value} / 5</span>
                </>
              )}
              {hud.kind === "clear-rate" && <span>RATING CLEARED</span>}
            </div>
          )}
        </div>
      </div>
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="eyebrow">Photo culling &amp; delivery</div>
          <h1>
            Find the frames
            <br />
            <em>worth keeping.</em>
          </h1>
          <p>
            Compare shots, match client picks, and deliver the final set in one
            offline workspace for photographers.
          </p>
          <div className="hero-actions">
            <button className="primary" onClick={getApp}>
              <Download size={19} />
              Download Pixetil
            </button>
            <button className="tour-link" onClick={tour}>
              <span>
                <TourApertureRing />
                <Play size={13} fill="currentColor" />
              </span>
              Take a tour
            </button>
          </div>
          <div
            className={interacted ? "hero-hint faded" : "hero-hint"}
            aria-hidden={interacted}
          >
            <span>
              <kbd>P</kbd> to pick
            </span>
            <i aria-hidden="true">·</i>
            <span>
              <kbd>1–5</kbd> to rate
            </span>
            <i aria-hidden="true">·</i>
            <span>
              <kbd>←</kbd> <kbd>→</kbd> to scrub
            </span>
          </div>
        </div>
        <div
          className="film"
          role="group"
          aria-label="Try selecting and rating sample photos"
        >
          <div className="file">
            <button
              aria-label="Flag as a pick"
              aria-pressed={picks[index]}
              title="Toggle pick (P)"
              className="flag"
              onClick={flag}
            >
              <FlagArcSvg active={picks[index]} />
              <Flag size={20} fill={picks[index] ? "currentColor" : "none"} />
            </button>
            <div>
              <div className="filename" aria-live="polite">
                IMG_{photo.id}.JPG
              </div>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    aria-label={"Rate " + n + " stars"}
                    aria-pressed={stars[index] === n}
                    onClick={() => score(n === stars[index] ? 0 : n)}
                    title={n + " stars"}
                  >
                    <Star
                      size={13}
                      fill={stars[index] >= n ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="strip">
            {photos.map((p, i) => (
              <button
                aria-label={"View photo " + (i + 1) + ", " + p.alt}
                aria-pressed={i === index}
                key={p.id}
                onClick={() => jump(i)}
              >
                <img src={"/images/" + p.id + "-sm.webp"} alt="" />
              </button>
            ))}
          </div>
          <div className="arrows">
            <span className="count">
              0{index + 1}
              <span>/</span>
              {String(photos.length).padStart(2, "0")}
            </span>
            <button
              className="round"
              onClick={() => update(-1)}
              aria-label="Previous photo"
            >
              <ChevronLeft />
            </button>
            <button
              className="round"
              onClick={() => update(1)}
              aria-label="Next photo"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AppScreen({ step, loupe = false }: { step: number; loupe?: boolean }) {
  const item = workflow[step];
  const [lens, setLens] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
  } | null>(null);
  const canLoupe = loupe && step === 1;

  useEffect(() => {
    setLens(null);
  }, [step]);

  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (!canLoupe || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setLens({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width,
      h: rect.height,
    });
  };

  return (
    <div className="app-shot">
      <div className="app-titlebar" aria-hidden="true">
        <span className="app-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="app-path">~/Shoots/Elopement_2026</span>
        <span className="app-mode">{item.mode}</span>
      </div>
      <div
        className={canLoupe ? "app-stage loupe-ready" : "app-stage"}
        onMouseMove={canLoupe ? move : undefined}
        onMouseLeave={canLoupe ? () => setLens(null) : undefined}
      >
        <img
          key={item.shot}
          loading="lazy"
          src={"/images/" + item.shot + ".webp"}
          alt={item.alt}
        />
        {loupe && <StageScanSvg key={"scan-" + item.shot} />}
        {canLoupe && !lens && (
          <span className="loupe-hint" aria-hidden="true">
            <ScanSearch size={12} />
            Hover for 2× loupe
          </span>
        )}
        {canLoupe && lens && (
          <span
            className="loupe"
            aria-hidden="true"
            style={{
              left: lens.x,
              top: lens.y,
              backgroundImage: 'url("/images/' + item.shot + '.webp")',
              backgroundSize: `${lens.w * 2}px ${lens.h * 2}px`,
              backgroundPosition: `${86 - lens.x * 2}px ${86 - lens.y * 2}px`,
            }}
          >
            <LoupeDialSvg angleDeg={(lens.x / Math.max(1, lens.w) - 0.5) * 44} />
            <span className="loupe-readout">2.0×</span>
          </span>
        )}
      </div>
    </div>
  );
}

function Workflow({ tour }: { tour: (s: number) => void }) {
  const [step, choose] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [rail, setRail] = useState({ top: 0, height: 0 });

  useEffect(() => {
    const sync = () => {
      const el = stepRefs.current[step];
      if (!el) return;
      setRail({ top: el.offsetTop, height: el.offsetHeight });
    };
    sync();
    const ro = new ResizeObserver(sync);
    stepRefs.current.forEach((el) => {
      if (el) ro.observe(el);
    });
    window.addEventListener("resize", sync);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [step]);

  return (
    <section className="workflow section" id="workflow" data-reveal="">
      <div className="wrap">
        <div className="eyebrow">The workflow</div>
        <h2>
          From a full card to <em>the final cut.</em>
        </h2>
        <div className="flow-grid">
          <div className="steps">
            <span className="step-rail" aria-hidden="true">
              <WorkflowRailTicks />
              <i
                className="step-rail-bar"
                style={{
                  transform: `translateY(${rail.top}px)`,
                  height: `${rail.height}px`,
                }}
              />
            </span>
            {workflow.map(({ name, icon: Icon, description }, i) => (
              <div
                key={name}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                className={step === i ? "step chosen" : "step"}
              >
                <button
                  aria-expanded={step === i}
                  onClick={() => choose(i)}
                  aria-controls={"step-" + i}
                >
                  <span className="step-index" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <Icon size={19} />
                  {name}
                  <ChevronRight size={17} />
                </button>
                <div id={"step-" + i} hidden={step !== i}>
                  <p>{description}</p>
                  <button className="detail" onClick={() => tour(i)}>
                    View full screen <Expand size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button
            className="app-trigger"
            onClick={() => tour(step)}
            aria-label={"Expand " + workflow[step].name + " screen"}
          >
            <AppScreen step={step} loupe />
          </button>
        </div>
      </div>
    </section>
  );
}

const features: [LucideIcon, string, string][] = [
  [
    ScanSearch,
    "Review duplicates",
    "See exact copies in stacks and similar shots side by side. Choose the keeper before excluding anything.",
  ],
  [
    ListChecks,
    "Match a client list",
    "Paste filenames or import a spreadsheet. See missing requests and resolve duplicate names before export.",
  ],
  [
    HardDrive,
    "Keep originals in place",
    "Your ratings and flags live in a local project. Excluding a frame leaves the original file on your drive.",
  ],
];
function Features() {
  const [favs, setFavs] = useState(() => proofPhotos.map((p) => p.initial));
  const [tapped, setTapped] = useState(false);
  const [toast, setToast] = useState<{
    seq: number;
    idx: number;
    file: string;
    added: boolean;
  } | null>(null);
  const [burst, setBurst] = useState<{ seq: number; idx: number } | null>(null);
  const toastSeq = useRef(0);
  const toastTimer = useRef<number | null>(null);
  const proofRef = useRef<HTMLDivElement>(null);
  const heartRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [conduit, setConduit] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const toggleFav = (idx: number) => {
    const added = !favs[idx];
    const file = proofPhotos[idx].file;
    setFavs((prev) => prev.map((v, i) => (i === idx ? added : v)));
    setTapped(true);
    toastSeq.current += 1;
    const seq = toastSeq.current;
    setToast({ seq, idx, file, added });
    if (added) setBurst({ seq, idx });

    const proofRect = proofRef.current?.getBoundingClientRect();
    const btnRect = heartRefs.current[idx]?.getBoundingClientRect();
    if (proofRect && btnRect) {
      setConduit({
        x: ((btnRect.left + btnRect.width / 2 - proofRect.left) / proofRect.width) * 100,
        y: ((btnRect.top + btnRect.height / 2 - proofRect.top) / proofRect.height) * 100,
      });
    } else {
      setConduit(null);
    }

    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
      setConduit(null);
    }, 3400);
  };

  return (
    <section className="features section" id="features" data-reveal="">
      <div className="wrap">
        <div className="feature-row">
          <div className="proof" ref={proofRef}>
            <img
              loading="lazy"
              src="/images/1046.webp"
              alt="A bouquet lit by the setting sun"
              className="proof-bg"
            />
            {toast && conduit && (
              <ProofSyncSvg
                key={"sync-" + toast.seq}
                fromX={conduit.x}
                fromY={conduit.y}
                added={toast.added}
              />
            )}
            <div className="phone">
              <div className="phone-screen">
                <img
                  loading="lazy"
                  src="/images/mobile.webp"
                  alt="Client gallery with wedding photos available to favourite"
                />
                {proofPhotos.map((item, idx) => (
                  <button
                    key={item.id}
                    ref={(el) => {
                      heartRefs.current[idx] = el;
                    }}
                    type="button"
                    className={
                      "proof-heart" +
                      (favs[idx] ? " active" : "") +
                      (!tapped && idx === 2 ? " pulse" : "")
                    }
                    style={{ left: item.x, top: item.y }}
                    aria-pressed={favs[idx]}
                    aria-label={
                      (favs[idx] ? "Unfavourite " : "Favourite ") +
                      item.file +
                      " (" +
                      item.label +
                      ")"
                    }
                    onClick={() => toggleFav(idx)}
                  >
                    <Heart
                      aria-hidden="true"
                      fill={favs[idx] ? "currentColor" : "none"}
                    />
                    {burst && burst.idx === idx && (
                      <HeartBurstSvg key={"burst-" + burst.seq} />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div
              className={tapped ? "proof-hint faded" : "proof-hint"}
              aria-hidden={tapped}
            >
              Tap a heart to preview live sync
            </div>
            {toast && (
              <div
                key={toast.seq}
                className="proofing-toast"
                role="status"
                aria-live="polite"
              >
                {toast.added ? (
                  <>
                    <Check size={14} className="toast-check" aria-hidden="true" />
                    <span>
                      Client favourited <strong>{toast.file}</strong> · Synced
                    </span>
                  </>
                ) : (
                  <>
                    <Heart size={13} className="toast-muted" aria-hidden="true" />
                    <span>
                      Removed <strong>{toast.file}</strong> · Synced
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
          <div className="feature-text">
            <div className="eyebrow">Client proofing</div>
            <h2>
              See what <br />
              <em>they love.</em>
            </h2>
            <p>
              Give clients a private gallery to pick favourites and leave notes
              from their phones. Bring the approved list back into Pixetil and
              see their choices beside your own.
            </p>
            <div className="service">
              <Heart size={17} />
              Optional, self-hosted gallery
            </div>
          </div>
        </div>
        <div className="tools">
          <article className="bento-card" data-reveal="">
            <DuplicatesVisual />
            <div className="bento-copy">
              <ScanSearch size={22} />
              <h3>{features[0][1]}</h3>
              <p>{features[0][2]}</p>
            </div>
          </article>

          <article className="bento-card" data-reveal="">
            <ClientListVisual />
            <div className="bento-copy">
              <ListChecks size={22} />
              <h3>{features[1][1]}</h3>
              <p>{features[1][2]}</p>
            </div>
          </article>

          <article className="bento-card" data-reveal="">
            <OriginalsVisual />
            <div className="bento-copy">
              <HardDrive size={22} />
              <h3>{features[2][1]}</h3>
              <p>{features[2][2]}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openMap, setOpenMap] = useState<boolean[]>(() =>
    questions.map(() => false),
  );
  const openCount = openMap.filter(Boolean).length;

  return (
    <section id="faq" className="faq section wrap" data-reveal="">
      <div className="faq-intro">
        <div className="eyebrow">FAQ</div>
        <h2>
          Good to <em>know.</em>
        </h2>
        <FaqDialSvg open={openCount} total={questions.length} />
      </div>
      <div className="questions">
        {questions.map(([title, text], i) => (
          <details
            key={title}
            onToggle={(e) => {
              const isOpen = e.currentTarget.open;
              setOpenMap((prev) =>
                prev[i] === isOpen
                  ? prev
                  : prev.map((v, idx) => (idx === i ? isOpen : v)),
              );
            }}
          >
            <summary>
              <span className="faq-q">{title}</span>
              <FaqPlusSvg />
            </summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Dialog({
  close,
  children,
  title,
  kind,
}: {
  close: () => void;
  children: ReactNode;
  title: string;
  kind: string;
}) {
  const element = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = element.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={element}
      className={kind}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === element.current) close();
      }}
    >
      <div className="dialog-body">
        <button aria-label="Close" className="close round" onClick={close}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}

function TourImage({ step }: { step: number }) {
  const [zoom, setZoom] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  return (
    <div className="tour-view">
      <div ref={viewport} className={"zoom-window" + (zoom ? " zoomed" : "")}>
        <AppScreen step={step} />
      </div>
      <button
        className="zoom round"
        aria-label={zoom ? "Fit screenshot" : "Zoom into screenshot"}
        onClick={() => {
          setZoom(!zoom);
          requestAnimationFrame(() => {
            const el = viewport.current;
            if (el)
              el.scrollTo(
                (el.scrollWidth - el.clientWidth) / 2,
                (el.scrollHeight - el.clientHeight) / 2,
              );
          });
        }}
      >
        {zoom ? <ZoomOut /> : <ZoomIn />}
      </button>
    </div>
  );
}

function Tour({
  step,
  choose,
  close,
  getApp,
}: {
  step: number;
  choose: (i: number) => void;
  close: () => void;
  getApp: () => void;
}) {
  const current = workflow[step];
  const next = () => choose((step + 1) % workflow.length);
  const back = () => choose((step + workflow.length - 1) % workflow.length);
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [step]);
  return (
    <Dialog close={close} kind="tour" title="Pixetil product tour">
      <div className="tour-header">
        <span>Product tour</span>
        <span>
          0{step + 1} / 0{workflow.length}
        </span>
      </div>
      <TourImage key={step} step={step} />
      <div className="tour-foot">
        <div aria-live="polite">
          <h3>{current.title}</h3>
          <p>{current.description}</p>
        </div>
        <div className="tour-controls">
          <button className="round" aria-label="Previous step" onClick={back}>
            <ArrowLeft size={19} />
          </button>
          {step === workflow.length - 1 ? (
            <button className="primary" onClick={getApp}>
              Download <Download size={16} />
            </button>
          ) : (
            <button className="round" aria-label="Next step" onClick={next}>
              <ArrowRight size={19} />
            </button>
          )}
        </div>
      </div>
    </Dialog>
  );
}

function Downloads({ close }: { close: () => void }) {
  return (
    <Dialog close={close} title="Download Pixetil" kind="downloads">
      <BrandMark size={44} />
      <h2>Download Pixetil</h2>
      <p>
        Desktop edition · <span className="mono">v1.1.0</span>
      </p>
      {[
        ["Mac", "Apple silicon · ZIP · 152 MB", "Pixetil-1.1.0-arm64.zip"],
        [
          "Windows",
          "64-bit installer · EXE · 147 MB",
          "Pixetil-Setup-1.1.0-x64.exe",
        ],
        [
          "Windows Portable",
          "64-bit · EXE · 127 MB",
          "Pixetil-Portable-1.1.0-x64.exe",
        ],
      ].map(([name, info, file], i) => (
        <a
          className="download-file"
          key={file}
          href={"/downloads/" + file}
          download
        >
          {i === 0 ? <Monitor /> : i === 1 ? <PanelsTopLeft /> : <FolderOpen />}
          <span>
            {name}
            <small className="mono">{info}</small>
          </span>
          <ArrowDownToLine size={19} />
        </a>
      ))}
      <small>
        The Mac build is locally signed and hasn’t been notarized by Apple. The
        Windows builds use the earlier interface.
      </small>
    </Dialog>
  );
}

export default function Page() {
  const [mode, setMode] = useState<"downloads" | "tour" | null>(null);
  const [step, setStep] = useState(0);
  useOpticalScroll();
  useReveal();
  const getApp = () => setMode("downloads");
  const close = () => setMode(null);
  const openTour = (i = 0) => {
    setStep(i);
    setMode("tour");
  };
  return (
    <>
      <a className="skip" href="#workflow">
        Skip to workflow
      </a>
      <Header getApp={getApp} />
      <main>
        <Hero getApp={getApp} tour={() => openTour()} />
        <Workflow tour={openTour} />
        <Features />
        <FAQ />
        <section className="end" data-reveal="">
          <img src="/images/1044.webp" loading="lazy" alt="" />
          <EndHorizonSvg />
          <div className="wrap end-inner">
            <h2>
              Ready for your <em>next shoot?</em>
            </h2>
            <button className="primary end-cta" onClick={getApp}>
              <Download size={19} />
              Download Pixetil
            </button>
            <p className="end-meta">
              v1.1.0 · Apple Silicon &amp; Windows 64-bit · 100% Offline
            </p>
          </div>
        </section>
      </main>
      <div className="wrap" data-reveal="">
        <FooterDividerSvg />
      </div>
      <footer className="wrap">
        <Brand />
        <span>Photo culling and delivery for Mac and Windows</span>
        <a href="#overview" className="back-to-top">
          Back to top <TopDialSvg />
        </a>
      </footer>
      {mode === "downloads" && <Downloads close={close} />}
      {mode === "tour" && (
        <Tour close={close} step={step} choose={setStep} getApp={getApp} />
      )}
    </>
  );
}
