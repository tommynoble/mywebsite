"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Barlow_Condensed } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { ScoutCamHero } from "@/components/scout-cam-hero";
import { ProjectFacts } from "@/components/project-facts";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"] });

const img = (name: string) => `/images/scout-cam/${name}.png?v=2`;
const shot = (name: string) => `/images/scout-cam/process/${name}.jpg`;

import {
  block,
  ShowcaseHeading,
  ShowcaseNav,
  showcaseLink,
} from "./app-showcase";
import { ScoutSketches } from "./scout-cam-sketches";
const facts = [
  { label: "My role", value: "Product designer" },
  { label: "Platform", value: "iOS & Android" },
  { label: "Tools", value: "Figma · React Native · Expo" },
  { label: "Status", value: "Work in progress" },
];
const users = [
  {
    title: "Coach",
    need: "Turn a full match into useful player reels without becoming a video editor.",
    tasks: ["Upload matches", "Confirm player tags", "Approve clips"],
  },
  {
    title: "Player or parent",
    need: "Build a visible profile while staying in control of what is shared.",
    tasks: ["View stats and reels", "Share highlights", "Approve visibility"],
  },
  {
    title: "Scout",
    need: "Find verified talent quickly and contact the right people safely.",
    tasks: ["Search and filter", "Shortlist and compare", "Contact academies"],
  },
];

const research = [
  {
    finding:
      "Comparable scouting apps rely on verified accounts and filterable player data.",
    change:
      "I gave academies and scouts their own verification flows instead of a simple sign-up.",
  },
  {
    finding:
      "Ghana's safeguarding requirements and guardian authorisation apply to under-18 data.",
    change:
      "I made consent a core flow. A profile stays hidden from scouts until a guardian approves it.",
  },
  {
    finding:
      "Match files can reach many gigabytes, while mobile data is costly and connections vary.",
    change: "I designed uploads to queue, pause, resume and wait for Wi-Fi.",
  },
  {
    finding:
      "AI cannot reliably tell which player is which from a phone video.",
    change:
      "I added a coach checkpoint to confirm shirt-number tags and approve clips before anything is public.",
  },
];

const journeys = [
  {
    role: "Coach",
    goal: "From match footage to approved reels",
    steps: [
      { src: "coach-home", label: "Home" },
      { src: "upload-match", label: "Upload" },
      { src: "upload-queue", label: "Queue" },
      { src: "review-clips", label: "Review clips" },
      { src: "match-detail", label: "Match" },
    ],
  },
  {
    role: "Scout",
    goal: "From a search to a safe first contact",
    steps: [
      { src: "scout-search", label: "Search" },
      { src: "filters", label: "Filters" },
      { src: "player-profile", label: "Profile" },
      { src: "compare", label: "Compare" },
      { src: "contact-academy", label: "Contact academy" },
      { src: "message-thread", label: "Messages" },
    ],
  },
  {
    role: "Player / parent",
    goal: "From a consent request to staying in control",
    steps: [
      { src: "consent", label: "Consent" },
      { src: "player-home", label: "Player home" },
      { src: "academy-page", label: "Academy" },
      { src: "report", label: "Report" },
    ],
  },
];

const directions = [
  {
    src: "style-gold",
    name: "Ghana Gold",
    verdict: "Not chosen",
    why: "Warm and local, but it tied the identity to one country. That would have been wrong once the scope became Africa-wide.",
  },
  {
    src: "style-card",
    name: "Collectible card",
    verdict: "Not chosen",
    why: "Fun and memorable, but it made a young player look like a game item. Scouts need a tool they can take seriously.",
  },
  {
    src: "style-lime",
    name: "Electric Lime",
    verdict: "Chosen",
    why: "It felt like broadcast sports graphics. One bright accent kept stats, actions and progress easy to find on a dark screen.",
  },
];

const palette = [
  { name: "Pitch", hex: "#0B0F0D" },
  { name: "Surface", hex: "#121815" },
  { name: "Line", hex: "#2A352F" },
  { name: "Lime", hex: "#C6F135" },
  { name: "Success", hex: "#3DDC84" },
  { name: "Processing", hex: "#7CC4FF" },
  { name: "Error", hex: "#FF6B6B" },
];

const components = [
  "Buttons",
  "Filter chips",
  "Status pills",
  "Stat tiles",
  "Player cards",
  "Match cards",
  "Video thumbnails",
  "Tab bars",
  "Inputs",
  "Toggles",
];

