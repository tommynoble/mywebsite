"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { Barlow_Condensed } from "next/font/google"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Check, ChevronRight, X } from "lucide-react"
import { ScoutCamHero } from "@/components/scout-cam-hero"
import { ProjectFacts } from "@/components/project-facts"

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"] })

const img = (name: string) => `/images/scout-cam/${name}.png?v=2`
const shot = (name: string) => `/images/scout-cam/process/${name}.jpg`

const facts = [
  { label: "Role", value: "Product Designer" },
  { label: "Timeline", value: "November 2026" },
  { label: "Platform", value: "iOS & Android, Expo" },
  { label: "Team", value: "Solo" },
  { label: "Status", value: "Working UI prototype" },
]

const scope = [
  { value: "27", label: "Designed screens" },
  { value: "3", label: "User roles" },
  { value: "9", label: "Prototype flows" },
  { value: "40", label: "Design variables" },
]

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
]

const research = [
  {
    finding: "Comparable scouting apps rely on verified accounts and filterable player data.",
    change: "I gave academies and scouts their own verification flows instead of a simple sign-up.",
  },
  {
    finding: "Ghana's safeguarding requirements and guardian authorisation apply to under-18 data.",
    change: "I made consent a core flow. A profile stays hidden from scouts until a guardian approves it.",
  },
  {
    finding: "Match files can reach many gigabytes, while mobile data is costly and connections vary.",
    change: "I designed uploads to queue, pause, resume and wait for Wi-Fi.",
  },
  {
    finding: "AI cannot reliably tell which player is which from a phone video.",
    change: "I added a coach checkpoint to confirm shirt-number tags and approve clips before anything is public.",
  },
]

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
      { src: "contact-academy", label: "Contact" },
    ],
  },
  {
    role: "Parent",
    goal: "From a consent request to staying in control",
    steps: [
      { src: "consent", label: "Consent" },
      { src: "player-home", label: "Player home" },
      { src: "academy-page", label: "Academy" },
      { src: "report", label: "Report" },
    ],
  },
]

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
]

const palette = [
  { name: "Pitch", hex: "#0B0F0D" },
  { name: "Surface", hex: "#121815" },
  { name: "Line", hex: "#2A352F" },
  { name: "Lime", hex: "#C6F135" },
  { name: "Success", hex: "#3DDC84" },
  { name: "Processing", hex: "#7CC4FF" },
  { name: "Error", hex: "#FF6B6B" },
]

const components = ["Buttons", "Filter chips", "Status pills", "Stat tiles", "Player cards", "Match cards", "Video thumbnails", "Tab bars", "Inputs", "Toggles"]

const decisions = [
  {
    eyebrow: "Safeguarding",
    title: "Scouts contact academies, never players",
    problem: "A direct message button would be the obvious pattern, and the wrong one for a product with under-18s.",
    choice: "I routed every message to the academy's head coach, with a guardian included for under-18s. Phone numbers, home addresses, schools and exact locations stay out of the scout experience.",
    tradeoff: "It adds a step for scouts. I accepted that because protecting a child matters more than a faster first message.",
    images: [{ src: "contact-academy", alt: "Scout message addressed to an academy head coach" }, { src: "consent", alt: "Parent approval screen showing what is shared and never shared" }],
  },
  {
    eyebrow: "Human + AI",
    title: "The coach stays in control of AI output",
    problem: "Publishing AI clips automatically would feel magical until it credited the wrong child with a goal.",
    choice: "AI suggests highlights, then the coach reviews each clip before publishing. Accountability is visible in the interface.",
    tradeoff: "Coaches do a little more work after each match, so I kept the review to quick approve or hide decisions.",
    images: [{ src: "review-clips", alt: "Coach reviewing and approving AI generated clips" }, { src: "match-detail", alt: "Match detail with key moments and player reels" }],
  },
  {
    eyebrow: "Real-world constraints",
    title: "Uploads respect the cost of data",
    problem: "A single progress bar assumes stable, cheap internet. A coach could lose real money uploading one match.",
    choice: "Large uploads pause on mobile data until the coach chooses otherwise. Queue states explain what is waiting, processing or complete.",
    tradeoff: "Reels may arrive later, but the coach decides when data gets spent.",
    images: [{ src: "upload-match", alt: "Upload match form with footage source and progress" }, { src: "upload-queue", alt: "Upload queue paused on mobile data" }],
  },
  {
    eyebrow: "Scout workflow",
    title: "Search reads like how scouts think",
    problem: "A long filter form makes scouts translate what they want into database fields.",
    choice: "A natural search such as 'fast left-footed winger under 18' becomes editable filters. Results lead with the reel and the stat that explains the match.",
    tradeoff: "AI search can misread a query, so every interpreted filter stays visible and easy to change.",
    images: [{ src: "scout-search", alt: "Scout search with natural language query and filters" }, { src: "compare", alt: "Radar chart comparing two players" }],
  },
]

