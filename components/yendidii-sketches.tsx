"use client"

import { useId, type ReactNode } from "react"
import { Caveat } from "next/font/google"

const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] })

const INK = "#3D251E"
const CLAY = "#C25327"
const FILL = "#EBD6CC"

export function Sheet({ label, width, height, minWidth, children }: { label: string; width: number; height: number; minWidth?: number; children: ReactNode }) {
  const raw = useId().replace(/:/g, "")
  const arrow = `arrow-${raw}`
  return (
    <div
      tabIndex={minWidth ? 0 : undefined}
      role={minWidth ? "region" : undefined}
      aria-label={minWidth ? `${label}. Scroll sideways to see all of it.` : undefined}
      className="overflow-x-auto rounded-2xl border border-[#EBD6CC] bg-[#FDF9F1] bg-[linear-gradient(#F3E9DA_1px,transparent_1px),linear-gradient(90deg,#F3E9DA_1px,transparent_1px)] bg-[size:24px_24px] p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25327] md:p-6"
    >
      <svg role="img" aria-label={label} viewBox={`0 0 ${width} ${height}`} style={minWidth ? { minWidth } : undefined} className={`${hand.className} h-auto w-full`}>
        <defs>
          <marker id={arrow} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M1 1 L9 5 L1 9" fill="none" stroke={CLAY} strokeWidth="1.6" strokeLinecap="round" />
          </marker>
        </defs>
        <g style={{ ["--arrow" as string]: `url(#${arrow})` }}>{children}</g>
      </svg>
    </div>
  )
}

export function Box({ x, y, w, h, fill = "none", r = 6, stroke = INK }: { x: number; y: number; w: number; h: number; fill?: string; r?: number; stroke?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth="2" />
}

export function Line({ x1, y1, x2, y2, color = INK, arrow, dash }: { x1: number; y1: number; x2: number; y2: number; color?: string; arrow?: boolean; dash?: boolean }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray={dash ? "7 7" : undefined} style={{ markerEnd: arrow ? "var(--arrow)" : undefined }} />
}

export function Say({ x, y, children, size = 22, color = INK, anchor = "start", bold }: { x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 500}>{children}</text>
}

export function Scribble({ x, y, w, rows = 2, gap = 12 }: { x: number; y: number; w: number; rows?: number; gap?: number }) {
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => (
        <line key={i} x1={x} y1={y + i * gap} x2={x + (i === rows - 1 ? w * 0.65 : w)} y2={y + i * gap} stroke={INK} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      ))}
    </g>
  )
}

export function Photo({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} fill={FILL} />
      <Line x1={x} y1={y} x2={x + w} y2={y + h} color="#A08A81" />
      <Line x1={x + w} y1={y} x2={x} y2={y + h} color="#A08A81" />
    </g>
  )
}

export function PositioningSketch() {
  return (
    <Sheet width={820} height={560} minWidth={620} label="Positioning map. The first version sat near takeaway and marketplaces. The redesign moves YenDidii to a shared meal in someone's home, a space delivery apps and restaurants do not occupy.">
      <Line x1={410} y1={40} x2={410} y2={520} />
      <Line x1={70} y1={280} x2={750} y2={280} />
      <Say x={410} y={28} anchor="middle" bold>Commercial space</Say>
      <Say x={410} y={548} anchor="middle" bold>Someone&apos;s home</Say>
      <Say x={62} y={272} bold>Just the food</Say>
      <Say x={758} y={272} anchor="end" bold>The whole experience</Say>
      <ellipse cx={205} cy={125} rx={92} ry={36} fill="none" stroke={INK} strokeWidth="2" />
      <Say x={205} y={132} anchor="middle">Delivery apps</Say>
      <ellipse cx={230} cy={210} rx={92} ry={32} fill="none" stroke={INK} strokeWidth="2" />
      <Say x={230} y={217} anchor="middle">Street food</Say>
      <ellipse cx={590} cy={135} rx={92} ry={36} fill="none" stroke={INK} strokeWidth="2" />
      <Say x={590} y={142} anchor="middle">Restaurants</Say>
      <ellipse cx={205} cy={395} rx={118} ry={48} fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeDasharray="7 7" />
      <Say x={205} y={388} anchor="middle" bold>Version 1</Say>
      <Say x={205} y={414} anchor="middle" size={20}>home food marketplace</Say>
      <ellipse cx={600} cy={420} rx={135} ry={58} fill="#FFF1EC" stroke={CLAY} strokeWidth="3" />
      <Say x={600} y={412} anchor="middle" color={CLAY} size={27} bold>YenDidii now</Say>
      <Say x={600} y={440} anchor="middle" color={CLAY} size={21}>a seat at a host&apos;s table</Say>
      <Line x1={328} y1={400} x2={458} y2={414} color={CLAY} arrow />
      <Say x={392} y={382} anchor="middle" color={CLAY} size={21}>the shift</Say>
    </Sheet>
  )
}

