"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  Flag,
  FolderOpen,
  Heart,
  Menu,
  Monitor,
  PanelsTopLeft,
  Pause,
  Play,
  Star,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  AnimatedIcon,
  EASE,
  PixetilMark,
  Reveal,
  SectionLabel,
  StaggerGroup,
  StaggerItem,
  TIMING,
  useMountedReducedMotion,
} from "./motion";
import {
  ClientListIcon,
  CompareIcon,
  DuplicatesIcon,
  ExportIcon,
  FaqPlusIcon,
  OrganizeIcon,
  OriginalsIcon,
  ProofHandoffSvg,
  SelectIcon,
  ShutterSvg,
} from "./icons";
import {
  CompareSim,
  ExportSim,
  OrganizeSim,
  SelectSim,
} from "./workflow-demos";

const AUTOPLAY_MS = 6000;

const photos = [
  {
    id: 1049,
    alt: "Bride looking through layers of tulle",
    meta: "Portrait · 1280×1920",
    y: "54%",
    w: "73%",
  },
  {
    id: 1044,
    alt: "Newlyweds walking across a sunlit ridge",
    meta: "Landscape · 1280×853",
    y: "95%",
    w: "82%",
  },
  {
    id: 1048,
    alt: "A bouquet in a shaft of afternoon light",
    meta: "Landscape · 1280×853",
    y: "51%",
    w: "73%",
  },
  {
    id: 1047,
    alt: "A couple walking toward the sunset",
    meta: "Portrait · 1280×1920",
    y: "56%",
    w: "66%",
  },
  {
    id: 1053,
    alt: "A quiet moment among the redwoods",
    meta: "Landscape · 1280×853",
    y: "100%",
    w: "80%",
  },
  {
    id: 1042,
    alt: "A sunlit portrait of a couple under a veil",
    meta: "Portrait · 1280×1920",
    y: "33%",
    w: "69%",
  },
  {
    id: 1045,
    alt: "Two hands meeting above the grass",
    meta: "Landscape · 1280×853",
    y: "40%",
    w: "76%",
  },
];

const workflow = [
  {
    name: "Organize",
    mode: "LIBRARY",
    shot: "library",
    title: "One shoot, all in view.",
    description:
      "Choose a shoot folder and turn its subfolders into events. Browse the whole day in a mosaic or jump straight to the ceremony.",
    alt: "Pixetil’s mosaic view with wedding photographs organized by event",
    Icon: OrganizeIcon,
    Sim: OrganizeSim,
  },
  {
    name: "Compare",
    mode: "COMPARE",
    shot: "compare",
    title: "See the smallest difference.",
    description:
      "Compare up to four frames with linked zoom. Click a face to check focus, then use the filmstrip to move through the sequence.",
    alt: "Two sunset portraits open side by side with linked zoom and the filmstrip below",
    Icon: CompareIcon,
    Sim: CompareSim,
  },
  {
    name: "Select",
    mode: "SELECT",
    shot: "selection",
    title: "Make the call.",
    description:
      "Flag your picks, rate a frame from one to five, or exclude it from delivery. You can undo a decision even after reopening the project.",
    alt: "A flagged frame with star ratings and selection controls",
    Icon: SelectIcon,
    Sim: SelectSim,
  },
  {
    name: "Export",
    mode: "EXPORT",
    shot: "export",
    title: "Send the right files.",
    description:
      "Preview a crop, choose a watermark, and export for web, social, or print. Hand off originals and confirmed RAW companions to an editor.",
    alt: "An export preview with branding and output settings",
    Icon: ExportIcon,
    Sim: ExportSim,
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
    file: "IMG_1044.JPG",
    label: "couple walking on hill",
    x: "41.60%",
    y: "70.35%",
    initial: false,
  },
];