const iterations = [
  { issue: "The imported screens were damaged: white inputs, missing button fills, an almost empty reel screen.", fix: "I stopped patching and rebuilt all 27 screens inside their original frames." },
  { issue: "The fonts in Figma did not match the design.", fix: "I traced it to the font weights and restored the exact Barlow Condensed and Inter styles." },
  { issue: "I could barely read the labels, and the file felt disorganised.", fix: "I grouped screens into labelled sections by role and journey." },
  { issue: "Screens looked right, but they were not using the components.", fix: "I converted repeated cards, rows and tiles into real components, then applied auto layout to 672 frames." },
  { issue: "The canvas was too dark to see screen edges.", fix: "I lightened the sections, added space around them and rechecked text contrast." },
  { issue: "'Watch reel' opened the player profile in the prototype.", fix: "I fixed the link so the button and the card each go to the right place." },
  { issue: "Comparing Figma to the app showed five screens with no route.", fix: "I built Upload queue, Filters, Academy page, Report and Checkout, then documented them." },
  { issue: "The onboarding photo pushed the page into scrolling on a phone.", fix: "I made the hero flexible so the whole screen fits without scrolling." },
]

const figmaStats = [
  { value: "13", label: "Component sets" },
  { value: "81", label: "Screen components" },
  { value: "366", label: "Component instances" },
  { value: "672", label: "Auto layout frames" },
]

const gallery = [
  { src: "onboarding", label: "Onboarding" },
  { src: "coach-home", label: "Coach home" },
  { src: "player-profile", label: "Player profile" },
  { src: "player-home", label: "Player home" },
  { src: "filters", label: "Search filters" },
  { src: "academy-page", label: "Academy page" },
  { src: "academy-verify", label: "Academy verification" },
  { src: "message-thread", label: "Message thread" },
  { src: "report", label: "Report a concern" },
]

const skills = [
  "Product strategy", "UX research", "Information architecture", "User flows", "Interaction design", "UI design",
  "Design systems", "Design tokens", "Prototyping", "Accessibility", "Privacy by design", "Motion design",
  "Design handoff", "React Native UI",
]

const tools = ["Figma", "Superdesign", "Higgsfield", "Claude Code", "Expo", "React Native", "Reanimated", "TypeScript"]

const next = [
  "Test the core flows with coaches, parents and scouts.",
  "Connect authentication, uploads, AI processing and server-side privacy rules.",
  "Confirm payment providers and regional safeguarding contacts before launch.",
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" },
}

const body = "text-[18px] font-light leading-relaxed text-gray-600"

function Phone({ src, alt, sizes = "(max-width: 768px) 45vw, 260px" }: { src: string; alt: string; sizes?: string }) {
  return (
    <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.25rem] border-[4px] border-[#222B26] bg-[#0B0F0D] shadow-[0_16px_32px_-14px_rgba(0,0,0,0.5)]">
      <Image src={img(src)} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  )
}

