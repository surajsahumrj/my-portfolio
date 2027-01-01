import {
  useEffect,
  useMemo,
  useRef,
  useState,
  Suspense,
  lazy,
  type FormEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronRight,
  Code2,
  Menu,
  MoonStar,
  PanelTopClose,
  Play,
  Sparkles,
  SunMedium,
  Volume2,
  VolumeX,
  Mail,
} from "lucide-react";
import {
  achievements,
  contactLinks,
  heroStats,
  education,
  experience,
  projects,
  resumePoints,
  skillGroups,
  certifications,
  type Project,
} from "@/data/portfolio";
import {
  Badge,
  Button,
  Card,
  Input,
  SectionShell,
  Textarea,
} from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { CursorGlow } from "@/components/CursorGlow";

const HeroScene = lazy(() =>
  import("@/components/scene").then((module) => ({
    default: module.HeroScene,
  })),
);

gsap.registerPlugin(ScrollTrigger);

const themes = {
  aurora: {
    accent: "94 234 212",
    accent2: "96 165 250",
    accent3: "217 70 239",
    bg: "5 5 5",
  },
  cyan: {
    accent: "34 211 238",
    accent2: "59 130 246",
    accent3: "168 85 247",
    bg: "5 5 5",
  },
  violet: {
    accent: "167 139 250",
    accent2: "34 211 238",
    accent3: "232 121 249",
    bg: "5 5 5",
  },
};

type ThemeName = keyof typeof themes;
type ProjectFilter = "All" | Project["category"];

const navItems = [
  ["Home", "hero"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact", "contact"],
] as const;

type TypingLine = { text: string; className?: string };

function useTyping(lines: TypingLine[], speed = 36, pause = 1200) {
  const [content, setContent] = useState("");
  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let stopped = false;

    const tick = () => {
      if (stopped) return;
      const line = lines[lineIndex];
      const next = line.text.slice(0, charIndex + 1);
      setContent(
        `${lineIndex > 0 ? "\n" : ""}${lineIndex > 0
          ? lines
            .slice(0, lineIndex)
            .map((item) => item.text)
            .join("\n") + "\n"
          : ""
        }${next}`,
      );

      if (charIndex + 1 >= line.text.length) {
        window.setTimeout(() => {
          lineIndex = (lineIndex + 1) % lines.length;
          charIndex = 0;
          setContent(
            lines
              .slice(0, lineIndex)
              .map((item) => item.text)
              .join("\n"),
          );
          tick();
        }, pause);
        return;
      }


      charIndex += 1;
      window.setTimeout(tick, speed);
    };

    tick();
    return () => {
      stopped = true;
    };
  }, [lines, pause, speed]);

  return content;
}


function useAudio(enabled: boolean) {
  return () => {
    if (!enabled || typeof window === "undefined") return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 320;
    gain.gain.value = 0.03;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    gain.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 0.12);
    oscillator.stop(context.currentTime + 0.13);
  };
}

