"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUp,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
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
  Plus,
  ScanSearch,
  Send,
  Star,
  X,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";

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
    icon: Images,
    shot: "library",
    title: "One shoot, all in view.",
    description:
      "Choose a shoot folder and turn its subfolders into events. Browse the whole day in a mosaic or jump straight to the ceremony.",
    alt: "Pixetil’s mosaic view with wedding photographs organized by event",
  },
  {
    name: "Compare",
    icon: GalleryHorizontalEnd,
    shot: "compare",
    title: "See the smallest difference.",
    description:
      "Compare up to four frames with linked zoom. Click a face to check focus, then use the filmstrip to move through the sequence.",
    alt: "Two sunset portraits open side by side with linked zoom and the filmstrip below",
  },
  {
    name: "Select",
    icon: Flag,
    shot: "selection",
    title: "Make the call.",
    description:
      "Flag your picks, rate a frame from one to five, or exclude it from delivery. You can undo a decision even after reopening the project.",
    alt: "A flagged frame with star ratings and selection controls",
  },
  {
    name: "Export",
    icon: Send,
    shot: "export",
    title: "Send the right files.",
    description:
      "Preview a crop, choose a watermark, and export for web, social, or print. Hand off originals and confirmed RAW companions to an editor.",
    alt: "An export preview with branding and output settings",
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
      <img src="/mark.svg" alt="" width="34" height="34" />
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
  const start = useRef<[number, number] | null>(null);
  const hero = useRef<HTMLElement>(null);
  const photo = photos[index];
  const update = (offset: number) =>
    setIndex((i) => (i + offset + photos.length) % photos.length);
  const score = (n: number) =>
    rate((s) => s.map((v, i) => (i === index ? n : v)));
  const flag = () => mark((p) => p.map((v, i) => (i === index ? !v : v)));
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
  }, [index]);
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
                <Play size={13} fill="currentColor" />
              </span>
              Take a tour
            </button>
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
                onClick={() => setIndex(i)}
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

function AppScreen({ step }: { step: number }) {
  const item = workflow[step];
  return (
    <div className="app-shot">
      <img
        key={item.shot}
        loading="lazy"
        src={"/images/" + item.shot + ".webp"}
        alt={item.alt}
      />
      <span className="lights" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

function Workflow({ tour }: { tour: (s: number) => void }) {
  const [step, choose] = useState(0);
  return (
    <section className="workflow section" id="workflow">
      <div className="wrap">
        <div className="eyebrow">The workflow</div>
        <h2>
          From a full card to <em>the final cut.</em>
        </h2>
        <div className="flow-grid">
          <div className="steps">
            {workflow.map(({ name, icon: Icon, description }, i) => (
              <div key={name} className={step === i ? "step chosen" : "step"}>
                <button
                  aria-expanded={step === i}
                  onClick={() => choose(i)}
                  aria-controls={"step-" + i}
                >
                  <Icon size={21} />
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
            <AppScreen step={step} />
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
  return (
    <section className="features section" id="features">
      <div className="wrap">
        <div className="feature-row">
          <div className="proof">
            <img
              loading="lazy"
              src="/images/1046.webp"
              alt="A bouquet lit by the setting sun"
              className="proof-bg"
            />
            <div className="phone">
              <img
                loading="lazy"
                src="/images/mobile.webp"
                alt="Client gallery with two wedding photos favourited"
              />
            </div>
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
          {features.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon size={26} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="faq section wrap">
      <div>
        <div className="eyebrow">FAQ</div>
        <h2>
          Good to <em>know.</em>
        </h2>
      </div>
      <div className="questions">
        {questions.map(([title, text]) => (
          <details key={title}>
            <summary>
              {title}
              <Plus size={20} />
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
      <img src="/mark.svg" width={44} height={44} alt="" />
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
        <section className="end">
          <img src="/images/1044.webp" loading="lazy" alt="" />
          <div className="wrap">
            <h2>
              Ready for your <em>next shoot?</em>
            </h2>
            <button className="primary" onClick={getApp}>
              <Download size={19} />
              Download Pixetil
            </button>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <span>Photo culling and delivery for Mac and Windows</span>
        <a href="#overview">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
      {mode === "downloads" && <Downloads close={close} />}
      {mode === "tour" && (
        <Tour close={close} step={step} choose={setStep} getApp={getApp} />
      )}
    </>
  );
}