function Chapter({ number, title, intro, children }: { number: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section className="space-y-20 border-t border-gray-100 pt-16">
      <motion.div {...reveal}>
        <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.2em] text-teal-700">Chapter {number}</p>
        <h2 className="mb-6 border-b border-gray-200 pb-4 font-outfit text-[36px] leading-tight md:text-[40px] font-medium tracking-tight text-gray-900">{title}</h2>
        <p className={`${body} max-w-4xl`}>{intro}</p>
      </motion.div>
      {children}
    </section>
  )
}

function Step({ title, children, visual }: { title: string; children: ReactNode; visual?: ReactNode }) {
  return (
    <motion.div {...reveal} className="space-y-8">
      <div className="space-y-4 [&>p]:max-w-4xl">
        <h3 className="border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900">{title}</h3>
        {children}
      </div>
      {visual}
    </motion.div>
  )
}

function Why({ children }: { children: ReactNode }) {
  return (
    <p className="border-l-2 border-teal-600 pl-4 text-[17px] leading-relaxed text-gray-700">
      <span className="font-semibold text-gray-900">Why: </span>
      {children}
    </p>
  )
}

function Snapshot({ src, alt, caption, width, height, file, priority }: { src: string; alt: string; caption: string; width: number; height: number; file?: string; priority?: boolean }) {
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
        <Image src={shot(src)} alt={alt} width={width} height={height} priority={priority} sizes="(max-width: 1280px) 100vw, 1150px" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">{caption}</figcaption>
    </figure>
  )
}

