"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { ProjectFacts } from "@/components/project-facts"
import { FlowSketch, HomeSketch, HostSketch, MobileSketch, PositioningSketch } from "@/components/yendidii-sketches"

const shot = (name: string) => `/images/yendidii-website/${name}.jpg`

const facts = [
  { label: "Role", value: "Product Designer" },
  { label: "Timeline", value: "May to November 2026" },
  { label: "Platform", value: "Responsive website" },
  { label: "Built with", value: "HTML, CSS, JavaScript" },
  { label: "Status", value: "Website and iOS app live" },
]

const scope = [
  { value: "7", label: "Public pages" },
  { value: "2", label: "Audiences" },
  { value: "5", label: "Training modules" },
  { value: "1", label: "Earnings calculator" },
]

const audiences = [
  {
    title: "Guest",
    question: "What is this, is it safe, and how do I get a seat?",
    answer: "A clear promise, three steps, real dishes and visible prices, dates and seats.",
  },
  {
    title: "Host",
    question: "Is this worth my time, and what will I have to do?",
    answer: "An earnings estimate, plain requirements and a training path before approval.",
  },
]

const sitemap = [
  { page: "Home", job: "Explain the idea and split guests from hosts" },
  { page: "Become a Host", job: "Show the path, the earnings and the requirements" },
  { page: "Host Academy", job: "Teach food safety and hosting, then test it" },
  { page: "Support", job: "Answer common questions and take requests" },
  { page: "Privacy and Terms", job: "Make the rules easy to find before anyone pays" },
  { page: "404", job: "Bring lost visitors back into the site" },
]

const wording = [
  { before: "Taste the neighborhood.", after: "Pull up a chair at a Ghanaian table." },
  { before: "The Premier Foodsharing Marketplace", after: "Dine-in at a host's home" },
  { before: "Hungry neighbors", after: "Guests" },
  { before: "Eaters and cooks", after: "Guests and hosts" },
  { before: "Order and cart", after: "Reserve a seat" },
]

const goals = [
  "Explain home-hosted dining in one scroll.",
  "Send guests and hosts to the right next step.",
  "Build trust before asking anyone to book or apply.",
  "Be clear about food safety, payment and what happens at the table.",
]

const discovery = [
  { area: "Booking", found: "Guests book a seat, and bookings are final because hosts buy fresh ingredients for each one.", change: "Date, price and seats left became core content, so people can decide with confidence." },
  { area: "Food safety", found: "Hosts are responsible for hygiene, are reviewed before approval and work under Ghana's food safety rules.", change: "I gave requirements and the Host Academy a visible place instead of hiding them in the terms." },
  { area: "Allergies", found: "Allergies and dietary needs stay private and are shared only with the host a guest books.", change: "I put allergies inside the reserve step, where the guest actually needs to think about them." },
  { area: "Payments", found: "Payments run through Paystack, with mobile money and card.", change: "Secure payment moved into the hero, because paying a stranger is an early worry." },
  { area: "Privacy", found: "A host's address is shared only with confirmed guests.", change: "The site talks about neighborhoods and distance, and never needs to show a home address." },
  { area: "Version 1", found: "The site said cooks, eaters and orders, while the product had moved to hosts, guests and gatherings.", change: "This became the main problem to solve, and it led directly to the repositioning." },
]

const assumptions = [
  "Trust is the biggest barrier for a first-time guest.",
  "Hosts want to understand earnings before they read the requirements.",
  "Most visitors will arrive on a phone.",
]

const order = [
  { part: "Promise", why: "Say what YenDidii is before anything else." },
  { part: "How it works", why: "Remove the confusion an unfamiliar idea creates." },
  { part: "For guests", why: "Sell the feeling of being welcomed." },
  { part: "For hosts", why: "Give the supply side its own clear moment." },
  { part: "Map", why: "Make the idea feel local and real." },
  { part: "Call to action", why: "Offer one next step to both audiences." },
]