const guestPath = ["Lands on home", "Gets the idea", "Sees real tables", "Gets the app"]
const hostPath = ["Lands on home", "For Hosts", "Estimates income", "Checks rules", "Trains", "Applies in app"]

function Path({ steps, y, title, step }: { steps: string[]; y: number; title: string; step: number }) {
  return (
    <g>
      <Say x={20} y={y + 36} size={28} color={CLAY} bold>{title}</Say>
      {steps.map((s, i) => {
        const x = 115 + i * step
        return (
          <g key={s}>
            <Box x={x} y={y} w={step - 34} h={58} fill="#FFFFFF" />
            <Say x={x + (step - 34) / 2} y={y + 36} anchor="middle" size={18}>{s}</Say>
            {i < steps.length - 1 ? <Line x1={x + step - 32} y1={y + 29} x2={x + step - 4} y2={y + 29} color={CLAY} arrow /> : null}
          </g>
        )
      })}
    </g>
  )
}

export function FlowSketch() {
  return (
    <Sheet width={1000} height={290} minWidth={760} label="Two visitor paths. A guest goes from home to understanding the idea, seeing real tables and getting the app. A host goes from home to the host section, estimates income, checks the rules, trains and applies in the app.">
      <Say x={20} y={30} size={25} bold>Guests need a short path. Hosts are making a bigger decision.</Say>
      <Path title="Guest" steps={guestPath} y={65} step={147} />
      <Path title="Host" steps={hostPath} y={180} step={147} />
      <Say x={720} y={103} size={21} color={CLAY}>4 steps, one page</Say>
    </Sheet>
  )
}

export function HomeSketch() {
  return (
    <Sheet width={560} height={930} label="Layout sketch of the home page: navigation, promise and phones, three steps, guests, a dark host section, a map bento and a final call to action.">
      <Say x={16} y={28} size={27} bold>Home page</Say>
      <Box x={16} y={44} w={380} h={32} />
      <Say x={28} y={67} size={19}>logo</Say>
      <Scribble x={205} y={60} w={100} rows={1} />
      <Box x={335} y={50} w={50} h={20} fill={CLAY} stroke={CLAY} r={10} />
      <Box x={16} y={84} w={380} h={190} />
      <Say x={32} y={125} size={27} bold>Pull up a chair</Say>
      <Scribble x={32} y={150} w={150} rows={3} />
      <Box x={32} y={205} w={72} h={26} fill={CLAY} stroke={CLAY} r={13} />
      <Box x={112} y={205} w={72} h={26} r={13} />
      <Box x={240} y={100} w={62} h={148} r={12} />
      <Box x={300} y={115} w={62} h={148} r={12} fill="#FFFFFF" />
      <Box x={16} y={282} w={380} h={108} />
      {[0, 1, 2].map((i) => (
        <g key={i}><Box x={32 + i * 118} y={304} w={104} h={68} fill="#FFFFFF" /><Say x={84 + i * 118} y={346} anchor="middle" size={27} bold>{i + 1}</Say></g>
      ))}
      <Box x={16} y={398} w={380} h={150} />
      <Say x={32} y={432} bold>For guests</Say>
      <Scribble x={32} y={454} w={170} rows={4} />
      <Box x={260} y={414} w={64} h={120} r={12} />
      <Box x={16} y={556} w={380} h={150} fill={INK} />
      <Say x={230} y={590} color="#FFFFFF" bold>For hosts</Say>
      <Box x={40} y={572} w={64} h={120} r={12} stroke="#FFFFFF" />
      <Box x={16} y={714} w={380} h={150} />
      <Photo x={30} y={728} w={112} h={122} />
      <Box x={154} y={728} w={228} h={52} />
      <Box x={154} y={790} w={108} h={60} />
      <Box x={274} y={790} w={108} h={60} />
      <Box x={16} y={872} w={380} h={46} fill={CLAY} stroke={CLAY} />
      <Say x={206} y={902} anchor="middle" color="#FFFFFF" bold>Pull up a chair?</Say>
      <Say x={410} y={160} size={21} color={CLAY}>Say what it is</Say>
      <Say x={410} y={184} size={21} color={CLAY}>in one line</Say>
      <Say x={410} y={330} size={21} color={CLAY}>Answer &quot;how?&quot;</Say>
      <Say x={410} y={354} size={21} color={CLAY}>right away</Say>
      <Say x={410} y={470} size={21} color={CLAY}>Warm, social</Say>
      <Say x={410} y={625} size={21} color={CLAY}>Dark = you&apos;ve</Say>
      <Say x={410} y={649} size={21} color={CLAY}>reached hosts</Say>
      <Say x={410} y={785} size={21} color={CLAY}>Food, price,</Say>
      <Say x={410} y={809} size={21} color={CLAY}>distance</Say>
    </Sheet>
  )
}