const decisions = [
  {
    eyebrow: "Safeguarding",
    title: "Scouts contact academies, never players",
    problem:
      "A direct message button would be the obvious pattern, and the wrong one for a product with under-18s.",
    choice:
      "I routed every message to the academy's head coach, with a guardian included for under-18s. Phone numbers, home addresses, schools and exact locations stay out of the scout experience.",
    tradeoff:
      "It adds a step for scouts. I accepted that because protecting a child matters more than a faster first message.",
    images: [
      {
        src: "contact-academy",
        alt: "Scout message addressed to an academy head coach",
      },
      {
        src: "consent",
        alt: "Parent approval screen showing what is shared and never shared",
      },
    ],
  },
  {
    eyebrow: "Human + AI",
    title: "The coach stays in control of AI output",
    problem:
      "Publishing AI clips automatically would feel magical until it credited the wrong child with a goal.",
    choice:
      "AI suggests highlights, then the coach reviews each clip before publishing. Accountability is visible in the interface.",
    tradeoff:
      "Coaches do a little more work after each match, so I kept the review to quick approve or hide decisions.",
    images: [
      {
        src: "review-clips",
        alt: "Coach reviewing and approving AI generated clips",
      },
      {
        src: "match-detail",
        alt: "Match detail with key moments and player reels",
      },
    ],
  },
  {
    eyebrow: "Real-world constraints",
    title: "Uploads respect the cost of data",
    problem:
      "A single progress bar assumes stable, cheap internet. A coach could lose real money uploading one match.",
    choice:
      "Large uploads pause on mobile data until the coach chooses otherwise. Queue states explain what is waiting, processing or complete.",
    tradeoff:
      "Reels may arrive later, but the coach decides when data gets spent.",
    images: [
      {
        src: "upload-match",
        alt: "Upload match form with footage source and progress",
      },
      { src: "upload-queue", alt: "Upload queue paused on mobile data" },
    ],
  },
  {
    eyebrow: "Scout workflow",
    title: "Search reads like how scouts think",
    problem:
      "A long filter form makes scouts translate what they want into database fields.",
    choice:
      "A natural search such as 'fast left-footed winger under 18' becomes editable filters. Results lead with the reel and the stat that explains the match.",
    tradeoff:
      "AI search can misread a query, so every interpreted filter stays visible and easy to change.",
    images: [
      {
        src: "scout-search",
        alt: "Scout search with natural language query and filters",
      },
      { src: "compare", alt: "Radar chart comparing two players" },
    ],
  },
];

const iterations = [
  {
    issue:
      "The imported screens were damaged: white inputs, missing button fills, an almost empty reel screen.",
    fix: "I stopped patching and rebuilt all 27 screens inside their original frames.",
  },
  {
    issue: "The fonts in Figma did not match the design.",
    fix: "I traced it to the font weights and restored the exact Barlow Condensed and Inter styles.",
  },
  {
    issue: "I could barely read the labels, and the file felt disorganised.",
    fix: "I grouped screens into labelled sections by role and journey.",
  },
  {
    issue: "Screens looked right, but they were not using the components.",
    fix: "I converted repeated cards, rows and tiles into real components, then applied auto layout to 672 frames.",
  },
  {
    issue: "The canvas was too dark to see screen edges.",
    fix: "I lightened the sections, added space around them and rechecked text contrast.",
  },
  {
    issue: "'Watch reel' opened the player profile in the prototype.",
    fix: "I fixed the link so the button and the card each go to the right place.",
  },
  {
    issue: "Comparing Figma to the app showed five screens with no route.",
    fix: "I built Upload queue, Filters, Academy page, Report and Checkout, then documented them.",
  },
  {
    issue: "The onboarding photo pushed the page into scrolling on a phone.",
    fix: "I made the hero flexible so the whole screen fits without scrolling.",
  },
];

const figmaStats = [
  { value: "13", label: "Component sets" },
  { value: "81", label: "Screen components" },
  { value: "366", label: "Component instances" },
  { value: "672", label: "Auto layout frames" },
];

const next = [
  "Test the core flows with coaches, parents and scouts.",
  "Connect authentication, uploads, AI processing and server-side privacy rules.",
  "Confirm payment providers and regional safeguarding contacts before launch.",
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" },
};

