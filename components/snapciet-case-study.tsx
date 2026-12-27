"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ExternalLink } from "lucide-react"
import { ProjectFacts } from "@/components/project-facts"
import { SnapcietHero } from "@/components/snapciet-hero"
import { SnapcietDashboardSketch, SnapcietFlowSketch, SnapcietPositioningSketch } from "@/components/snapciet-sketches"

const img = (name: string) => `/images/snapciet/${name}.jpg`

const facts = [
  { label: "Role", value: "Product Designer" },
  { label: "Timeline", value: "2025 to 2026" },
  { label: "Platform", value: "Responsive web app" },
  { label: "Built with", value: "React, Supabase, AWS" },
  { label: "Status", value: "Live" },
]

const scope = [
  { value: "5", label: "Stages per receipt" },
  { value: "7", label: "App sections" },
  { value: "3", label: "Pricing plans" },
  { value: "2", label: "Account types" },
]

const users = [
  { title: "Freelancers", need: "A quick way to keep receipts together before tax time.", tasks: ["Snap a receipt", "Sort expenses", "Export records"] },
  { title: "Small businesses", need: "A clear view of spending without a full finance team.", tasks: ["Upload in bulk", "Track merchants", "Prepare reports"] },
  { title: "Personal users", need: "A simple place to see where money is going.", tasks: ["Store receipts", "Check spending", "Search history"] },
]

const requirements = [
  { problem: "Receipts arrive as photos, PDFs and piles at the end of the month.", answer: "Upload accepts JPG, PNG and PDF, with several files at once." },
  { problem: "Automatic extraction won't be right every time.", answer: "People can open, edit and correct a receipt after it's processed." },
  { problem: "Scanning takes a moment, so silence can feel like failure.", answer: "Each receipt moves through clear pending, processing and completed states." },
  { problem: "Personal and business users need different setup.", answer: "Onboarding asks for the account type before anything else." },
]

const decisions = [
  {
    eyebrow: "Dashboard",
    title: "Put the main job first",
    problem: "A finance dashboard can easily become a wall of charts, while the thing people came to do is add a receipt.",
    choice: "I gave upload the largest area on the page, with spending and recent receipts beside and below it.",
    tradeoff: "Charts get less room, but the fuller analysis still lives in Expenses and Reports.",
    src: "dashboard-v2",
    alt: "Dashboard with a large upload area, merchant chart and recent receipts",
  },
  {
    eyebrow: "Readability",
    title: "Keep the brand loud and the data calm",
    problem: "The purple gradient gives Snapciet energy, but money and dates need to be easy to scan.",
    choice: "I placed the receipt list on solid white cards, with clear merchant, date, category and amount.",
    tradeoff: "White panels soften the immersive gradient, but accuracy matters more when reading financial records.",
    src: "receipts",
    alt: "Receipt list on white cards over the purple interface",
  },
  {
    eyebrow: "Onboarding",
    title: "Ask one useful question at a time",
    problem: "Asking for everything at sign-up adds effort before someone has seen any value.",
    choice: "I split setup into three short steps, beginning with one clear choice between Personal and Business.",
    tradeoff: "There are more screens, but each one takes less thought.",
    src: "onboarding",
    alt: "Onboarding step asking the user to choose a personal or business account",
  },
  {
    eyebrow: "Pricing",
    title: "Design pricing around real costs",
    problem: "Every scan has a processing cost, so a cheap plan with generous limits could lose money on each customer.",
    choice: "I modeled the cost per receipt, then shaped plans around monthly receipt limits for testers, freelancers and larger teams.",
    tradeoff: "Limits add friction, but they keep the product sustainable and make the upgrade easy to understand.",
    src: "pricing",
    alt: "Pricing page with Free, Starter Plus and Enterprise plans",
  },
]