export function HostSketch() {
  return (
    <Sheet width={560} height={930} label="Layout sketch of the Become a Host page: promise, four-step path, earnings calculator, requirements, curriculum and a call to action.">
      <Say x={16} y={28} size={27} bold>Become a Host</Say>
      <Box x={16} y={44} w={380} h={150} fill={INK} />
      <Say x={34} y={90} color="#FFFFFF" size={27} bold>Host from home</Say>
      <Box x={34} y={130} w={84} h={28} fill={CLAY} stroke={CLAY} r={14} />
      <Photo x={250} y={60} w={126} h={118} />
      <Box x={16} y={202} w={380} h={105} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><Box x={28 + i * 91} y={224} w={82} h={62} fill="#FFFFFF" /><Say x={69 + i * 91} y={263} anchor="middle" size={25} bold>{i + 1}</Say></g>
      ))}
      <Box x={16} y={315} w={380} h={170} fill="#FFF1EC" stroke={CLAY} />
      <Say x={34} y={350} bold>Price per plate</Say>
      <Line x1={34} y1={370} x2={224} y2={370} /><circle cx={100} cy={370} r={8} fill={CLAY} />
      <Say x={34} y={415} bold>Plates per week</Say>
      <Line x1={34} y1={435} x2={224} y2={435} /><circle cx={140} cy={435} r={8} fill={CLAY} />
      <Box x={250} y={335} w={128} h={130} fill={INK} />
      <Say x={314} y={410} anchor="middle" size={32} color="#FFFFFF" bold>GH₵ ?</Say>
      <Box x={16} y={493} w={380} h={170} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}><Box x={32 + (i % 2) * 178} y={510 + Math.floor(i / 2) * 72} w={168} h={62} fill="#FFFFFF" /><Scribble x={44 + (i % 2) * 178} y={530 + Math.floor(i / 2) * 72} w={132} rows={3} gap={10} /></g>
      ))}
      <Box x={16} y={671} w={380} h={190} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}><circle cx={48} cy={700 + i * 33} r={12} fill="#FFFFFF" stroke={INK} strokeWidth="2" /><Say x={48} y={707 + i * 33} anchor="middle" size={19}>{i + 1}</Say><Scribble x={74} y={701 + i * 33} w={280} rows={1} /></g>
      ))}
      <Box x={16} y={869} w={380} h={46} fill={CLAY} stroke={CLAY} />
      <Say x={206} y={899} anchor="middle" color="#FFFFFF" bold>Open your kitchen</Say>
      <Say x={410} y={112} size={21} color={CLAY}>Sell the</Say>
      <Say x={410} y={136} size={21} color={CLAY}>possibility</Say>
      <Say x={410} y={250} size={21} color={CLAY}>Show the</Say>
      <Say x={410} y={274} size={21} color={CLAY}>whole path</Say>
      <Say x={410} y={390} size={21} color={CLAY}>Make income</Say>
      <Say x={410} y={414} size={21} color={CLAY}>feel personal</Say>
      <Say x={410} y={570} size={21} color={CLAY}>Be upfront</Say>
      <Say x={410} y={594} size={21} color={CLAY}>about standards</Say>
      <Say x={410} y={760} size={21} color={CLAY}>Training is</Say>
      <Say x={410} y={784} size={21} color={CLAY}>part of trust</Say>
    </Sheet>
  )
}

export function MobileSketch() {
  const columns = [
    { title: "Hero", blocks: ["Promise", "Chips", "Get started", "Phones"] },
    { title: "Steps", blocks: ["1 Find", "2 Reserve", "3 Dine"] },
    { title: "Map", blocks: ["Map", "Nearby", "Dish photo", "Distance", "Filters"] },
  ]
  return (
    <Sheet width={760} height={430} minWidth={560} label="Mobile layout sketch. The hero, steps and map bento each stack into a single column.">
      <Say x={20} y={32} size={27} bold>On a phone, everything becomes one reading order</Say>
      {columns.map((c, i) => {
        const x = 40 + i * 245
        const h = 300 / c.blocks.length
        return (
          <g key={c.title}>
            <Box x={x} y={56} w={190} h={350} r={22} fill="#FFFFFF" />
            <Say x={x + 95} y={85} anchor="middle" color={CLAY} bold>{c.title}</Say>
            {c.blocks.map((b, j) => (
              <g key={b}>
                <Box x={x + 16} y={98 + j * h} w={158} h={h - 9} fill={j === 0 ? FILL : "none"} />
                <Say x={x + 95} y={98 + j * h + h / 2 + 3} anchor="middle" size={20}>{b}</Say>
              </g>
            ))}
          </g>
        )
      })}
    </Sheet>
  )
}