const africanColours = [
  { name: "Terracotta", hex: "#C25327", text: "#FFFFFF", why: "The red earth and clay found across Africa, from village walls to the pots food is cooked in." },
  { name: "Gold", hex: "#FFB300", text: "#3D251E", why: "Warmth, sunlight and celebration, and a colour that runs through Ghanaian kente." },
  { name: "Journey green", hex: "#2F6B54", text: "#FFFFFF", why: "The land and growth. With red and gold, it echoes the pan-African colours on Ghana's flag." },
]

const supportColours = [
  { name: "Deep clay", hex: "#9C3F12", why: "Buttons and emphasis" },
  { name: "Blush", hex: "#F8E4DD", why: "Soft page colour" },
  { name: "Cream", hex: "#FBF5F2", why: "Calm reading surface" },
  { name: "Brown ink", hex: "#3D251E", why: "Text, warmer than black" },
]

const skills = ["Product positioning", "Product discovery", "Information architecture", "User flows", "Wireframing", "Content design", "Landing page design", "Responsive design", "Conversion design", "Visual design", "Front-end build"]
const tools = ["HTML", "CSS", "JavaScript", "Supabase", "Vercel"]
const next = [
  "Test the home page and host path with real guests and hosts in Ghana.",
  "Measure where visitors drop off between the website and the App Store.",
  "Move the design into Figma as a shared system for the website and the app.",
]

const body = "text-[18px] font-light leading-relaxed text-gray-600"
const eyebrow = "text-[12px] font-bold uppercase tracking-[0.2em] text-[#9C3F12]"

function useReveal() {
  const reduce = useReducedMotion()
  return reduce
    ? { initial: false as const, animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, ease: "easeOut" },
      }
}

function Browser({ src, alt, width, height, caption, priority }: { src: string; alt: string; width: number; height: number; caption?: string; priority?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_48px_-24px_rgba(61,37,30,0.4)]">
        <div aria-hidden className="flex h-9 items-center gap-1.5 border-b border-gray-200 bg-[#FBF5F2] px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBD6CC]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBD6CC]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#EBD6CC]" />
        </div>
        <Image src={shot(src)} alt={alt} width={width} height={height} priority={priority} sizes="(max-width: 768px) 100vw, 1000px" className="h-auto w-full" />
      </div>
      {caption ? <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">{caption}</figcaption> : null}
    </figure>
  )
}

function Mobile({ src, alt, height, label }: { src: string; alt: string; height: number; label: string }) {
  return (
    <figure>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.5rem] border-[5px] border-[#3D251E] bg-white shadow-[0_16px_32px_-14px_rgba(61,37,30,0.55)]">
        <Image src={shot(src)} alt={alt} width={390} height={height} sizes="(max-width: 768px) 70vw, 280px" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-center text-sm font-medium text-gray-600">{label}</figcaption>
    </figure>
  )
}

function Chapter({ number, title, intro, children }: { number: string; title: string; intro: string; children: ReactNode }) {
  const reveal = useReveal()
  return (
    <section className="space-y-14 border-t border-gray-100 pt-16">
      <motion.div {...reveal}>
        <p className={`${eyebrow} mb-4`}>Chapter {number}</p>
        <h2 className="mb-6 border-b border-gray-200 pb-4 font-outfit text-[36px] leading-tight md:text-[40px] font-medium tracking-tight text-gray-900">{title}</h2>
        <p className={`${body} max-w-4xl`}>{intro}</p>
      </motion.div>
      {children}
    </section>
  )
}

function Decision({ title, why, children, visual }: { title: string; why: string; children: ReactNode; visual: ReactNode }) {
  const reveal = useReveal()
  return (
    <motion.div {...reveal} className="space-y-6">
      <h3 className="border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900">{title}</h3>
      <p className={`${body} max-w-4xl`}>{children}</p>
      <p className="max-w-4xl border-l-2 border-[#C25327] pl-4 text-[17px] leading-relaxed text-gray-700">
        <span className="font-semibold text-gray-900">Why: </span>
        {why}
      </p>
      {visual}
    </motion.div>
  )
}