const featureItems = [
  {
    title: "Review duplicates",
    text: "See exact copies in stacks and similar shots side by side. Choose the keeper before excluding anything.",
    Icon: DuplicatesIcon,
  },
  {
    title: "Match a client list",
    text: "Paste filenames or import a spreadsheet. See missing requests and resolve duplicate names before export.",
    Icon: ClientListIcon,
  },
  {
    title: "Keep originals in place",
    text: "Your ratings and flags live in a local project. Excluding a frame leaves the original file on your drive.",
    Icon: OriginalsIcon,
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

function useIsDesktop() {
  const [desktop, setDesktop] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 721px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

function Brand({ intro = false }: { intro?: boolean }) {
  return (
    <a className="brand" href="#overview" aria-label="Pixetil home">
      <PixetilMark size={32} intro={intro} />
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
    const onScroll = () => setPast(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionEls = links
      .map(([, id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -56% 0px", threshold: [0, 0.25, 0.5] },
    );
    sectionEls.forEach((el) => io.observe(el));

    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        show(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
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
        <Brand intro />
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map(([name, id]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {name}
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="nav-underline"
                  transition={{ duration: 0.32, ease: EASE }}
                />
              )}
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
          Download
          <span className="dl-ico" aria-hidden="true">
            <ArrowDownToLine size={15} />
          </span>
        </button>
        <button
          className="hamburger"
          ref={toggle}
          aria-expanded={menu}
          aria-controls="mobile-nav"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => show((m) => !m)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            onClick={(e) => {
              if ((e.target as Element).closest("a")) show(false);
            }}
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
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ getApp, tour }: { getApp: () => void; tour: () => void }) {
  const [index, setIndex] = useState(0);
  const [stars, rate] = useState([5, 4, 0, 5, 3, 5, 0]);
  const [hoverStar, setHoverStar] = useState(0);
  const [picks, mark] = useState([
    true,
    false,
    false,
    true,
    false,
    true,
    false,
  ]);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tickKey, setTickKey] = useState(0);

  const start = useRef<[number, number] | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const inView = useInView(heroRef, { amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 22 : 0]);

  const photo = photos[index];
  const autoplayActive = !userPaused && !hovered && !focused && inView;

  // Preload adjacent images to avoid flashing on transitions
  useEffect(() => {
    const next = (index + 1) % photos.length;
    const prev = (index - 1 + photos.length) % photos.length;
    [next, prev].forEach((i) => {
      const img = new window.Image();
      img.src = "/images/" + photos[i].id + ".webp";
    });
  }, [index]);

  // Autoplay every 6 seconds when active and not reduced-motion
  useEffect(() => {
    if (!autoplayActive) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % photos.length);
      setTickKey((k) => k + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, tickKey, autoplayActive]);

  const go = (nextIndex: number, pauseAuto = true) => {
    setIndex(nextIndex);
    setHoverStar(0);
    setTickKey((k) => k + 1);
    if (pauseAuto) setUserPaused(true);
  };

  const update = (offset: number) =>
    go((index + offset + photos.length) % photos.length, true);

  const score = (n: number) => {
    setUserPaused(true);
    rate((s) => s.map((v, i) => (i === index ? n : v)));
  };

  const flag = () => {
    setUserPaused(true);
    mark((p) => p.map((v, i) => (i === index ? !v : v)));
  };

  useEffect(() => {
    function keyboard(e: KeyboardEvent) {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        document.querySelector("dialog[open]") ||
        (heroRef.current?.getBoundingClientRect().bottom ?? 0) < innerHeight / 2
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
  }, [index]);

  const previewScore = hoverStar || stars[index];

  return (
    <section
      className="hero"
      id="overview"
      ref={heroRef}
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
      <motion.div
        className="hero-art"
        style={{ y: bgParallaxY }}
        initial={{ scale: 1.035 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.85, ease: EASE }}
      >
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
      </motion.div>

      <div className="wrap hero-inner">
        <div className="intro">
          <SectionLabel immediate delay={0.05}>
            Photo culling &amp; delivery
          </SectionLabel>
          <h1>
            <span className="line-clip">
              <motion.span
                className="line-in"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.58, delay: 0.1, ease: EASE }}
              >
                Find the frames
              </motion.span>
            </span>
            <span className="line-clip">
              <motion.em
                className="line-in"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.62, delay: 0.22, ease: EASE }}
              >
                worth keeping.
              </motion.em>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.34, ease: EASE }}
          >
            Compare shots, match client picks, and deliver the final set in one
            offline workspace for photographers.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: EASE }}
          >
            <button className="primary" onClick={getApp}>
              <Download size={18} />
              Download Pixetil
            </button>
            <button className="tour-link" onClick={tour}>
              <span>
                <Play size={12} fill="currentColor" />
              </span>
              Take a tour
            </button>
          </motion.div>
        </div>

        <motion.div
          className="film"
          role="group"
          aria-label="Try selecting and rating sample photos"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.54, delay: 0.52, ease: EASE }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
        >
          <div className="file">
            <button
              aria-label="Flag as a pick"
              aria-pressed={picks[index]}
              title="Toggle pick (P)"
              className="flag"
              onClick={flag}
            >
              <Flag size={18} fill={picks[index] ? "currentColor" : "none"} />
            </button>
            <div className="file-meta">
              <div className="filename-row">
                <span className="filename" aria-live="polite">
                  IMG_{photo.id}.JPG
                </span>
                <span className="photo-spec">{photo.meta}</span>
              </div>
              <div
                className="rating"
                onMouseLeave={() => setHoverStar(0)}
                aria-label={`Rated ${stars[index]} of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((n) => {
                  const filled = previewScore >= n;
                  return (
                    <motion.button
                      key={n}
                      type="button"
                      aria-label={"Rate " + n + " stars"}
                      aria-pressed={stars[index] === n}
                      onMouseEnter={() => setHoverStar(n)}
                      onFocus={() => setHoverStar(n)}
                      onBlur={() => setHoverStar(0)}
                      onClick={() => score(n === stars[index] ? 0 : n)}
                      title={n + " stars"}
                      whileTap={{ scale: 0.88 }}
                      animate={{ scale: filled && hoverStar === n ? 1.16 : 1 }}
                      transition={{ duration: 0.16, ease: EASE }}
                    >
                      <Star
                        size={13}
                        fill={filled ? "currentColor" : "none"}
                        className={filled ? "star-on" : "star-off"}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="strip">
            {photos.map((p, i) => {
              const active = i === index;
              return (
                <button
                  aria-label={"View photo " + (i + 1) + ", " + p.alt}
                  aria-pressed={active}
                  key={p.id}
                  onClick={() => go(i, true)}
                >
                  <img src={"/images/" + p.id + "-sm.webp"} alt="" />
                  {active && (
                    <svg
                      key={"prog-" + tickKey + "-" + index}
                      className={
                        autoplayActive
                          ? "strip-progress running"
                          : "strip-progress paused"
                      }
                      viewBox="0 0 100 68"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="1.5"
                        y="1.5"
                        width="97"
                        height="65"
                        rx="7"
                        stroke="rgba(168,217,250,0.28)"
                        strokeWidth="2.4"
                        fill="none"
                        vectorEffect="non-scaling-stroke"
                      />
                      <rect
                        className="strip-progress-bar"
                        x="1.5"
                        y="1.5"
                        width="97"
                        height="65"
                        rx="7"
                        stroke="var(--accent)"
                        strokeWidth="2.4"
                        fill="none"
                        pathLength="100"
                        vectorEffect="non-scaling-stroke"
                        style={{ animationDuration: AUTOPLAY_MS + "ms" }}
                      />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          <div className="arrows">
            <span className="count">
              0{index + 1}
              <span>/</span>
              {String(photos.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="round pause-btn"
              onClick={() => {
                setUserPaused((p) => !p);
                setTickKey((k) => k + 1);
              }}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            >
              {userPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
            </button>
            <button
              type="button"
              className="round"
              onClick={() => update(-1)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="round"
              onClick={() => update(1)}
              aria-label="Next photo"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AppScreen({ step, crossfade = false }: { step: number; crossfade?: boolean }) {
  const item = workflow[step];
  const prevShot = useRef(item.shot);
  const [underlay, setUnderlay] = useState(item.shot);

  useEffect(() => {
    if (prevShot.current !== item.shot) {
      setUnderlay(prevShot.current);
      prevShot.current = item.shot;
    }
  }, [item.shot]);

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
        className="app-stage"
        style={
          crossfade
            ? {
                backgroundImage: `url("/images/${underlay}.webp")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : undefined
        }
      >
        {crossfade ? (
          <motion.img
            key={item.shot}
            src={"/images/" + item.shot + ".webp"}
            alt={item.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.38, ease: EASE }}
          />
        ) : (
          <img
            key={item.shot}
            loading="lazy"
            src={"/images/" + item.shot + ".webp"}
            alt={item.alt}
          />
        )}
      </div>
    </div>
  );
}