const colours = [
  { name: "Electric magenta", hex: "#D444EF", text: "#231915", why: "Gives a dull admin task some energy." },
  { name: "Snap purple", hex: "#AF3AEB", text: "#231915", why: "The core brand colour across the product." },
  { name: "Deep violet", hex: "#581C87", text: "#FFFFFF", why: "Adds depth and strong contrast for actions." },
]

const next = [
  "Run structured usability tests with freelancers and small business owners.",
  "Make the difference between Expenses, Reports and Taxes clearer.",
  "Refine the phone capture flow for receipts on the go.",
  "Keep improving how the app explains its automatic categories.",
]

const skills = ["Product strategy", "User flows", "Information architecture", "Dashboard design", "Interaction design", "Responsive design", "Onboarding", "Pricing design", "UI design", "Front-end build"]
const tools = ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "AWS Textract", "Stripe"]

const body = "text-[18px] font-light leading-relaxed text-gray-600"
const eyebrow = "text-[12px] font-bold uppercase tracking-[0.2em] text-[#7E22CE]"
const h2 = "border-b border-gray-200 pb-4 font-outfit text-[36px] font-medium leading-tight tracking-tight text-gray-900 md:text-[40px]"
const h3 = "border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900"

function useReveal() {
  const reduce = useReducedMotion()
  return reduce ? { initial: false as const, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } } : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.6, ease: "easeOut" } }
}

function Browser({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_18px_40px_-18px_rgba(88,28,135,0.45)]">
      <div aria-hidden className="flex h-6 items-center gap-1 bg-gray-100 px-3"><span className="h-1.5 w-1.5 rounded-full bg-gray-400" /><span className="h-1.5 w-1.5 rounded-full bg-gray-400" /><span className="h-1.5 w-1.5 rounded-full bg-gray-400" /></div>
      <div className="relative aspect-[16/10]"><Image src={img(src)} alt={alt} fill sizes="(max-width: 1024px) 92vw, 620px" className="object-cover object-top" /></div>
    </div>
  )
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.25rem] border-[4px] border-[#2E1065] bg-[#581C87] shadow-[0_16px_32px_-14px_rgba(88,28,135,0.6)]">
      <Image src={img(src)} alt={alt} fill sizes="(max-width: 768px) 45vw, 260px" className="object-cover object-top" />
    </div>
  )
}

function Chapter({ number, title, intro, children }: { number: string; title: string; intro: string; children: ReactNode }) {
  const reveal = useReveal()
  return (
    <section className="space-y-16 border-t border-gray-100 pt-16">
      <motion.div {...reveal}>
        <p className={`${eyebrow} mb-4`}>Chapter {number}</p>
        <h2 className={`${h2} mb-6`}>{title}</h2>
        <p className={`${body} max-w-4xl`}>{intro}</p>
      </motion.div>
      {children}
    </section>
  )
}

function Step({ title, intro, why, children }: { title: string; intro: string; why?: string; children?: ReactNode }) {
  const reveal = useReveal()
  return (
    <motion.div {...reveal} className="space-y-6">
      <h3 className={h3}>{title}</h3>
      <p className={`${body} max-w-4xl`}>{intro}</p>
      {why ? <p className="max-w-4xl border-l-2 border-[#7E22CE] pl-4 text-[17px] leading-relaxed text-gray-700"><span className="font-semibold text-gray-900">Why: </span>{why}</p> : null}
      {children}
    </motion.div>
  )
}