export function YenDidiiWebsiteCaseStudy() {
  const reveal = useReveal()
  return (
    <article className="relative overflow-hidden bg-white pb-24 pt-60 md:pt-72">
      <div className="mx-auto w-full max-w-[1248px] px-6 md:px-12">
        <motion.header {...reveal} className="mb-16 mt-10">
          <p className={`${eyebrow} mb-4`}>Web Design · Food Tech</p>
          <h1 className="text-4xl font-light leading-tight text-gray-700 md:text-5xl lg:text-6xl">YenDidii Website</h1>
          <p className="mt-5 max-w-3xl text-xl font-light leading-relaxed text-gray-600 md:text-2xl">
            How I shaped a website that invites people to a stranger&apos;s table, and gives home cooks a clear way to host them.
          </p>
        </motion.header>

        <ProjectFacts facts={facts} />

        <div className="mb-20">
          <Browser priority src="home" width={1440} height={900} alt="YenDidii home page with the headline Pull up a chair at a Ghanaian table and two app screens" />
          <div className="mt-8 flex justify-center">
            <a
              href="https://yendidii.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#9C3F12] px-6 py-3 font-medium text-white transition-colors hover:bg-[#3D251E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25327] focus-visible:ring-offset-2"
            >
              View live site <ArrowUpRight size={18} aria-hidden />
            </a>
          </div>
        </div>


        <motion.section {...reveal} className="mb-24 space-y-6">
          <h2 className="border-b border-gray-200 pb-4 font-outfit text-[36px] leading-tight md:text-[40px] font-medium tracking-tight text-gray-900">Summary</h2>
          <p className={`${body} max-w-4xl`}>
            YenDidii connects guests with home hosts in Ghana for home-cooked dinners. The app is where people book. The website has a different job: it has to explain an unfamiliar idea, earn trust, and move two very different audiences to the right next step.
          </p>
          <p className={`${body} max-w-4xl`}>
            I worked through the positioning and structure, then designed directly in the browser so each decision could be checked at real screen sizes. I designed this site ahead of the iOS release. I haven&apos;t run user testing on it yet, so this case study covers my design reasoning rather than measured results.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-6 md:grid-cols-4">
            {scope.map((s) => (
              <div key={s.label}>
                <p className="font-outfit text-4xl font-medium text-[#9C3F12]">{s.value}</p>
                <p className="mt-1 text-sm text-gray-600">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="space-y-24">
          <Chapter number="01" title="The quest" intro="YenDidii asks for something unusual: walk into a stranger's home, sit at their table and trust the food. A delivery app only has to sell a meal. This website has to make a whole new social habit feel safe, normal and worth trying.">
            <div className="rounded-2xl bg-[#3D251E] p-8 md:p-12">
              <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.2em] text-[#F8E4DD]">The question I designed around</p>
              <p className="max-w-3xl font-outfit text-3xl font-medium leading-snug text-white md:text-4xl">How might we make dinner at a stranger&apos;s home feel like an invitation, not a risk?</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {audiences.map((a) => (
                <div key={a.title} className="rounded-2xl border border-gray-200 bg-[#FBF5F2] p-7">
                  <h3 className="mb-4 font-outfit text-2xl font-medium text-gray-900">{a.title}</h3>
                  <p className="mb-1 text-sm font-semibold text-gray-900">They are asking</p>
                  <p className="mb-5 text-gray-700">{a.question}</p>
                  <p className="mb-1 text-sm font-semibold text-gray-900">So the site gives them</p>
                  <p className="text-gray-700">{a.answer}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900">What the website had to do</h3>
              <ol className="grid gap-6 md:grid-cols-2">
                {goals.map((g, i) => (
                  <li key={g} className="flex gap-4 text-[17px] leading-relaxed text-gray-700">
                    <span className="font-outfit text-xl font-semibold text-[#9C3F12]">{i + 1}</span>
                    {g}
                  </li>
                ))}
              </ol>
            </div>
          </Chapter>

          <Chapter number="02" title="Discovery" intro="I started with how the product really works, because a landing page can only promise what the service delivers. I went through the booking model, payment setup, privacy rules, host standards and the first version of the site, then turned each finding into a design requirement.">
            <div className="space-y-4">
              {discovery.map((d) => (
                <div key={d.area} className="grid gap-4 rounded-2xl border border-gray-200 p-6 md:grid-cols-[150px_1fr_1fr]">
                  <h3 className="font-outfit text-lg font-medium text-[#9C3F12]">{d.area}</h3>
                  <div><p className="mb-1 text-sm font-semibold text-gray-900">What I found</p><p className="leading-relaxed text-gray-700">{d.found}</p></div>
                  <div><p className="mb-1 text-sm font-semibold text-gray-900">What it changed</p><p className="leading-relaxed text-gray-700">{d.change}</p></div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[#EBD6CC] bg-[#FFF1EC] p-7">
              <h3 className="mb-3 font-outfit text-xl font-medium text-gray-900">Assumptions I still need to test</h3>
              <p className="mb-4 text-gray-700">I haven&apos;t interviewed guests or hosts for this website yet, so I treated these as working assumptions rather than findings.</p>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                {assumptions.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          </Chapter>

          <Chapter number="03" title="Positioning" intro="Discovery exposed the biggest problem. The first version described a food marketplace, but the product had become a seat at someone's table. I mapped where YenDidii sat against the ways people already eat, and the open space was clear.">
            <figure>
              <PositioningSketch />
              <figcaption className="mt-3 text-sm leading-relaxed text-gray-500">My positioning sketch, based on my own read of the market rather than measured data.</figcaption>
            </figure>
            <blockquote className="border-l-2 border-[#C25327] pl-6 font-outfit text-2xl font-medium leading-snug text-gray-900">
              For people who want more than a takeaway, YenDidii is a seat at a Ghanaian host&apos;s table, with home cooking and good company included.
            </blockquote>
            <div className="grid gap-6 lg:grid-cols-2">
              <Browser src="v1-home" width={2000} height={1178} alt="Version 1 of the YenDidii home page with the headline Taste the neighborhood, a marketplace badge and an app screen showing a cart and orders" caption="Version 1: a food marketplace, with a cart, orders and dishes marked Cooking Now." />
              <Browser src="home" width={1440} height={900} alt="Redesigned YenDidii home page with the headline Pull up a chair at a Ghanaian table" caption="After: a seat at a table, with the dine-in model stated upfront." />
            </div>
            <div className="overflow-x-auto rounded-2xl border border-gray-200">
              <table className="w-full min-w-[480px] text-left">
                <thead className="bg-[#FBF5F2] text-sm text-gray-900">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Before</th>
                    <th scope="col" className="px-6 py-4 font-semibold">After</th>
                  </tr>
                </thead>
                <tbody>
                  {wording.map((w) => (
                    <tr key={w.before} className="border-t border-gray-200">
                      <td className="px-6 py-4 text-gray-600">{w.before}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{w.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Chapter>

          <Chapter number="04" title="Planning the site" intro="With the position set, I planned what each page was for and how each audience would move through it. Guests can understand the idea from the home page alone. Hosts get a deeper path because they are making a bigger commitment.">
            <ol className="divide-y divide-gray-200 border-y border-gray-200">
              {sitemap.map((s, i) => (
                <li key={s.page} className="grid gap-1 py-5 md:grid-cols-[48px_240px_1fr] md:items-center">
                  <span className="text-sm font-semibold text-[#9C3F12]">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-outfit text-lg font-semibold text-gray-900">{s.page}</span>
                  <span className="text-gray-600">{s.job}</span>
                </li>
              ))}
            </ol>
            <FlowSketch />
            <div>
              <h3 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-2xl font-medium tracking-tight text-gray-900">The order of the home page</h3>
              <ol className="space-y-4">
                {order.map((o, i) => (
                  <li key={o.part} className="grid gap-1 md:grid-cols-[48px_200px_1fr]">
                    <span className="font-semibold text-[#9C3F12]">{i + 1}</span>
                    <span className="font-semibold text-gray-900">{o.part}</span>
                    <span className="text-gray-600">{o.why}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Chapter>

          <Chapter number="05" title="Sketching the layouts" intro="These sketches show the thinking behind each layout: what goes where, what each block has to do and how the page collapses on a phone. I redrew them from the finished pages for this case study, so they explain the structure rather than claim to be original working drawings.">
            <div className="grid gap-6 lg:grid-cols-2">
              <HomeSketch />
              <HostSketch />
            </div>
            <MobileSketch />
          </Chapter>

          <Chapter number="06" title="Designing the key moments" intro="These are the sections where a visitor is most likely to hesitate, and what I did about it.">
            <Decision
              title="Three steps make the idea feel simple"
              why="An unfamiliar service feels risky until people can picture it. Find, reserve and dine is enough to do that."
              visual={<Browser src="how-it-works" width={1440} height={599} alt="How it works section with three steps: find a table, reserve your seat, dine at your host's table" />}
            >
              I placed how it works straight after the hero, before any feature detail, so the model is clear within one scroll.
            </Decision>
            <Decision
              title="One page, two clear audiences"
              why="The shift to a dark section tells a host they have arrived at the part written for them, without sending them to another page first."
              visual={
                <div className="grid gap-6 lg:grid-cols-2">
                  <Browser src="guests" width={1440} height={1127} alt="For Guests section describing the home dining experience" />
                  <Browser src="hosts" width={1440} height={1058} alt="Dark For Hosts section describing Kitchen Mode" />
                </div>
              }
            >
              Guests get a warm, light section about hospitality. Hosts get a dark section about running their kitchen and earning from it.
            </Decision>
            <Decision
              title="The map section answers practical questions"
              why="People deciding where to eat compare food, price and distance. A bento layout lets them scan those answers in any order."
              visual={<Browser src="map" width={1440} height={1233} alt="Bento layout showing the map, gatherings, dish photos, distance and food filters" />}
            >
              Instead of listing map features, I broke the section into the questions a guest actually has: what is nearby, what does it look like, how far is it and does it suit me.
            </Decision>
            <Decision
              title="A calculator makes hosting concrete"
              why="“Earn from your kitchen” is vague. Moving a slider lets a host test the idea against their own prices and time."
              visual={<Browser src="host-calculator" width={1440} height={1062} alt="Earnings calculator with sliders for price per plate and plates sold per week" />}
            >
              Hosts set a price per plate and plates per week, and see an estimated monthly revenue based on four active weeks.
            </Decision>
            <Decision
              title="Requirements come before sign-up"
              why="Food safety is the foundation of trust for both sides. Showing the standard early filters for serious hosts and reassures guests."
              visual={
                <div className="grid gap-6 lg:grid-cols-2">
                  <Browser src="host-requirements" width={1440} height={1350} alt="Host kitchen requirements grouped into four categories" />
                  <Browser src="academy" width={1440} height={1090} alt="YenDidii Academy training portal with progress and five modules" />
                </div>
              }
            >
              I grouped the requirements into four categories, then connected them to a training portal with progress tracking, five modules and a final quiz.
            </Decision>
          </Chapter>

          <Chapter number="07" title="A visual language from the table" intro="I chose these colours because they represent Africa. YenDidii is about Ghanaian food, homes and hospitality, so the brand needed to feel rooted there rather than like a generic food app. I carried the same palette across the app and the website so they read as one brand.">
            <div className="grid gap-4 md:grid-cols-3">
              {africanColours.map((c) => (
                <div key={c.hex} className="overflow-hidden rounded-2xl border border-gray-200">
                  <div className="flex h-40 items-end p-5" style={{ backgroundColor: c.hex, color: c.text }}>
                    <div>
                      <p className="font-outfit text-2xl font-bold">{c.name}</p>
                      <p className="text-sm">{c.hex}</p>
                    </div>
                  </div>
                  <p className="p-5 leading-relaxed text-gray-700">{c.why}</p>
                </div>
              ))}
            </div>
            <p className="max-w-4xl border-l-2 border-[#C25327] pl-4 text-[17px] leading-relaxed text-gray-700">
              <span className="font-semibold text-gray-900">Why: </span>
              Terracotta leads because it is the colour of earth, clay and cooking. Gold and green stay as accents, so the page feels African and warm without looking like a flag.
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {supportColours.map((c) => (
                <div key={c.hex} className="overflow-hidden rounded-xl border border-gray-200">
                  <div className="h-16" style={{ backgroundColor: c.hex }} />
                  <div className="p-3">
                    <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                    <p className="text-sm text-gray-600">{c.hex}</p>
                    <p className="mt-1 text-sm text-gray-600">{c.why}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-gray-200 bg-[#FBF5F2] p-8">
              <p className="mb-2 text-sm font-medium text-gray-600">Plus Jakarta Sans</p>
              <p className="text-4xl font-bold tracking-tight text-[#3D251E] md:text-5xl">Pull up a chair.</p>
              <p className="mt-4 max-w-2xl text-gray-700">One friendly typeface across headings and body keeps the site warm and easy to read.</p>
            </div>
          </Chapter>

          <Chapter number="08" title="Designed for the phone in your hand" intro="Most people will likely meet YenDidii on a phone, so I treated mobile as a layout of its own. Steps stack, the bento becomes a single reading order, and controls stay large enough to use with a thumb.">
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <Mobile src="mobile-home" height={844} label="Home" alt="YenDidii home page on a phone" />
              <Mobile src="mobile-steps" height={1020} label="How it works" alt="Stacked how it works steps on a phone" />
              <Mobile src="mobile-map" height={1824} label="Map section" alt="Map section as a single column on a phone" />
              <Mobile src="mobile-calculator" height={1136} label="Calculator" alt="Earnings calculator on a phone" />
            </div>
          </Chapter>

          <motion.section {...reveal} className="grid gap-12 border-t border-gray-100 pt-16 md:grid-cols-2">
            <div>
              <h2 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-[36px] leading-tight md:text-[40px] font-medium text-gray-900">What I learned</h2>
              <p className={body}>A website can look finished and still describe the wrong product. Rewriting the language changed this design more than any visual update, and it made every later decision easier.</p>
            </div>
            <div>
              <h2 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-[36px] leading-tight md:text-[40px] font-medium text-gray-900">What comes next</h2>
              <ul className="list-disc space-y-3 pl-5 text-[18px] font-light text-gray-600">
                {next.map((n) => <li key={n}>{n}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-2xl font-medium text-gray-900">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => <span key={s} className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700">{s}</span>)}
              </div>
            </div>
            <div>
              <h2 className="mb-5 border-b border-gray-200 pb-3 font-outfit text-2xl font-medium text-gray-900">Tools</h2>
              <div className="flex flex-wrap gap-2">
                {tools.map((t) => <span key={t} className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700">{t}</span>)}
              </div>
            </div>
          </motion.section>
        </div>

        <motion.div {...reveal} className="mt-24 pt-16 text-center">
          <p className="mb-10 text-sm font-bold uppercase tracking-[0.3em] text-gray-500">Next Project</p>
          <Link href="/work/snapciet" className="group inline-flex min-h-11 flex-wrap items-center justify-center gap-5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-4">
            <span className="text-5xl font-bold tracking-tighter text-gray-700 transition-colors group-hover:text-[#9C3F12] md:text-7xl">Snapciet</span>
            <ArrowRight className="h-8 w-8 text-gray-500 transition-transform group-hover:translate-x-1 group-hover:text-[#9C3F12]" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </article>
  )
}