const body = "text-lg leading-relaxed text-slate-600";
const label = "text-xs font-bold uppercase tracking-[.15em] text-emerald-800";
const subheading = "text-2xl font-semibold tracking-tight";

function Phone({
  src,
  alt,
  sizes = "(max-width: 768px) 45vw, 260px",
}: {
  src: string;
  alt: string;
  sizes?: string;
}) {
  return (
    <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.25rem] border-[4px] border-[#222B26] bg-[#0B0F0D] shadow-[0_16px_32px_-14px_rgba(0,0,0,0.5)]">
      <Image
        src={img(src)}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );
}

function Step({
  title,
  children,
  visual,
}: {
  title: string;
  children: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <motion.div {...reveal} className="space-y-8">
      <div className="space-y-4 [&>p]:max-w-[730px]">
        <h3 className={subheading}>{title}</h3>
        {children}
      </div>
      {visual}
    </motion.div>
  );
}

function Why({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-2 border-teal-600 pl-4 text-[17px] leading-relaxed text-gray-700">
      <span className="font-semibold text-gray-900">Why: </span>
      {children}
    </p>
  );
}

function Snapshot({
  src,
  alt,
  caption,
  width,
  height,
  file,
  priority,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  file?: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-[#2C2C2C] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)]">
        {file ? (
          <div className="flex items-center gap-2 border-b border-black/30 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="ml-2 truncate text-xs text-gray-300">{file}</span>
          </div>
        ) : null}
        <Image
          src={shot(src)}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 1280px) 100vw, 1150px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">
        {caption}
      </figcaption>
    </figure>
  );
}