function JourneyMap() {
  return (
    <div className="space-y-5">
      {journeys.map((j) => (
        <div key={j.role} className="rounded-3xl border border-gray-200 bg-gray-50 p-5 md:p-7">
          <div className="mb-5 flex flex-wrap items-baseline gap-x-3">
            <h4 className="font-outfit text-lg font-medium text-gray-900">{j.role}</h4>
            <p className="text-sm text-gray-600">{j.goal}</p>
          </div>
          <ol tabIndex={0} aria-label={`${j.role} journey`} className="flex items-center gap-1 overflow-x-auto pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 md:gap-2">
            {j.steps.map((s, i) => (
              <li key={s.src} className="flex shrink-0 items-center gap-1 md:min-w-0 md:flex-1 md:shrink md:gap-2">
                <figure className="w-[104px] md:w-full">
                  <Phone src={s.src} alt={`${j.role} journey: ${s.label}`} sizes="(max-width: 768px) 104px, 170px" />
                  <figcaption className="mt-2 text-center text-xs font-medium text-gray-700">{i + 1}. {s.label}</figcaption>
                </figure>
                {i < j.steps.length - 1 ? <ChevronRight size={16} className="mb-6 shrink-0 text-gray-400" aria-hidden /> : null}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}

function MotionDemo() {
  const reduce = useReducedMotion()
  const bars = [62, 84, 48, 92]
  return (
    <div className="grid gap-4 rounded-3xl bg-[#0B0F0D] p-5 sm:grid-cols-3 md:p-8">
      <div className="rounded-2xl border border-[#2A352F] bg-[#121815] p-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">Cards</p>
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
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">Charts</p>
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
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">Press</p>
        <motion.button
          type="button"
          whileTap={reduce ? undefined : { scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="h-[52px] w-full rounded-[14px] bg-[#C6F135] text-sm font-semibold text-[#0B0F0D]"
        >
          Tap to feel it
        </motion.button>
        <p className="mt-4 text-xs leading-relaxed text-[#C9D2CC]">Short springs confirm the action.</p>
      </div>
    </div>
  )
}

export function ScoutCamCaseStudy() {
  return (
    <article className="relative overflow-hidden bg-white pb-24 pt-60 md:pt-72">
      <div className="mx-auto w-full max-w-[1248px] px-6 md:px-12">
        <motion.header {...reveal} className="mb-10">
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.2em] text-teal-700">Product Design · Sports Tech</p>
          <h1 className="text-4xl font-light leading-tight text-gray-700 md:text-5xl lg:text-6xl">Scout Cam</h1>
          <p className="mt-5 max-w-3xl text-xl font-light leading-relaxed text-gray-600 md:text-2xl">
            How I designed a safer way for grassroots footballers across Africa to be discovered.
          </p>
        </motion.header>

        <ProjectFacts facts={facts} />

        <ScoutCamHero />

        <div className="mx-auto max-w-6xl space-y-28">
          <motion.section {...reveal}>
            <h2 className="mb-12 border-b border-gray-200 pb-4 font-outfit text-[36px] leading-tight md:text-[40px] font-medium tracking-tight text-gray-900">Summary</h2>
            <div className="flex flex-col gap-14 md:flex-row">
              <div className="max-w-4xl flex-1 space-y-10">
                <div>
                  <h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Overview</h3>
                  <p className={body}>
                    Scout Cam turns academy match footage into AI highlight reels, player stats and searchable profiles. Coaches film on a phone or action camera, upload after the match, and share verified talent with professional scouts. Ghana is the launch market, with the experience designed to extend across Africa.
                  </p>
                </div>
                <div>
                  <h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Context & Problem</h3>
                  <p className={body}>
                    Talented young players often have no professional footage, data or safe route to scouts. A useful product had to create visibility without exposing minors, overwhelming coaches or assuming reliable, affordable internet.
                  </p>
                </div>
                <div>
                  <h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">My focus</h3>
                  <p className={body}>
                    I led the product thinking and interface design from brief to working mobile UI. I set the direction, critiqued each round and decided what went into the prototype.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section {...reveal} className="border-b border-t border-gray-100 py-16">
            <h3 className="mb-10 text-center text-[13px] font-bold uppercase tracking-widest text-gray-500">Design scope</h3>
            <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
              {scope.map((o) => (
                <div key={o.label} className="text-center">
                  <p className="mb-3 text-5xl font-light text-teal-700">{o.value}</p>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500">{o.label}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-gray-600">
              This is a pre-launch product using sample data. It has not been tested with live users yet, so these numbers describe the design work rather than business impact.
            </p>
          </motion.section>

          <Chapter
            number="01"
            title="Understanding the problem"
            intro="Before opening a design tool, I wanted to know who this was for and what could go wrong. With children's data involved, a good-looking app that ignored the risks would have been a failed design."
          >
            <Step title="Who I was designing for">
              <p className={body}>I started with three roles because each one comes to the product with a different goal and a different level of trust. Each role got its own navigation, priorities and permissions inside one shared visual system.</p>
              <div className="grid gap-5 pt-4 md:grid-cols-3">
                {users.map((u) => (
                  <div key={u.title} className="rounded-2xl border border-gray-200 bg-gray-50/60 p-6">
                    <h4 className="font-outfit text-xl font-medium text-gray-900">{u.title}</h4>
                    <p className="mt-3 text-[16px] font-light leading-relaxed text-gray-600">{u.need}</p>
                    <ul className="mt-5 space-y-2">
                      {u.tasks.map((t) => (
                        <li key={t} className="flex items-center gap-2 text-sm text-gray-700">
                          <Check size={15} className="text-teal-700" aria-hidden /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Step>

            <Step title="What the research changed">
              <p className={body}>I reviewed comparable scouting products, Ghana&apos;s safeguarding requirements, local payment habits and mobile data constraints. I have not interviewed users yet, so I treated these findings as requirements to design for and assumptions to test later.</p>
              <div className="overflow-hidden rounded-2xl border border-gray-200">
                <div className="hidden grid-cols-2 bg-gray-50 text-[12px] font-bold uppercase tracking-widest text-gray-500 md:grid">
                  <p className="px-6 py-3">What I found</p>
                  <p className="px-6 py-3">What I did about it</p>
                </div>
                {research.map((r) => (
                  <div key={r.finding} className="grid border-t border-gray-200 first:border-t-0 md:grid-cols-2 md:first:border-t">
                    <p className="px-6 pb-2 pt-5 text-[16px] leading-relaxed text-gray-600 md:py-5">{r.finding}</p>
                    <p className="px-6 pb-5 text-[16px] font-medium leading-relaxed text-gray-900 md:py-5">{r.change}</p>
                  </div>
                ))}
              </div>
            </Step>
          </Chapter>

          <Chapter
            number="02"
            title="Structuring the product"
            intro="I mapped the journeys before polishing any screen. This was where the product stopped being a list of features and became a set of paths people could actually finish."
          >
            <Step title="Mapping three journeys" visual={<JourneyMap />}>
              <p className={body}>The first pass covered the ten obvious screens. When I walked each role from start to finish, the gaps showed up: nobody verified an academy, a coach had no way to correct AI tags, and a parent had no route to report a concern.</p>
              <Why>the riskiest moments in this product sit between the main screens. Designing only the happy path would have left out consent, verification and failed uploads.</Why>
            </Step>
          </Chapter>

          <Chapter
            number="03"
            title="Finding the visual direction"
            intro="I explored three directions on the same player profile. Using one screen kept the comparison about the style rather than the content."
          >
            <Step
              title="Three directions, one screen"
              visual={
                <div className="grid gap-6 rounded-3xl bg-[#0B0F0D] p-5 sm:grid-cols-3 md:p-8">
                  {directions.map((d) => (
                    <figure key={d.name}>
                      <div className={`overflow-hidden rounded-2xl border-2 ${d.verdict === "Chosen" ? "border-[#C6F135]" : "border-[#2A352F]"}`}>
                        <Image src={shot(d.src)} alt={`${d.name} style direction on the player profile`} width={388} height={790} sizes="(max-width: 640px) 90vw, 320px" className="h-auto w-full" />
                      </div>
                      <figcaption className="mt-4">
                        <p className="flex items-center gap-2 font-semibold text-white">
                          {d.verdict === "Chosen" ? <Check size={16} className="text-[#C6F135]" aria-hidden /> : <X size={16} className="text-[#94A39A]" aria-hidden />}
                          {d.name}
                          <span className="text-xs font-normal text-[#94A39A]">{d.verdict}</span>
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#C9D2CC]">{d.why}</p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              }
            >
              <p className={body}>I wanted Scout Cam to feel like a professional scouting tool with the energy of sports media. It could not feel like a kids&apos; app or a football game.</p>
            </Step>

            <Step title="Turning the direction into a system">
              <p className={body}>Once I chose Electric Lime, I set the rules before designing more screens. A pitch-black interface, one accent and condensed numerals give the product the confidence of a stadium scoreboard while keeping dense data easy to scan.</p>
              <Why>27 screens across three roles would drift quickly without shared decisions. A system also meant one change in Figma could reach every screen.</Why>
              <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 lg:grid-cols-7">
                {palette.map((c) => (
                  <div key={c.hex} className="overflow-hidden rounded-xl border border-gray-200">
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
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">Display · Barlow Condensed</p>
                  <p className={`${barlow.className} mt-3 text-7xl font-extrabold text-[#C6F135]`}>32.4</p>
                  <p className={`${barlow.className} mt-1 text-3xl font-bold uppercase text-white`}>Top speed km/h</p>
                </div>
                <div className="rounded-2xl bg-[#0B0F0D] p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94A39A]">Interface · Inter</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Clear, calm and readable.</p>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#C9D2CC]">A 4px spacing grid and 16px cards keep each screen consistent. Text colours were chosen to meet contrast targets.</p>
                </div>
              </div>
            </Step>

            <Step
              title="The design system in Figma"
              visual={
                <div className="space-y-8">
                  <div className="grid items-start gap-6 md:grid-cols-2">
                    <Snapshot src="ds-colour" alt="Figma colour variables for backgrounds, text, accent and status" caption="Colour variables: base, text, accent, status and transparent values." width={1065} height={1500} />
                    <Snapshot src="ds-type" alt="Figma type scale using Barlow Condensed and Inter" caption="Type scale: Barlow Condensed for numbers and titles, Inter for reading." width={1065} height={1160} />
                  </div>
                  <Snapshot src="ds-components" alt="Figma component library with buttons, chips, inputs, cards and tab bars" caption="Component library, taken directly from the Figma file." width={1065} height={1440} file="Scout Cam — App Designs / Components" />
                  <div className="grid items-start gap-6 md:grid-cols-2">
                    <Snapshot src="ds-spacing" alt="Figma spacing scale and corner radius tokens" caption="Spacing and shape tokens on a 4px grid." width={1065} height={660} />
                    <Snapshot src="ds-rules" alt="Design rules for accent, contrast, touch, privacy and contact" caption="I wrote product and safety rules into the system itself." width={1065} height={540} />
                  </div>
                </div>
              }
            >
              <p className={body}>The system covers {components.join(", ").toLowerCase()}. I also put the safety rules on the board, because a rule like “never show a minor&apos;s exact location” is as much a design decision as a colour.</p>
            </Step>
          </Chapter>

          <Chapter
            number="04"
            title="Designing the hard decisions"
            intro="These four decisions shaped the product most. In each one, the easiest interface was not the right one, so I chose the trade-off I could defend."
          >
            {decisions.map((d, i) => (
              <motion.div {...reveal} key={d.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <div className={i % 2 ? "md:order-2" : undefined}>
                  <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-teal-700">{d.eyebrow}</p>
                  <h3 className="border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900 md:text-3xl">{d.title}</h3>
                  <dl className="mt-6 space-y-5">
                    {[
                      { label: "The problem", value: d.problem },
                      { label: "What I chose", value: d.choice },
                      { label: "The trade-off", value: d.tradeoff },
                    ].map((row) => (
                      <div key={row.label}>
                        <dt className="mb-1 text-[12px] font-bold uppercase tracking-widest text-gray-500">{row.label}</dt>
                        <dd className="text-[17px] font-light leading-relaxed text-gray-600">{row.value}</dd>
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
          </Chapter>

          <Chapter
            number="05"
            title="Working it out in Figma"
            intro="This part was not clean. The first import looked promising and fell apart when I inspected it. Most of the quality came from reviewing the file, saying what was wrong and fixing it round after round."
          >
            <Step
              title="From a pile of frames to an organised file"
              visual={
                <div className="grid items-start gap-6 md:grid-cols-[2fr_3fr]">
                  <Snapshot src="figma-before" alt="Early Figma canvas with screens piled together" caption="Before: imported frames with no structure." width={682} height={674} file="Screens · first import" />
                  <Snapshot src="figma-organised" alt="Organised Figma page with sections for sign up, coach, scout, player and handoff" caption="After: sections by role, with handoff notes alongside." width={1002} height={445} file="Screens · organised" />
                </div>
              }
            >
              <p className={body}>I organised the file so another designer or developer could find a screen without asking me. Layers are named, screens are grouped by role, and the design system sits on the same page as the work.</p>
            </Step>

            <Step title="What I caught and changed">
              <p className={body}>I am including what went wrong because the corrections say more about the work than the final screens do.</p>
              <ol className="divide-y divide-gray-200 border-y border-gray-200">
                {iterations.map((it, i) => (
                  <li key={it.issue} className="grid gap-2 py-5 md:grid-cols-[3rem_1fr_1fr] md:gap-6">
                    <span className="text-sm font-bold text-teal-700">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[16px] leading-relaxed text-gray-600">{it.issue}</p>
                    <p className="text-[16px] font-medium leading-relaxed text-gray-900">{it.fix}</p>
                  </li>
                ))}
              </ol>
            </Step>

            <Step
              title="Prototyping the real flows"
              visual={<Snapshot src="figma-prototype" alt="Figma prototype panel with named layers, connections and flows" caption="The Screens page in Prototype mode, with named layers, connections and flow starts." width={1671} height={916} file="Scout Cam — App Designs / Prototype" />}
            >
              <p className={body}>I connected the screens into nine flows, including sign-up, upload to review, scout search, reporting a concern and checkout.</p>
              <Why>static screens hide broken logic. Clicking through is how I found a button going to the wrong screen.</Why>
              <div className="grid grid-cols-2 gap-6 pt-4 md:grid-cols-4">
                {figmaStats.map((s) => (
                  <div key={s.label}>
                    <p className={`${barlow.className} text-4xl font-bold text-gray-900`}>{s.value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </Step>

            <Step
              title="Writing the handoff"
              visual={
                <div className="mx-auto max-w-3xl">
                  <Snapshot src="handoff" alt="Figma handoff board describing new screens, states, rules and prototype notes" caption="Handoff notes in Figma: purpose, entry points, states, product rules and differences from the app." width={970} height={1430} file="HANDOFF · New screens" />
                </div>
              }
            >
              <p className={body}>For each new screen I documented why it exists, how you reach it, its states, its product rules and where the working app differs from the design.</p>
            </Step>
          </Chapter>

          <Chapter
            number="06"
            title="Bringing it to life"
            intro="I wanted to feel the design on a phone, so I took it past static mockups into a working Expo interface with sample data."
          >
            <Step title="Connecting Figma to code">
              <p className={body}>Colours, spacing and corners flow from Figma variables into app tokens. Each frame maps to an app route, and shared components keep design and implementation aligned as the product changes.</p>
              <Why>I wanted design changes to have one source of truth, so a colour update would not mean hunting through every screen.</Why>
            </Step>

            <Step title="Motion with a purpose" visual={<MotionDemo />}>
              <p className={body}>Cards arrive in sequence, charts draw their data and controls respond with short springs. I kept motion brief because animation should explain what changed rather than slow people down.</p>
            </Step>

            <Step
              title="The finished interface"
              visual={
                <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3">
                  {gallery.map((g) => (
                    <figure key={g.src}>
                      <div className="mx-auto max-w-[260px]"><Phone src={g.src} alt={`Scout Cam ${g.label} screen`} /></div>
                      <figcaption className="mt-3 text-center text-sm font-medium text-gray-700">{g.label}</figcaption>
                    </figure>
                  ))}
                </div>
              }
            >
              <p className={body}>The system covers the happy path and the moments that build trust: verification, permissions, errors, reporting and empty states.</p>
            </Step>
          </Chapter>

          <motion.section {...reveal} className="border-t border-gray-100 pt-16">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <h2 className="mb-6 border-b border-gray-200 pb-4 font-outfit text-[36px] leading-tight md:text-[40px] font-medium tracking-tight text-gray-900">What I learned</h2>
                <p className={body}>
                  The strongest decisions came from constraints. Designing for minors, expensive data and imperfect AI made the product more thoughtful. I also learned that early flow mapping and a structured design system can compress days of UI work. The quality came from checking the work, naming what was wrong and refusing to move on until it was right.
                </p>
              </div>
              <div>
                <h3 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900">What comes next</h3>
                <ol className="space-y-4">
                  {next.map((n, i) => (
                    <li key={n} className="flex gap-4 text-[17px] font-light leading-relaxed text-gray-600">
                      <span className="font-semibold text-teal-700">{i + 1}</span> {n}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Skills applied</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => <span key={s} className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-800">{s}</span>)}
                </div>
              </div>
              <div>
                <h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Tools</h3>
                <div className="flex flex-wrap gap-2">
                  {tools.map((t) => <span key={t} className="rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700">{t}</span>)}
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        <motion.div {...reveal} className="mt-24 pt-16 text-center">
          <p className="mb-10 text-sm font-bold uppercase tracking-[0.3em] text-gray-500">Next Project</p>
          <Link href="/work/yendidi" className="group inline-flex min-h-11 flex-wrap items-center justify-center gap-5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-4">
            <span className="text-5xl font-bold tracking-tighter text-gray-700 transition-colors group-hover:text-[#0F766E] md:text-7xl">YenDidii App</span>
            <ArrowRight className="h-8 w-8 text-gray-500 transition-transform group-hover:translate-x-1 group-hover:text-[#0F766E]" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </article>
  )
}