function Workflow({ tour }: { tour: (s: number) => void }) {
  const [step, setStep] = useState(0);
  const [playKeys, setPlayKeys] = useState([1, 0, 0, 0]);
  const manualLockUntil = useRef(0);
  const stepEls = useRef<(HTMLDivElement | null)[]>([]);
  const isDesktop = useIsDesktop();
  const sectionRef = useRef<HTMLElement>(null);

  const selectStep = (i: number, manual = true) => {
    if (manual) manualLockUntil.current = Date.now() + 1400;
    setStep(i);
    setPlayKeys((prev) => prev.map((v, idx) => (idx === i ? v + 1 : v)));
  };

  // On desktop, change workflow step naturally with scrolling while respecting manual selections.
  useEffect(() => {
    if (!isDesktop) return;
    const observers: IntersectionObserver[] = [];
    stepEls.current.forEach((el, i) => {
      if (!el) return;
      const io = new IntersectionObserver(
        (entries) => {
          if (Date.now() < manualLockUntil.current) return;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setStep((cur) => {
                if (cur !== i) {
                  setPlayKeys((prev) =>
                    prev.map((v, idx) => (idx === i ? v + 1 : v)),
                  );
                }
                return i;
              });
            }
          }
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, [isDesktop]);

  const ActiveSim = workflow[step].Sim;

  return (
    <section className="workflow section" id="workflow" ref={sectionRef}>
      <div className="wrap">
        <Reveal>
          <SectionLabel>The workflow</SectionLabel>
          <h2>
            From a full card to <em>the final cut.</em>
          </h2>
        </Reveal>

        <div className="flow-grid">
          <div className="steps" role="list">
            {workflow.map(({ name, description, Icon }, i) => {
              const active = step === i;
              return (
                <div
                  key={name}
                  role="listitem"
                  ref={(el) => {
                    stepEls.current[i] = el;
                  }}
                  className={active ? "step chosen" : "step"}
                >
                  {active && (
                    <motion.span
                      layoutId="workflow-active-bar"
                      className="wf-active-bar"
                      transition={{ duration: 0.34, ease: EASE }}
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => selectStep(i, true)}
                    aria-controls={"step-desc-" + i}
                    onMouseEnter={() =>
                      setPlayKeys((prev) =>
                        prev.map((v, idx) => (idx === i ? v + 1 : v)),
                      )
                    }
                  >
                    <span className="step-index" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <Icon playKey={playKeys[i]} active={active} />
                    <span className="step-label">{name}</span>
                    <ChevronRight size={16} className="step-chev" aria-hidden="true" />
                  </button>
                  <div
                    id={"step-desc-" + i}
                    className={active ? "step-body open" : "step-body"}
                    hidden={!active}
                  >
                    <p>{description}</p>
                    <button
                      type="button"
                      className="detail"
                      onClick={() => tour(i)}
                    >
                      View full screen <Expand size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flow-preview">
            <div className="preview-sticky">
              <button
                type="button"
                className="app-trigger"
                onClick={() => tour(step)}
                aria-label={"Expand " + workflow[step].name + " screen"}
              >
                <AppScreen step={step} crossfade />
              </button>
              <AnimatePresence mode="wait">
                <motion.div
                  key={workflow[step].shot}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE }}
                >
                  <ActiveSim />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const [favs, setFavs] = useState(() => proofPhotos.map((p) => p.initial));
  const [savedNotice, setSavedNotice] = useState(false);
  const [handoffKey, setHandoffKey] = useState(0);
  const proofRef = useRef<HTMLDivElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);
  const handoffInView = useInView(handoffRef, { once: true, amount: 0.45 });
  const isDesktop = useIsDesktop();
  const reduced = useMountedReducedMotion();
  const timer = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: proofRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], isDesktop ? [-12, 12] : [0, 0]);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const favCount = favs.filter(Boolean).length;

  const toggleFav = (idx: number) => {
    setFavs((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    setSavedNotice(true);
    setHandoffKey((k) => k + 1);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const selectedFiles = proofPhotos
    .filter((_, i) => favs[i])
    .map((p) => p.file);

  return (
    <section className="features section" id="features">
      <div className="wrap">
        <div className="feature-row">
          <div className="proof" ref={proofRef}>
            <motion.img
              loading="lazy"
              src="/images/1046.webp"
              alt="A bouquet lit by the setting sun"
              className="proof-bg"
              style={{ y: bgY }}
            />
            <motion.div
              data-motion-reveal=""
              className="phone"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.62, ease: EASE }}
            >
              <div className="phone-screen">
                <img
                  loading="lazy"
                  src="/images/mobile.webp"
                  alt="Client gallery with two wedding photos favourited"
                />
                {proofPhotos.map((item, idx) => (
                  <span
                    key={item.id}
                    className="proof-heart-anchor"
                    style={{ left: item.x, top: item.y }}
                  >
                    <motion.button
                      type="button"
                      className={favs[idx] ? "proof-heart active" : "proof-heart"}
                      aria-pressed={favs[idx]}
                      aria-label={
                        (favs[idx] ? "Unfavourite " : "Favourite ") +
                        item.file +
                        " (" +
                        item.label +
                        ")"
                      }
                      onClick={() => toggleFav(idx)}
                      whileTap={{ scale: 0.86 }}
                      animate={{ scale: favs[idx] ? [1, 1.18, 1] : 1 }}
                      transition={{ type: "spring", stiffness: 460, damping: 20 }}
                    >
                      <Heart
                        aria-hidden="true"
                        fill={favs[idx] ? "currentColor" : "none"}
                      />
                    </motion.button>
                  </span>
                ))}
              </div>
            </motion.div>
            <div className="proof-status" aria-live="polite">
              <span>{favCount} selected</span>
              {savedNotice && (
                <motion.span
                  key={handoffKey}
                  className="proof-saved"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  · Saved
                </motion.span>
              )}
            </div>
          </div>

          <Reveal className="feature-text">
            <SectionLabel>Client proofing</SectionLabel>
            <h2>
              See what <br />
              <em>they love.</em>
            </h2>
            <p>
              Give clients a private gallery to pick favourites and leave notes
              from their phones. Bring the approved list back into Pixetil and
              see their choices beside your own.
            </p>
            <div className="proof-handoff" ref={handoffRef}>
              <div className="handoff-labels">
                <span>Phone</span>
                <span>Approved</span>
                <span>Desktop</span>
              </div>
              <ProofHandoffSvg
                playKey={handoffKey}
                active={Boolean(reduced) || handoffInView || handoffKey > 0}
              />
              <div className="handoff-summary" aria-live="polite">
                {selectedFiles.length > 0
                  ? `${selectedFiles.length} ready in desktop project (${selectedFiles[selectedFiles.length - 1]})`
                  : "Tap a heart on the phone to send a selection"}
              </div>
            </div>
            <div className="service">
              <Heart size={15} aria-hidden="true" />
              Optional, self-hosted gallery
            </div>
          </Reveal>
        </div>

        <StaggerGroup className="tools" stagger={0.1}>
          {featureItems.map(({ title, text, Icon }) => (
            <StaggerItem key={title} className="tool-item">
              <AnimatedIcon className="tool-icon-wrap" tabIndex={0}>
                {(playKey, active) => (
                  <article className="tool-article">
                    <div className="tool-svg-box">
                      <Icon playKey={playKey} active={active} />
                    </div>
                    <h3>
                      <span className="tool-heading-text">{title}</span>
                    </h3>
                    <p>{text}</p>
                  </article>
                )}
              </AnimatedIcon>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="faq section wrap">
      <Reveal className="faq-intro">
        <SectionLabel>FAQ</SectionLabel>
        <h2>
          Good to <em>know.</em>
        </h2>
      </Reveal>
      <div className="questions">
        {questions.map(([title, text], i) => {
          const isOpen = openIndex === i;
          return (
            <details
              key={title}
              open={isOpen}
              className={isOpen ? "faq-item open" : "faq-item"}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIndex(isOpen ? null : i);
                }}
                aria-expanded={isOpen}
              >
                <span className="faq-q">{title}</span>
                <FaqPlusIcon open={isOpen} />
              </summary>
              <div className="faq-panel">
                <p>{text}</p>
              </div>
              <motion.span
                className="faq-accent-line"
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.34, ease: EASE }}
              />
            </details>
          );
        })}
      </div>
    </section>
  );
}

function FinalCTA({ getApp }: { getApp: () => void }) {
  const [hoverCta, setHoverCta] = useState(false);
  const endRef = useRef<HTMLElement>(null);
  const isDesktop = useIsDesktop();
  const reduced = useMountedReducedMotion();
  const { scrollYProgress } = useScroll({
    target: endRef,
    offset: ["start end", "end end"],
  });
  const imgY = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop && !reduced ? [-14, 10] : [0, 0],
  );

  return (
    <section className="end" ref={endRef}>
      <div className="end-media" aria-hidden="true">
        <motion.img
          src="/images/1044.webp"
          loading="lazy"
          alt=""
          style={{ y: imgY, scale: isDesktop && !reduced ? 1.07 : 1 }}
        />
      </div>
      <div className="wrap end-inner">
        <h2>
          <span className="line-clip">
            <motion.span
              data-motion-reveal=""
              className="line-in"
              initial={{ y: 18, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.56, ease: EASE }}
            >
              Ready for your <em>next shoot?</em>
            </motion.span>
          </span>
        </h2>
        <motion.div
          data-motion-reveal=""
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
        >
          <button
            className="primary end-cta"
            onClick={getApp}
            onMouseEnter={() => setHoverCta(true)}
            onMouseLeave={() => setHoverCta(false)}
            onFocus={() => setHoverCta(true)}
            onBlur={() => setHoverCta(false)}
          >
            <ShutterSvg closed={hoverCta} />
            Download Pixetil
          </button>
        </motion.div>
        <p className="end-meta">Available for macOS and Windows.</p>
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
      <PixetilMark size={44} />
      <h2>Download Pixetil</h2>
      <p>Desktop edition · Version 1.1.0</p>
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
            <small>{info}</small>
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
  const getApp = () => setMode("downloads");
  const close = () => setMode(null);
  const openTour = (i = 0) => {
    setStep(i);
    setMode("tour");
  };
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#workflow">
        Skip to workflow
      </a>
      <Header getApp={getApp} />
      <main>
        <Hero getApp={getApp} tour={() => openTour()} />
        <Workflow tour={openTour} />
        <Features />
        <FAQ />
        <FinalCTA getApp={getApp} />
      </main>
      <footer className="wrap">
        <Brand />
        <span>Photo culling and delivery for Mac and Windows</span>
        <a href="#overview" className="back-to-top">
          Back to top <ArrowUp size={15} className="btt-arrow" />
        </a>
      </footer>
      {mode === "downloads" && <Downloads close={close} />}
      {mode === "tour" && (
        <Tour close={close} step={step} choose={setStep} getApp={getApp} />
      )}
    </MotionConfig>
  );
}