function MotionDemo() {
  const reduce = useReducedMotion();
  const bars = [62, 84, 48, 92];
  return (
    <div className="grid gap-4 rounded-3xl bg-[#0B0F0D] p-5 sm:grid-cols-3 md:p-8">
      <div className="rounded-2xl border border-[#2A352F] bg-[#121815] p-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">
          Cards
        </p>
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.4 }}
              className="h-9 rounded-lg border border-[#2A352F] bg-[#1A221E]"
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col rounded-2xl border border-[#2A352F] bg-[#121815] p-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">
          Charts
        </p>
        <div className="flex flex-1 items-end gap-2">
          {bars.map((h, i) => (
            <div key={h} className="flex h-[124px] flex-1 items-end">
              <motion.div
                initial={reduce ? false : { height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: "easeOut" }}
                style={reduce ? { height: `${h}%` } : undefined}
                className="w-full rounded-t-md bg-[#C6F135]"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-[#2A352F] bg-[#121815] p-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">
          Press
        </p>
        <motion.button
          type="button"
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="h-[52px] w-full rounded-[14px] bg-[#C6F135] text-sm font-semibold text-[#0B0F0D]"
        >
          Tap to feel it
        </motion.button>
        <p className="mt-4 text-xs leading-relaxed text-[#C9D2CC]">
          Short springs confirm the action.
        </p>
      </div>
    </div>
  );
}

const sections = [
  ["story", "Design decisions"],
  ["prototype", "Prototyping"],
  ["foundations", "Foundations"],
  ["components", "Components"],
  ["wireframes", "Lo-fi wireframes"],
  ["screens", "Hi-fi screens"],
  ["handoff", "Handoff"],
  ["progress", "In progress"],
];
const figma =
  "https://www.figma.com/design/ivatPlIivKVPPut8bv2IA0/Scout-Cam-App-Designs?node-id=";
const groups = [
  ...journeys,
  {
    role: "Sign up & verify",
    goal: "Getting an academy ready",
    steps: [
      { src: "onboarding", label: "Onboarding" },
      { src: "academy-verify", label: "Verify academy" },
    ],
  },
];
const screens = groups.flatMap((group) => group.steps);
const action =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#C6F135] px-5 py-3 text-sm font-semibold text-[#0B0F0D] hover:bg-[#b6df2e]";
function Section({
  index,
  title,
  intro,
  children,
}: {
  index: number;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section className={block} id={sections[index][0]}>
      <ShowcaseHeading
        sections={sections}
        label={label}
        index={index}
        title={title}
      >
        {intro}
      </ShowcaseHeading>
      <div className="space-y-10">{children}</div>
    </section>
  );
}

function ScreenRail({ open }: { open: (index: number) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState([0, 0]);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = rail.current!;
    function measure() {
      const cards = Array.from(el.children) as HTMLElement[];
      const visible = cards
        .map((card, i) => ({
          i,
          center: card.offsetLeft + card.offsetWidth / 2 - el.scrollLeft,
        }))
        .filter(({ center }) => center >= 0 && center <= el.clientWidth);
      if (visible.length)
        setRange([visible[0].i, visible[visible.length - 1].i]);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure);
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);
  function go(i: number) {
    const el = rail.current!;
    const target = el.children[
      Math.min(screens.length - 1, Math.max(0, i))
    ] as HTMLElement;
    el.scrollTo({
      left: target.offsetLeft,
      behavior: reduce ? "instant" : "smooth",
    });
  }
  const [start, end] = range;
  const count = end - start + 1;
  const arrow =
    "rounded-full border border-slate-300 p-3 enabled:hover:bg-lime-200 disabled:opacity-35";
  return (
    <div
      role="region"
      aria-label="Scout Cam designs"
      aria-roledescription="carousel"
    >
      <div className="mx-auto max-w-[960px] mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {groups.map((g) => {
            const i = screens.indexOf(g.steps[0]);
            const anchor = end === screens.length - 1 ? end : start;
            const active = anchor >= i && anchor < i + g.steps.length;
            return (
              <button
                key={g.role}
                onClick={() => go(i)}
                aria-current={active ? "true" : undefined}
                className={
                  "border-b-2 py-3 text-sm font-semibold " +
                  (active
                    ? "border-emerald-800 text-emerald-900"
                    : "border-transparent text-slate-600 hover:text-black")
                }
              >
                {g.role}
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="mr-3 text-sm tabular-nums text-slate-600"
          >
            {start + 1}–{end + 1} of {screens.length}
          </span>
          <button
            className={arrow}
            disabled={start === 0}
            aria-label="Previous screens"
            onClick={() => go(start - count)}
          >
            <ArrowRight className="rotate-180" size={18} />
          </button>
          <button
            className={arrow}
            disabled={end === screens.length - 1}
            aria-label="Next screens"
            onClick={() => go(end + 1)}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div
        ref={rail}
        className="relative mx-auto w-[90%] max-w-[960px] grid grid-flow-col auto-cols-[calc(50%_-_8px)] gap-4 overflow-x-auto snap-x snap-mandatory sm:auto-cols-[calc(33.333%_-_10.667px)] md:auto-cols-[calc(25%_-_12px)] lg:auto-cols-[calc(20%_-_12.8px)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {screens.map((s, i) => (
          <button
            key={s.src}
            className="group flex snap-start flex-col text-left focus-visible:outline-offset-[-3px]"
            onClick={() => open(i)}
          >
            <div className="w-full overflow-hidden rounded-2xl bg-[#eaf0e4] p-3 transition-colors group-hover:bg-[#d8e9b3]">
              <Phone src={s.src} alt="" />
            </div>
            <span className="mt-3 text-sm font-semibold">{s.label} ↗</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Explorer({ gallery = false }: { gallery?: boolean }) {
  const [role, setRole] = useState(0);
  const [step, setStep] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const group = groups[role];
  const list = gallery ? screens : group.steps;
  const current = list[step];
  function select(i: number) {
    setStep((i + list.length) % list.length);
    viewport.current?.scrollTo(0, 0);
  }
  function open(i: number) {
    select(i);
    dialog.current?.showModal();
  }
  return (
    <>
      {gallery ? (
        <ScreenRail open={open} />
      ) : (
        <div className="grid items-center gap-7 rounded-3xl bg-[#edf3e9] p-5 sm:p-8 md:grid-cols-2 lg:p-12">
          <div>
            <div className="flex flex-wrap gap-2">
              {journeys.map((j, i) => (
                <button
                  type="button"
                  key={j.role}
                  aria-pressed={role === i}
                  onClick={() => {
                    setRole(i);
                    setStep(0);
                  }}
                  className={
                    "rounded-full px-4 py-3 text-sm font-semibold " +
                    (role === i
                      ? "bg-[#0B0F0D] text-white"
                      : "bg-white hover:bg-lime-100")
                  }
                >
                  {j.role}
                </button>
              ))}
            </div>
            <h3 className="my-5 text-2xl font-semibold tracking-tight">
              {group.goal}
            </h3>
            <div className="grid gap-2">
              {group.steps.map((s, i) => (
                <button
                  type="button"
                  key={s.src}
                  onClick={() => select(i)}
                  aria-pressed={step === i}
                  className={
                    "flex gap-4 rounded-xl px-4 py-3 text-left font-medium " +
                    (step === i ? "bg-white shadow-sm" : "hover:bg-white/60")
                  }
                >
                  <span className="font-mono text-emerald-800">0{i + 1}</span>
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={action + " mt-6"}
              onClick={() => open(step)}
            >
              Open walkthrough <ArrowRight size={17} />
            </button>
          </div>
          <button
            type="button"
            className="mx-auto w-full max-w-[220px]"
            onClick={() => open(step)}
            aria-label={"Enlarge " + current.label}
          >
            <Phone src={current.src} alt={current.label} />
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        aria-label="Scout Cam screen viewer"
        className="m-auto w-[94vw] max-w-[540px] rounded-3xl bg-white backdrop:bg-black/75"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") select(step + 1);
          if (e.key === "ArrowLeft") select(step - 1);
        }}
      >
        <div className="flex items-center justify-between px-5 py-2">
          <strong aria-live="polite">{current.label}</strong>
          <button
            className="p-3"
            aria-label="Close viewer"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <div
          ref={viewport}
          tabIndex={0}
          className="h-[66dvh] overflow-y-auto overscroll-contain bg-[#0b0f0d]"
        >
          <img
            className="mx-auto w-full max-w-[390px]"
            src={img(current.src)}
            alt={current.label + " screen"}
          />
        </div>
        <div className="flex items-center justify-between p-3 text-sm">
          <button
            className="p-3 font-semibold"
            onClick={() => select(step - 1)}
          >
            ← Previous
          </button>
          <span>
            {step + 1} / {list.length}
          </span>
          <button
            className="p-3 font-semibold"
            onClick={() => select(step + 1)}
          >
            Next →
          </button>
        </div>
      </dialog>
    </>
  );
}

export function ScoutCamCaseStudy() {
  return (
    <article className="mx-auto max-w-[1248px] px-6 pb-24 pt-48 text-slate-900 md:px-12 md:pt-56">
      <header className="mb-10 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className={label}>Mobile app · Work in progress</p>
          <h1 className="mt-4 text-[clamp(2.75rem,15vw,6rem)] font-semibold leading-none tracking-tighter lg:text-[clamp(4.5rem,7.6vw,6rem)]">
            Scout Cam
          </h1>
          <p className="my-6 max-w-xl text-xl leading-relaxed text-slate-700">
            How does a young footballer get noticed without giving strangers a
            way to reach them? I’m designing Scout Cam so coaches in Ghana can
            share match highlights and scouts can reach out through the academy.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#prototype" className={action}>
              Explore the app <ArrowRight size={17} />
            </a>
            <a
              className={showcaseLink}
              href={figma + "2-4"}
              target="_blank"
              rel="noreferrer"
            >
              View in Figma ↗
            </a>
          </div>
        </div>
        <ScoutCamHero />
      </header>
      <ProjectFacts facts={facts} />
      <ShowcaseNav sections={sections} />
      <Section
        index={0}
        title="Who gets to share a player’s story?"
        intro="One highlight changes hands several times. I designed the review, consent and contact screens around the person making each decision."
      >
        <div className="grid gap-8 md:grid-cols-3">
          {users.map((u, i) => (
            <div key={u.title}>
              <div className="rounded-3xl bg-[#eaf0e4] px-6 pt-7 overflow-hidden">
                <div className="mx-auto max-w-[210px] aspect-[4/5] overflow-hidden">
                  <Phone
                    src={["review-clips", "consent", "scout-search"][i]}
                    alt={u.title + " interface"}
                  />
                </div>
              </div>
              <h3 className="mb-2 mt-6 text-xl font-semibold">{u.title}</h3>
              <p className="leading-relaxed text-slate-600">{u.need}</p>
            </div>
          ))}
        </div>
        <details>
          <summary className="cursor-pointer py-3 font-medium">
            Research and four design decisions
          </summary>
          <div className="space-y-12 pt-8">
            <Step title="What the research changed">
              <p className={body}>
                I reviewed comparable scouting products, Ghana&apos;s
                safeguarding requirements, local payment habits and mobile data
                constraints. I have not interviewed users yet, so I treated
                these findings as requirements to design for and assumptions to
                test later.
              </p>
              <div className="overflow-hidden rounded-2xl border border-gray-200">
                <div className="hidden grid-cols-2 bg-gray-50 text-[12px] font-bold uppercase tracking-widest text-gray-500 md:grid">
                  <p className="px-6 py-3">What I found</p>
                  <p className="px-6 py-3">What I did about it</p>
                </div>
                {research.map((r) => (
                  <div
                    key={r.finding}
                    className="grid border-t border-gray-200 first:border-t-0 md:grid-cols-2 md:first:border-t"
                  >
                    <p className="px-6 pb-2 pt-5 text-[16px] leading-relaxed text-gray-600 md:py-5">
                      {r.finding}
                    </p>
                    <p className="px-6 pb-5 text-[16px] font-medium leading-relaxed text-gray-900 md:py-5">
                      {r.change}
                    </p>
                  </div>
                ))}
              </div>
            </Step>
            {decisions.map((d, i) => (
              <motion.div
                {...reveal}
                key={d.title}
                className="grid items-center gap-10 md:grid-cols-2 md:gap-16"
              >
                <div className={i % 2 ? "md:order-2" : undefined}>
                  <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-teal-700">
                    {d.eyebrow}
                  </p>
                  <h3 className={`${subheading} md:text-3xl`}>{d.title}</h3>
                  <dl className="mt-6 space-y-5">
                    {[
                      { label: "The problem", value: d.problem },
                      { label: "What I chose", value: d.choice },
                      { label: "The trade-off", value: d.tradeoff },
                    ].map((row) => (
                      <div key={row.label}>
                        <dt className="mb-1 text-[12px] font-bold uppercase tracking-widest text-gray-500">
                          {row.label}
                        </dt>
                        <dd className="text-[17px] leading-relaxed text-slate-600">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="grid grid-cols-2 gap-4 rounded-3xl bg-[#0B0F0D] p-5 md:p-8">
                  {d.images.map((m) => (
                    <Phone key={m.src} src={m.src} alt={m.alt} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </details>
      </Section>
      <Section
        index={1}
        title="Follow a match from upload to discovery"
        intro="Pick a role and step through the current designs. Open the walkthrough to scroll each screen at full size. The prototype uses sample data."
      >
        <Explorer />
        <details>
          <summary className="cursor-pointer py-3 font-medium">
            How I connected the screens in Figma
          </summary>{" "}
          <Step
            title="Prototyping the real flows"
            visual={
              <Snapshot
                src="figma-prototype"
                alt="Figma prototype panel with named layers, connections and flows"
                caption="The Screens page in Prototype mode, with named layers, connections and flow starts."
                width={1671}
                height={916}
                file="Scout Cam — App Designs / Prototype"
              />
            }
          >
            <p className={body}>
              I connected the screens into nine flows, including sign-up, upload
              to review, scout search, reporting a concern and checkout.
            </p>
            <Why>
              static screens hide broken logic. Clicking through is how I found
              a button going to the wrong screen.
            </Why>
            <div className="grid grid-cols-2 gap-6 pt-4 md:grid-cols-4">
              {figmaStats.map((s) => (
                <div key={s.label}>
                  <p
                    className={`${barlow.className} text-4xl font-bold text-gray-900`}
                  >
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </Step>
        </details>
      </Section>
      <Section
        index={2}
        title="A scoreboard you can read on a phone"
        intro="I use Barlow Condensed for the numbers a scout scans between plays. Inter carries the longer instructions a parent needs to read before sharing a profile."
      >
        <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 lg:grid-cols-7">
          {palette.map((c) => (
            <div
              key={c.hex}
              className="overflow-hidden rounded-xl border border-gray-200"
            >
              <div className="h-16" style={{ backgroundColor: c.hex }} />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-900">{c.name}</p>
                <p className="mt-1 text-[11px] text-gray-600">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#0B0F0D] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">
              Display · Barlow Condensed
            </p>
            <p
              className={`${barlow.className} mt-3 text-7xl font-extrabold text-[#C6F135]`}
            >
              32.4
            </p>
            <p
              className={`${barlow.className} mt-1 text-3xl font-bold uppercase text-white`}
            >
              Top speed km/h
            </p>
          </div>
          <div className="rounded-2xl bg-[#0B0F0D] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">
              Interface · Inter
            </p>
            <p className="mt-3 text-2xl font-semibold text-white">
              Clear, calm and readable.
            </p>
            <p className="mt-3 text-[16px] leading-relaxed text-[#C9D2CC]">
              A 4px spacing grid and 16px cards keep each screen consistent.
              Text colours were chosen to meet contrast targets.
            </p>
          </div>
        </div>

        <details>
          <summary className="cursor-pointer py-3 font-medium">
            Compare the three visual directions
          </summary>{" "}
          <Step
            title="Three directions, one screen"
            visual={
              <div className="grid gap-6 rounded-3xl bg-[#0B0F0D] p-5 sm:grid-cols-3 md:p-8">
                {directions.map((d) => (
                  <figure key={d.name}>
                    <div
                      className={`overflow-hidden rounded-2xl border-2 ${d.verdict === "Chosen" ? "border-[#C6F135]" : "border-[#2A352F]"}`}
                    >
                      <Image
                        src={shot(d.src)}
                        alt={`${d.name} style direction on the player profile`}
                        width={388}
                        height={790}
                        sizes="(max-width: 640px) 90vw, 320px"
                        className="h-auto w-full"
                      />
                    </div>
                    <figcaption className="mt-4">
                      <p className="flex items-center gap-2 font-semibold text-white">
                        {d.verdict === "Chosen" ? (
                          <Check
                            size={16}
                            className="text-[#C6F135]"
                            aria-hidden
                          />
                        ) : (
                          <X size={16} className="text-[#94A39A]" aria-hidden />
                        )}
                        {d.name}
                        <span className="text-xs font-normal text-[#94A39A]">
                          {d.verdict}
                        </span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#C9D2CC]">
                        {d.why}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            }
          >
            <p className={body}>
              I wanted Scout Cam to feel like a professional scouting tool with
              the energy of sports media. It could not feel like a kids&apos;
              app or a football game.
            </p>
          </Step>
        </details>
      </Section>
      <Section
        index={3}
        title="The same controls across three roles"
        intro="I use lime for the primary action, whether a coach is reviewing footage or a scout is narrowing a search. Here’s how the cards, charts and buttons respond."
      >
        <MotionDemo />
        <Snapshot
          src="ds-components"
          alt="Figma component library with buttons, chips, inputs, cards and tab bars"
          caption="Component library, taken directly from the Figma file."
          width={1065}
          height={1440}
          file="Scout Cam — App Designs / Components"
        />

        <details>
          <summary className="cursor-pointer py-3 font-medium">
            Type, colour, spacing and design rules
          </summary>{" "}
          <Step
            title="The design system in Figma"
            visual={
              <div className="space-y-8">
                <div className="grid items-start gap-6 md:grid-cols-2">
                  <Snapshot
                    src="ds-colour"
                    alt="Figma colour variables for backgrounds, text, accent and status"
                    caption="Colour variables: base, text, accent, status and transparent values."
                    width={1065}
                    height={1500}
                  />
                  <Snapshot
                    src="ds-type"
                    alt="Figma type scale using Barlow Condensed and Inter"
                    caption="Type scale: Barlow Condensed for numbers and titles, Inter for reading."
                    width={1065}
                    height={1160}
                  />
                </div>
                <div className="grid items-start gap-6 md:grid-cols-2">
                  <Snapshot
                    src="ds-spacing"
                    alt="Figma spacing scale and corner radius tokens"
                    caption="Spacing and shape tokens on a 4px grid."
                    width={1065}
                    height={660}
                  />
                  <Snapshot
                    src="ds-rules"
                    alt="Design rules for accent, contrast, touch, privacy and contact"
                    caption="I wrote product and safety rules into the system itself."
                    width={1065}
                    height={540}
                  />
                </div>
              </div>
            }
          >
            <p className={body}>
              The system covers {components.join(", ").toLowerCase()}. I also
              put the safety rules on the board, because a rule like “never show
              a minor&apos;s exact location” is as much a design decision as a
              colour.
            </p>
          </Step>
        </details>
      </Section>
      <Section
        index={4}
        title="Three decisions in pencil"
        intro="I’ve redrawn these moments as low-fidelity sketches for this case study. Stripping away the match footage makes it easier to see who has control at each step."
      >
        <ScoutSketches />
      </Section>
      <Section
        index={5}
        title="17 screens from the current design"
        intro="Swipe through the designs or jump to a role. Select a screen to see the full layout."
      >
        <Explorer gallery />
      </Section>
      <Section
        index={6}
        title="From the Figma file to the app"
        intro="I grouped the screens by role so I can follow a change from the design system to the individual screens that use it."
      >
        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <Snapshot
            src="figma-organised"
            alt="Organised Figma page with sections for sign up, coach, scout, player and handoff"
            caption="After: sections by role, with handoff notes alongside."
            width={1002}
            height={445}
            file="Screens · organised"
          />

          <div>
            <h3 className={label}>Figma file index</h3>
            {[
              ["Design System", "0-1"],
              ["Screens and flows", "2-4"],
            ].map(([name, node]) => (
              <a
                key={node}
                href={figma + node}
                target="_blank"
                rel="noreferrer"
                className="flex justify-between border-b py-4 font-medium"
              >
                {name}
                <span aria-hidden>↗</span>
              </a>
            ))}
            <p className="mt-6 leading-relaxed text-slate-600">
              The Screens page includes sign-up, verification, shared components
              and handoff notes alongside the three main journeys.
            </p>
          </div>
        </div>
        <details>
          <summary className="cursor-pointer py-3 font-medium">
            File organisation, revisions and handoff notes
          </summary>
          <div className="space-y-10 pt-6">
            <Step
              title="From a pile of frames to an organised file"
              visual={
                <div className="grid items-start gap-6 md:grid-cols-[2fr_3fr]">
                  <Snapshot
                    src="figma-before"
                    alt="Early Figma canvas with screens piled together"
                    caption="Before: imported frames with no structure."
                    width={682}
                    height={674}
                    file="Screens · first import"
                  />
                  <Snapshot
                    src="figma-organised"
                    alt="Organised Figma page with sections for sign up, coach, scout, player and handoff"
                    caption="After: sections by role, with handoff notes alongside."
                    width={1002}
                    height={445}
                    file="Screens · organised"
                  />
                </div>
              }
            >
              <p className={body}>
                I organised the file so another designer or developer could find
                a screen without asking me. Layers are named, screens are
                grouped by role, and the design system sits on the same page as
                the work.
              </p>
            </Step>

            <Step title="What I caught and changed">
              <p className={body}>
                I am including what went wrong because the corrections say more
                about the work than the final screens do.
              </p>
              <ol className="divide-y divide-gray-200 border-y border-gray-200">
                {iterations.map((it, i) => (
                  <li
                    key={it.issue}
                    className="grid gap-2 py-5 md:grid-cols-[3rem_1fr_1fr] md:gap-6"
                  >
                    <span className="text-sm font-bold text-teal-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[16px] leading-relaxed text-gray-600">
                      {it.issue}
                    </p>
                    <p className="text-[16px] font-medium leading-relaxed text-gray-900">
                      {it.fix}
                    </p>
                  </li>
                ))}
              </ol>
            </Step>
            <Step
              title="Writing the handoff"
              visual={
                <div className="mx-auto max-w-3xl">
                  <Snapshot
                    src="handoff"
                    alt="Figma handoff board describing new screens, states, rules and prototype notes"
                    caption="Handoff notes in Figma: purpose, entry points, states, product rules and differences from the app."
                    width={970}
                    height={1430}
                    file="HANDOFF · New screens"
                  />
                </div>
              }
            >
              <p className={body}>
                For each new screen I documented why it exists, how you reach
                it, its states, its product rules and where the working app
                differs from the design.
              </p>
            </Step>
            <Step title="Connecting Figma to code">
              <p className={body}>
                Colours, spacing and corners flow from Figma variables into app
                tokens. Each frame maps to an app route, and shared components
                keep design and implementation aligned as the product changes.
              </p>
              <Why>
                I wanted design changes to have one source of truth, so a colour
                update would not mean hunting through every screen.
              </Why>
            </Step>
          </div>
        </details>
      </Section>
      <Section
        index={7}
        title="What I’m testing next"
        intro="Scout Cam is still in development. I have an Expo prototype with sample data. I haven’t tested it with live users yet."
      >
        <ol className="space-y-4">
          {next.map((n, i) => (
            <li
              key={n}
              className="flex gap-4 text-[17px] leading-relaxed text-slate-600"
            >
              <span className="font-semibold text-teal-700">{i + 1}</span> {n}
            </li>
          ))}
        </ol>
      </Section>
      <footer className="flex flex-wrap justify-between gap-4 border-t py-8">
        <Link className={showcaseLink} href="/work/yendidi">
          Next project · YenDidii →
        </Link>
        <a className={showcaseLink} href="#prototype">
          Back to walkthrough ↑
        </a>
      </footer>
    </article>
  );
}