export function SnapcietCaseStudy() {
  const reveal = useReveal()
  return (
    <article className="relative overflow-hidden bg-white pb-24 pt-60 md:pt-72">
      <div className="mx-auto w-full max-w-[1248px] px-6 md:px-12">
        <motion.header {...reveal} className="mb-16 mt-10">
          <p className={`${eyebrow} mb-4`}>Product Design · Fintech</p>
          <h1 className="text-4xl font-light leading-tight text-gray-700 md:text-5xl lg:text-6xl">Snapciet</h1>
          <p className="mt-5 max-w-3xl text-xl font-light leading-relaxed text-gray-600 md:text-2xl">I designed and built a receipt scanner around two questions. How can people catch a bad scan, and how many scans can each plan afford?</p>
        </motion.header>

        <ProjectFacts facts={facts} />
        <SnapcietHero />
        <div className="mb-24 mt-8 text-center">
          <a href="https://www.snapciet.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#581C87] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#7E22CE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7E22CE] focus-visible:ring-offset-2">
            View live site <ExternalLink size={15} aria-hidden />
          </a>
        </div>

        <div className="mx-auto max-w-6xl space-y-28">
          <motion.section {...reveal} className="space-y-10">
            <h2 className={h2}>Summary</h2>
            <div className="max-w-4xl space-y-8">
              <div><h3 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-gray-500">Overview</h3><p className={body}>Snapciet is a receipt management web app. People upload a receipt, the app reads the key details and suggests a category, and everything becomes searchable spending and tax records.</p></div>
              <div><h3 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-gray-500">Context & Problem</h3><p className={body}>Receipts fade, get lost and pile up until someone needs them. Typing them into a spreadsheet is tedious, while full accounting tools can be too much for a freelancer or small business.</p></div>
              <div><h3 className="mb-3 text-[13px] font-bold uppercase tracking-widest text-gray-500">My focus</h3><p className={body}>This is my own product. I shaped the idea, flows and interface, then built the web app from landing page to dashboard.</p></div>
            </div>
            <div className="border-t border-gray-100 pt-14">
              <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
                {scope.map((s) => <div key={s.label} className="text-center"><p className="mb-3 text-5xl font-light text-[#7E22CE]">{s.value}</p><p className="text-[13px] font-semibold uppercase tracking-wider text-gray-500">{s.label}</p></div>)}
              </div>
              <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-gray-600">These numbers describe the design scope rather than business results. App screens on this page use fictional sample data.</p>
            </div>
          </motion.section>

          <Chapter number="01" title="Understanding the problem" intro="Nobody wants to manage receipts. They only matter when it's time to claim an expense or file taxes, so the product had to ask for as little effort as possible.">
            <Step title="Who I was designing for" intro="I focused on people who need good records but don't have a finance team doing it for them.">
              <div className="grid gap-5 md:grid-cols-3">
                {users.map((u) => <div key={u.title} className="rounded-2xl border border-gray-200 bg-[#FAF5FF] p-6"><h4 className="mb-3 font-outfit text-xl font-medium text-gray-900">{u.title}</h4><p className="mb-4 leading-relaxed text-gray-700">{u.need}</p><ul className="list-disc space-y-1 pl-5 text-sm text-gray-600">{u.tasks.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
              </div>
            </Step>
            <Step title="Finding the gap" intro="I mapped the ways people already handle receipts. The open space was automatic capture that still feels simple." why="If Snapciet felt like accounting software, the people who most needed it would put it off.">
              <SnapcietPositioningSketch />
            </Step>
            <Step title="Turning problems into requirements" intro="Before designing screens, I turned the practical problems into rules for the product.">
              <div className="space-y-4">
                {requirements.map((r) => <div key={r.problem} className="grid gap-4 rounded-2xl border border-gray-200 p-6 md:grid-cols-2"><div><p className="mb-1 text-sm font-semibold text-gray-900">The problem</p><p className="leading-relaxed text-gray-700">{r.problem}</p></div><div><p className="mb-1 text-sm font-semibold text-gray-900">The design response</p><p className="leading-relaxed text-gray-700">{r.answer}</p></div></div>)}
              </div>
            </Step>
          </Chapter>

          <Chapter number="02" title="Structuring the product" intro="The whole product follows one receipt from paper to report. Once that path was clear, the navigation and screens had a reason to exist.">
            <SnapcietFlowSketch />
            <Step title="Sketching the dashboard" intro="This sketch shows the layout thinking behind the main screen. I redrew it from the finished product for this case study, so it explains the structure rather than claiming to be an original working drawing." why="People should be able to add a receipt the moment they arrive, then check the bigger picture.">
              <SnapcietDashboardSketch />
            </Step>
          </Chapter>

          <Chapter number="03" title="Finding the visual direction" intro="Finance tools often look cold and serious. I wanted receipt tracking to feel quick and modern, so I built Snapciet around a confident purple gradient with clean white surfaces for data.">
            <div className="grid gap-4 md:grid-cols-3">
              {colours.map((c) => <div key={c.hex} className="overflow-hidden rounded-2xl border border-gray-200"><div className="flex h-40 items-end p-5" style={{ backgroundColor: c.hex, color: c.text }}><div><p className="font-outfit text-2xl font-medium">{c.name}</p><p className="text-sm">{c.hex}</p></div></div><p className="p-5 leading-relaxed text-gray-700">{c.why}</p></div>)}
            </div>
            <motion.div {...reveal}><Browser src="landing" alt="Snapciet landing page with the headline Say Goodbye to paper receipts" /></motion.div>
          </Chapter>

          <Chapter number="04" title="Designing the hard decisions" intro="These are the choices that shaped how Snapciet works and feels.">
            {decisions.map((d) => (
              <motion.div key={d.title} {...reveal} className="grid items-start gap-10 lg:grid-cols-2">
                <div className="space-y-5">
                  <p className={eyebrow}>{d.eyebrow}</p>
                  <h3 className={`${h3} md:text-3xl`}>{d.title}</h3>
                  <p className={body}><span className="font-medium text-gray-900">The problem: </span>{d.problem}</p>
                  <p className={body}><span className="font-medium text-gray-900">My choice: </span>{d.choice}</p>
                  <p className={body}><span className="font-medium text-gray-900">The trade-off: </span>{d.tradeoff}</p>
                </div>
                <Browser src={d.src} alt={d.alt} />
              </motion.div>
            ))}
          </Chapter>

          <Chapter number="05" title="Designed for the phone too" intro="Receipts often appear when you're away from a desk, so the same records and filters reflow into a single column on a phone.">
            <div className="mx-auto grid max-w-xl grid-cols-2 gap-6">
              <Phone src="mobile-receipts" alt="Receipts page on a phone" />
              <Phone src="mobile-expenses" alt="Expenses page on a phone" />
            </div>
          </Chapter>

          <motion.section {...reveal} className="grid gap-12 border-t border-gray-100 pt-16 md:grid-cols-2">
            <div><h2 className={`${h2} mb-5`}>What I learned</h2><p className={body}>Automation doesn&apos;t remove the need for design. When software reads someone&apos;s financial records, the most important moments are showing what it found and making it easy to fix.</p></div>
            <div><h2 className={`${h2} mb-5`}>What comes next</h2><ul className="list-disc space-y-3 pl-5 text-[18px] font-light text-gray-600">{next.map((n) => <li key={n}>{n}</li>)}</ul></div>
            <div><h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Skills applied</h3><div className="flex flex-wrap gap-2">{skills.map((s) => <span key={s} className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700">{s}</span>)}</div></div>
            <div><h3 className="mb-4 text-[13px] font-bold uppercase tracking-widest text-gray-500">Tools</h3><div className="flex flex-wrap gap-2">{tools.map((t) => <span key={t} className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700">{t}</span>)}</div></div>
          </motion.section>
        </div>

        <motion.div {...reveal} className="mt-24 pt-16 text-center">
          <p className="mb-10 text-sm font-bold uppercase tracking-[0.3em] text-gray-500">Next Project</p>
          <Link href="/work/scout-cam" className="group inline-flex min-h-11 flex-wrap items-center justify-center gap-5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-4">
            <span className="text-5xl font-bold tracking-tighter text-gray-700 transition-colors group-hover:text-[#7E22CE] md:text-7xl">Scout Cam</span>
            <ArrowRight className="h-8 w-8 text-gray-500 transition-transform group-hover:translate-x-1 group-hover:text-[#7E22CE]" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </article>
  )
}