function App() {
  const [theme, setTheme] = useState<ThemeName>("aurora");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cinematicStart, setCinematicStart] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const navIndicatorRef = useRef<HTMLDivElement | null>(null);
  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [eggActive, setEggActive] = useState(false);
  const [contactState, setContactState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [activeSection, setActiveSection] = useState("hero");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const progressWidth = useTransform(progress, (value) => `${value * 100}%`);
  const prefersReducedMotion = useReducedMotion();
  const typing = useTyping([
    { text: "I create futuristic web applications." },
    { text: "I build AI-powered systems." },
    { text: "I craft immersive digital experiences." },
  ]);

  const playBlip = useAudio(soundEnabled);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  useEffect(() => {
    const root = document.documentElement;
    const palette = themes[theme];
    root.style.setProperty("--accent", palette.accent);
    root.style.setProperty("--accent-2", palette.accent2);
    root.style.setProperty("--accent-3", palette.accent3);
    root.style.setProperty("--ink", palette.bg);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActiveSection(
              entry.target.getAttribute("data-section") || "hero",
            );
        });
      },
      { threshold: 0.45 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Hide header on scroll down, show on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const delta = y - lastY;
          if (delta > 12 && y > 80) setHeaderHidden(true);
          else if (delta < -12) setHeaderHidden(false);
          lastY = y;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Move active nav indicator under current section link
  useEffect(() => {
    const link = navLinkRefs.current[activeSection];
    const container = document.querySelector<HTMLElement>(
      'nav[aria-label="Primary navigation"] > div',
    );
    if (!link || !container) return;

    const linkRect = link.getBoundingClientRect();
    const parentRect = container.getBoundingClientRect();
    const left = linkRect.left - parentRect.left;

    setIndicator({ left, width: linkRect.width });
  }, [activeSection]);

  useEffect(() => {
    const reveal = gsap.utils.toArray<HTMLElement>(".section-reveal");
    reveal.forEach((node) => {
      gsap.fromTo(
        node,
        {
          opacity: 0,
          y: 80,
          scale: 0.95,
          rotationX: 12,
          transformPerspective: 1000,
          filter: "blur(12px)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: node,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "g" && event.shiftKey)
        setEggActive((value) => !value);
      if (event.key.toLowerCase() === "m" && event.ctrlKey)
        setSoundEnabled((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setLoading(false),
      prefersReducedMotion ? 200 : 800,
    );
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);


  useEffect(() => {
    if (!loading) {
      // kick off cinematic sequence shortly after loading
      const id = window.setTimeout(() => setCinematicStart(true), 150);
      return () => window.clearTimeout(id);
    }
    return;
  }, [loading]);

  useEffect(() => {
    if (!cinematicStart) return;
    const tl = gsap.timeline();
    // headline pop & subtle reveal
    tl.fromTo(
      "#hero .font-display",
      {
        y: 60,
        opacity: 0,
        scale: 0.9,
        filter: "blur(12px)",
        rotationX: -10,
        transformPerspective: 1000,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        rotationX: 0,
        duration: 1.6,
        ease: "power4.out",
      },
    );
    tl.fromTo(
      "#hero .aurora-text",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
      "-=1.0",
    );
    tl.fromTo(
      "#hero img",
      {
        scale: 0.85,
        rotate: -6,
        opacity: 0,
        filter: "brightness(0) blur(10px)",
      },
      {
        scale: 1,
        rotate: 0,
        opacity: 1,
        filter: "brightness(1) blur(0px)",
        duration: 1.8,
        ease: "power3.out",
      },
      "-=1.2",
    );
    tl.fromTo(
      "#hero .grid > *",
      { y: 30, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        stagger: 0.12,
        ease: "power3.out",
      },
      "-=1.2",
    );
    return () => {
      tl.kill();
    };
  }, [cinematicStart]);

  const handleAction = () => playBlip();

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (contactState === "sending") return;

    setContactState("sending");
    playBlip();

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: "New Portfolio Contact — Suraj Sahu",
          botcheck: (event.target as HTMLFormElement).botcheck?.value || "",
        }),
      });

      const result = await response.json();
      if (result.success) {
        setContactState("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setContactState("error");
      }
    } catch (error) {
      setContactState("error");
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-transparent text-white"
    >
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020202] text-accent"
          >
            <div className="relative flex flex-col items-center gap-8">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative grid h-24 w-24 place-items-center rounded-full border border-accent/20 bg-accent/5 shadow-[0_0_40px_rgba(94,234,212,0.15)]"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-accent/10 border-t-accent/80 border-b-accent/80"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-fuchsia-500/10 border-r-fuchsia-500/60"
                />
                <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_#5eead4] animate-pulse" />
              </motion.div>

              <div className="flex flex-col items-center gap-2 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-display text-sm font-bold tracking-[0.4em] uppercase text-white shadow-black drop-shadow-md"
                >
                  INITIALIZING
                </motion.h2>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent"
                />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-1 text-[10px] tracking-[0.2em] text-accent/50"
                >
                  LOADING CINEMATIC EXPERIENCE
                </motion.p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        style={{ width: progressWidth }}
        className="fixed left-0 top-0 z-50 h-[2px] bg-gradient-to-r from-accent via-accent2 to-accent3 shadow-[0_0_25px_rgba(94,234,212,0.55)]"
      />

      <CursorGlow />

      <header className="fixed top-4 left-1/2 z-[9999] w-[92%] max-w-7xl -translate-x-1/2 px-0 xl:w-[88%]">
        <motion.div
          ref={(el) => {
            headerRef.current = el;
          }}
          animate={{
            y: headerHidden ? -18 : 0,
            opacity: headerHidden ? 0.96 : 1,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid min-h-[72px] grid-cols-[1fr_auto_1fr] items-center rounded-[28px] border border-white/10 bg-[#050816]/80 px-6 py-3 shadow-[0_0_40px_rgba(96,165,250,0.12)] backdrop-blur-2xl lg:px-8"
        >
          <a
            href="#hero"
            onClick={handleAction}
            className="justify-self-start overflow-visible"
          >
            <hgroup className="overflow-visible leading-none">
              <motion.h1
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="whitespace-nowrap font-display text-sm font-bold tracking-[0.3em] uppercase text-white drop-shadow-[0_0_12px_rgba(96,165,250,0.35)]"
              >
                SURAJ SAHU
              </motion.h1>

              <p className="mt-1 text-xs text-white/60">AI • Data • Web</p>
            </hgroup>
          </a>

          <nav
            className="hidden justify-self-center lg:flex"
            aria-label="Primary navigation"
          >
            <div className="relative flex items-center gap-5 xl:gap-6">
              {navItems.map(([label, href]) => (
                <motion.a
                  key={href}
                  ref={(node) => {
                    navLinkRefs.current[href] = node;
                  }}
                  href={`#${href}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(`#${href}`)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    handleAction();
                  }}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:text-cyan-300 ${activeSection === href ? "text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : ""}`}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {label}
                </motion.a>
              ))}
              <motion.div
                ref={navIndicatorRef}
                animate={{
                  x: indicator.left,
                  width: indicator.width,
                  opacity: indicator.width > 0 ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 320, damping: 34 }}
                className="pointer-events-none absolute -bottom-2 left-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_20px_rgba(96,165,250,0.5)]"
              />
            </div>
          </nav>

          <div className="relative z-20 justify-self-end flex items-center justify-end gap-3 lg:gap-4 min-w-fit mr-1 lg:mr-0">
            {/* Resume Button */}
            <a
              href="/Suraj_Sahu_Resume.pdf"
              download
              className="hidden sm:block"
            >
              <Button
                variant="neon"
                size="sm"
                onClick={handleAction}
                className="
        h-11
        px-5
        rounded-full
        font-semibold
        tracking-wide
        border border-cyan-400/20
        bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
        text-black
        shadow-[0_0_25px_rgba(96,165,250,0.28)]
        transition-all duration-300 ease-out
        hover:scale-[1.04]
        hover:-translate-y-[1px]
        hover:shadow-[0_0_35px_rgba(96,165,250,0.55)]
        active:scale-[0.98]
      "
              >
                Resume
              </Button>
            </a>

            {/* Theme Toggle */}
            {/* <button
              onClick={() =>
                setTheme(
                  theme === "aurora"
                    ? "cyan"
                    : theme === "cyan"
                      ? "violet"
                      : "aurora",
                )
              }
              className="
      group
      grid
      h-11
      w-11
      place-items-center
      rounded-full
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      transition-all duration-500
      hover:scale-105
      hover:bg-white/15
      hover:border-cyan-400/30
      hover:shadow-[0_0_25px_rgba(96,165,250,0.35)]
      active:scale-95
    "
              aria-label="Switch theme"
              type="button"
            >
              <div className="transition-transform duration-500 group-hover:rotate-180">
                {theme === "violet" ? (
                  <MoonStar className="h-5 w-5 text-cyan-300 drop-shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                ) : (
                  <SunMedium className="h-5 w-5 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]" />
                )}
              </div>
            </button> */}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenu((v) => !v)}
              className="
      group
      grid
      h-11
      w-11
      place-items-center
      rounded-full
      border border-white/10
      bg-white/5
      backdrop-blur-xl
      transition-all duration-300
      hover:scale-105
      hover:bg-white/15
      hover:border-cyan-400/30
      hover:shadow-[0_0_25px_rgba(96,165,250,0.3)]
      active:scale-95
      lg:hidden
    "
              aria-label="Toggle menu"
              type="button"
            >
              <div className="transition-transform duration-300 group-hover:rotate-90">
                <Menu className="h-5 w-5 text-white" />
              </div>
            </button>
          </div>
        </motion.div>

        {/* Mobile animated menu overlay */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex items-start justify-center"
            >
              <div className="glass m-6 w-[calc(100%-3rem)] max-w-sm rounded-3xl border border-white/8 bg-black/40 backdrop-blur-2xl p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold bg-gradient-to-r from-[#5eead4] via-[#60a5fa] to-[#d946ef] bg-clip-text text-transparent">
                    SURAJ SAHU
                  </h3>
                  <button
                    onClick={() => setMobileMenu(false)}
                    className="h-10 w-10 rounded-full border border-white/8 bg-white/3 grid place-items-center"
                  >
                    ✕
                  </button>
                </div>
                <nav className="grid gap-3">
                  {navItems.map(([label, href]) => (
                    <motion.a
                      key={href}
                      href={`#${href}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenu(false);
                        document
                          .querySelector(`#${href}`)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      whileTap={{ scale: 0.96 }}
                      className="rounded-2xl px-4 py-3 text-lg text-white/90 hover:bg-white/5"
                    >
                      {label}
                    </motion.a>
                  ))}
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative">
        <section
          id="hero"
          data-section="hero"
          className="relative min-h-screen overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-fuchsia-500/10 opacity-70" />
          <div className="absolute inset-0 noise opacity-30 mix-blend-soft-light" />
          <div className="hero-aura absolute inset-0" />
          <Suspense
            fallback={
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />
            }
          >
            <HeroScene intro={cinematicStart} />
          </Suspense>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/55 to-[#050505]" />

          <div className="relative mx-auto flex min-h-screen max-w-8xl items-center px-5 pb-20 pt-28 sm:px-8 lg:px-12">
            <div className="grid w-full gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="max-w-3xl"
              >
                <Badge className="mb-5 border-accent/20 bg-accent/10 px-4 py-2 text-[11px] tracking-[0.28em] text-accent">
                  Cinematic portfolio / 2026
                </Badge>
                <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[6.2rem]">
                  Suraj Sahu
                  <span className="mt-3 block aurora-text">
                    AI/ML Enthusiast. Data Science Student. Full-Stack
                    Developer.
                  </span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                  Building intelligent digital experiences through AI, data, and
                  modern web technologies. I create futuristic web applications
                  and immersive digital experiences with a focus on innovation,
                  performance, and creativity.
                </p>
                {/* <div className="mt-6 rounded-[28px] border border-white/10 bg-black/30 p-5 backdrop-blur-xl">
                  <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent/80">Live signal</p>
                  <pre className="mt-3 whitespace-pre-wrap font-mono text-sm leading-7 text-white/85 sm:text-base">
                    {typing}
                    <span className="animate-pulse text-accent">▋</span>
                  </pre>
                </div> */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Button variant="neon" size="lg" onClick={handleAction}>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2"
                    >
                      View projects <ChevronRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="default" size="lg" onClick={handleAction}>
                    <a
                      href="#resume"
                      className="inline-flex items-center gap-2"
                    >
                      Download resume <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="ghost" size="lg" onClick={handleAction}>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2"
                    >
                      Contact me <Sparkles className="h-4 w-4" />
                    </a>
                  </Button>
                </div>

                {/* <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  {heroStats.map((stat) => (
                    <Card key={stat.label} className="glass">
                      <p className="text-3xl font-black text-white">{stat.value}</p>
                      <p className="mt-2 text-sm text-white/55">{stat.label}</p>
                    </Card>
                  ))}
                </div> */}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative mx-auto w-full max-w-xl"
              >
                <div className="absolute -left-8 top-10 h-36 w-36 rounded-full bg-accent/20 blur-3xl animate-pulse" />
                <div className="absolute -right-10 top-1/3 h-44 w-44 rounded-full bg-fuchsia-500/20 blur-3xl animate-pulse" />
                <Card className="relative overflow-hidden border-white/15 bg-white/[0.06] p-0">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-[28px]">
                    <img
                      src="/portrait.svg"
                      alt="Stylized portrait placeholder"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-x-4 bottom-4 glass rounded-[24px] p-4">
                    <div className="flex items-center justify-between gap-4">
                      {/* <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-accent/80">System status</p>
                        <p className="mt-1 text-sm text-white/70">Design mode online • 97 FPS target</p>
                      </div>
                      <div className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/10 shadow-xl">
                        <Play className="h-4 w-4 text-accent" />
                      </div> */}
                    </div>
                  </div>
                </Card>
                <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/45">
                  <span>Scroll to enter the experience</span>
                  <span>∞</span>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.a
            href="#about"
            className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/65 transition hover:text-white"
          >
            {/* <div className="flex flex-col items-center gap-2">
              <span className="text-xs uppercase tracking-[0.35em]">Explore</span>
              <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                <ChevronRight className="h-5 w-5 rotate-90" />
              </motion.span>
            </div> */}
          </motion.a>

          {/* Cinematic letterbox bars + vignette */}
          <motion.div
            initial={{ y: -120 }}
            animate={cinematicStart ? { y: 0 } : { y: -120 }}
            transition={{ duration: 1.1, ease: [0.33, 1, 0.68, 1] }}
            className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-20 bg-black/85"
          />
          <motion.div
            initial={{ y: 120 }}
            animate={cinematicStart ? { y: 0 } : { y: 120 }}
            transition={{ duration: 1.1, ease: [0.33, 1, 0.68, 1] }}
            className="pointer-events-none fixed left-0 right-0 bottom-0 z-50 h-28 bg-black/88"
          />
          <div className="hero-vignette pointer-events-none fixed inset-0 z-40 mix-blend-multiply"></div>


        </section>

        <SectionShell
          eyebrow="About"
          title="A storyteller's engineering mindset with a sharp visual edge."
          subtitle="I build product experiences that feel premium from the first interaction, with a strong foundation in frontend craft, data intuition, and experimental AI tooling."
          className="section-reveal"
        >
          <div
            id="about"
            data-section="about"
            className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <Card className="glass relative overflow-hidden">
              <img
                src="/profile.png"
                alt="Profile placeholder"
                className="aspect-square w-full rounded-[24px] object-cover"
              />
              <div className="absolute inset-x-5 bottom-5 glass rounded-[24px] p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-accent/80">
                  Profile
                </p>
                <p className="mt-2 text-lg font-semibold">Suraj Sahu</p>
                <p className="mt-1 text-sm text-white/60">
                  Data Science student at IIT Madras and Software Development
                  student at Delhi University.
                </p>
              </div>
            </Card>
            <div className="grid gap-6">
              <Card className="glass grid gap-4 lg:grid-cols-3">
                {[
                  "AI Model Optimization",
                  "Fine-Tuned Intelligence",
                  "Custom Model",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4 text-sm text-white/70"
                  >
                    {item}
                  </div>
                ))}
              </Card>
              <Card className="glass grid gap-4">
                {education.map((step) => (
                  <div
                    key={step.year}
                    className="grid gap-2 rounded-[24px] border border-white/8 bg-white/[0.03] p-5 sm:grid-cols-[120px_1fr]"
                  >
                    <p className="font-display text-xl font-bold text-accent">
                      {step.year}
                    </p>
                    <div>
                      <p className="text-lg font-semibold">{step.title}</p>
                      <p className="text-sm text-white/55">{step.org}</p>
                      <p className="mt-2 text-sm leading-7 text-white/68">
                        {step.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Experience"
          title="A vertical timeline that feels like a mission log."
          subtitle="Each role sharpened my ability to ship polished interfaces, translate complex ideas into clean stories, and collaborate across design and engineering."
          className="section-reveal"
        >
          <div
            id="experience"
            data-section="experience"
            className="relative grid gap-6"
          >
            <div className="absolute left-4 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-accent via-accent2 to-transparent sm:block" />
            {experience.map((step, index) => (
              <motion.div
                key={step.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65 }}
                className="relative sm:pl-14"
              >
                <Card className="glass group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.35em] text-accent/80">
                        {step.year}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold">{step.title}</h3>
                      <p className="text-sm text-white/55">{step.org}</p>
                    </div>
                    <Badge className="w-fit border-accent/20 bg-accent/10 text-accent">
                      Skills gained
                    </Badge>
                  </div>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68">
                    {step.summary} Stronger systems thinking, responsive motion
                    design, and deployment discipline.
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Projects"
          title="Premium product showcases with magnetic motion and filtering."
          subtitle="The projects below are displayed like launch assets, not flat cards. Hover, filter, and inspect them like a recruiter's favorite demo reel."
          className="section-reveal"
        >
          <div id="projects" data-section="projects" className="grid gap-6">
            <div className="flex flex-wrap gap-3">
              {(["All", "AI", "Data", "Creative", "Product"] as const).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setFilter(option);
                      handleAction();
                    }}
                    className={`rounded-full border px-4 py-2 text-sm transition ${filter === option ? "border-accent/30 bg-accent/15 text-accent" : "border-white/10 bg-white/5 text-white/60 hover:bg-white/8"}`}
                  >
                    {option}
                  </button>
                ),
              )}
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    handleAction={handleAction}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Skills"
          title="A live constellation of capabilities."
          subtitle="The skill grid is arranged like a futuristic system map, with each cluster representing a layer of my toolchain and creative workflow."
          className="section-reveal"
        >
          <div
            id="skills"
            data-section="skills"
            style={{ columns: 'var(--skill-cols)', columnGap: '1.25rem' }}
            className="[--skill-cols:1] sm:[--skill-cols:2] lg:[--skill-cols:3] xl:[--skill-cols:4]"
          >
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.title}
                className="break-inside-avoid mb-5 rounded-[22px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 group relative overflow-hidden will-change-transform"
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
                whileHover={{ y: -4, boxShadow: '0 0 32px rgba(94,234,212,0.15)' }}
              >
                {/* Hover shimmer */}
                <div className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-br from-white/[0.07] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Header row */}
                <div className="relative flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-white leading-tight">{group.title}</h3>
                  {/* <span className="text-[10px] uppercase tracking-[0.22em] text-white/35 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span> */}
                </div>

                {/* Accent line */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(40, 100 - index * 8)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.06 + 0.2 }}
                  className="h-[2px] rounded-full bg-gradient-to-r from-accent via-accent2 to-accent3 mb-4"
                />

                {/* Skill badges */}
                <div className="flex flex-wrap gap-[6px]">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-white/80 transition-colors duration-200 hover:border-accent/40 hover:text-accent hover:bg-accent/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </SectionShell>


        <SectionShell
          eyebrow="Achievements"
          title="Signals that prove momentum."
          subtitle="A compact view of wins and visible traction across coding, open source, and tech community."
          className="section-reveal"
        >
          <div
            id="achievements"
            data-section="achievements"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {achievements.map((item) => (
              <CounterCard
                key={item.label}
                label={item.label}
                value={item.value}
              />
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Certifications"
          title="Verified expertise."
          subtitle="Premium credentials validating AI, data analytics, and modern development skills."
          className="section-reveal"
        >
          <div
            id="certifications"
            data-section="certifications"
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {certifications.map((item) => (
              <CounterCard
                key={item.label + item.value}
                label={item.label}
                value={item.value}
                compact
              />
            ))}
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Resume"
          title="A stylized resume preview with a direct download path."
          subtitle="This section doubles as a visual resume and a quick export link for recruiters who want the essentials without leaving the cinematic flow."
          className="section-reveal"
        >
          <div
            id="resume"
            data-section="resume"
            className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <Card className="glass overflow-hidden p-0">
              <div className="border-b border-white/10 px-6 py-5">
                <p className="text-xs uppercase tracking-[0.35em] text-accent/80">
                  Resume preview
                </p>
                <h3 className="mt-2 text-2xl font-bold">Suraj Sahu</h3>
                <p className="text-sm text-white/55">
                  AI/ML • Data Science • Full-Stack Developer
                </p>
              </div>
              <div className="grid gap-4 px-6 py-6 sm:grid-cols-3">
                {resumePoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-white/68"
                  >
                    {point}
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 px-6 py-5 text-sm text-white/60">
                Built for frontend systems, data narratives, and premium product
                execution.
              </div>
            </Card>
            <Card className="glass flex h-full flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold">Download-ready assets</h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Keep the resume, portfolio, and contact links in one
                  high-signal place.
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    "One-page resume export",
                    "Short bio and role summary",
                    "Contact links for fast follow-up",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-[18px] border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/72"
                    >
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="neon" size="lg" onClick={handleAction}>
                  <a
                    href="/Suraj_Sahu_Resume.pdf"
                    download
                    className="inline-flex items-center gap-2"
                  >
                    Download resume <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button variant="ghost" size="lg" onClick={handleAction}>
                  <a href="#contact" className="inline-flex items-center gap-2">
                    Request tailored version
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Contact"
          title="An interaction-ready contact zone with polished form feedback."
          subtitle="Built to capture recruiter interest fast, with a Netlify-friendly form and animated success state."
          className="section-reveal"
        >
          <div
            id="contact"
            data-section="contact"
            className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <Card className="glass">
              <form
                onSubmit={submitForm}
                className="grid gap-4"
              >
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <Input
                    name="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(event) =>
                      setForm((state) => ({
                        ...state,
                        name: event.target.value,
                      }))
                    }
                  />
                  <Input
                    name="email"
                    type="email"
                    required
                    placeholder="Email address"
                    value={form.email}
                    onChange={(event) =>
                      setForm((state) => ({
                        ...state,
                        email: event.target.value,
                      }))
                    }
                  />
                </div>
                <Textarea
                  name="message"
                  required
                  placeholder="Tell me about the role, project, or collaboration."
                  value={form.message}
                  onChange={(event) =>
                    setForm((state) => ({
                      ...state,
                      message: event.target.value,
                    }))
                  }
                />
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="neon"
                      size="lg"
                      type="submit"
                      disabled={contactState === "sending"}
                      onClick={handleAction}
                    >
                      <span className="inline-flex items-center gap-2">
                        {contactState === "sending" ? "Sending..." : "Send message"} <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Button>
                    <AnimatePresence>
                      {contactState === "sent" && (
                        <motion.p
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-sm text-accent"
                        >
                          Message sent successfully! Thanks for reaching out.
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <AnimatePresence>
                    {contactState === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-sm text-red-400"
                      >
                        Something went wrong while sending your message. Please try again or contact me directly.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </Card>

            <Card className="glass grid gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-accent/80">
                  Direct links
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Fastest path to reach me
                </h3>
              </div>
              <div className="grid gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-[20px] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm text-white/72 transition hover:border-accent/30 hover:bg-white/[0.06]"
                  >
                    <div>
                      <p className="font-semibold text-white">{link.label}</p>
                      <p className="text-white/55">{link.value}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-accent" />
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </SectionShell>
      </main>

      <footer className="relative mt-8 border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-8xl flex-col gap-6 px-5 py-10 sm:px-8 lg:px-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-accent/80">
              Suraj Sahu
            </p>
            <p className="mt-2 text-sm text-white/60">
              Premium futuristic developer portfolio.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#hero"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10"
            >
              Back to top
            </a>
            <a
              href="https://github.com/surajsahumrj"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/surajsahumrj"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 transition hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {eggActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              background:
                "radial-gradient(circle at center, rgba(94, 234, 212, 0.1), transparent 40%)",
            }}
            className="pointer-events-none fixed inset-0 z-30"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function CounterCard({ label, value, compact = false }: { label: string; value: string; compact?: boolean }) {
  const [counted, setCounted] = useState(false);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 0 28px rgba(94,234,212,0.12)' }}
      onViewportEnter={() => setCounted(true)}
      className="glass rounded-[28px] border border-white/10 p-5 h-full"
    >
      <p className="text-[10px] uppercase tracking-[0.35em] text-accent/70 font-semibold">
        {label}
      </p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={counted ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 10 }}
        className={compact
          ? 'mt-3 text-sm font-semibold text-white leading-snug'
          : 'mt-4 text-4xl font-black text-white'
        }
      >
        {value}
      </motion.p>
    </motion.div>
  );
}

export default App;
