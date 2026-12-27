"use client"

import { useRef, useEffect, useState, type ReactNode } from "react"
import { Plus_Jakarta_Sans } from "next/font/google"
import styles from "./yendidii-web.module.css"
import { siteIcons } from "./yendidii-site-icons"
import Image from "next/image"
import Link from "next/link"
import { Play, ZoomIn, X, ArrowRight, ArrowUpRight } from "lucide-react"
import { ProjectFacts } from "@/components/project-facts"
import { HomeSketch, HostSketch, MobileSketch } from "@/components/yendidii-sketches"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] })
const design = "S3aSGaoNuHHIVsPFn8PPUM/Yendidii-Site"
const figma = "https://www.figma.com/design/" + design + "?node-id=0-1"
const shot = (name: string) => `/images/yendidii-website/${name}.jpg`

const body = "text-[18px] leading-relaxed text-[#67493F]"
const eyebrow = "text-[12px] font-bold uppercase tracking-[0.2em] text-[#9C3F12]"

const screens = [
  ["index", "Home", "I led with a shared table and showed what guests can book before asking them to download the app."],
  ["become-cook", "Become a host", "I put the earnings estimate and hosting requirements in one place so cooks can weigh the commitment."],
  ["cook-training", "Host Academy", "I split training into five modules and kept progress visible as hosts move through the course."],
  ["support", "Support", "I gave guests and hosts a place to ask for help outside the app."],
  ["privacy-policy", "Privacy policy", "I used short sections to make specific data practices easier to find."],
  ["terms", "Terms of service", "I kept the legal pages consistent so readers can move between them without relearning the layout."],
  ["404", "Page not found", "I gave visitors two ways forward when a link breaks. They can return home or reach support."],
  ["admin", "Admin sign-in", "Only the sign-in screen is shown here. The admin workspace stays private."],
]

function DesignViewer() {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState("desktop")
  useEffect(() => { if (window.matchMedia("(max-width: 650px)").matches) setMode("mobile") }, [])
  const [file, name, note] = screens[index]
  const mobile = mode === "mobile"
  const width = mobile ? 390 : 1440
  const height = mobile
    ? [8156,11188,3277,2501,7372,5262,1798,972][index]
    : [5758,6842,1569,1996,4987,3607,1305,1028][index]
  return (
    <section id="designs" className={styles.viewer+" "+jakarta.className} aria-labelledby="design-title">
      <p className={eyebrow}>06 / 08 pages · 16 layouts</p>
      <h2 id="design-title">Explore the website</h2>
      <p className={body}>Scroll inside each design to see the full page, or open the Figma file to inspect the layers and prototype flows.</p>
      <div className={styles.controls}>
        <select aria-label="Website page" value={index} disabled={mode === "figma"} onChange={e => setIndex(Number(e.target.value))}>
          {screens.map(([id, title], i) => <option key={id} value={i}>0{i+1} / {title}</option>)}
        </select>
        <div role="group" aria-label="Preview format">
          {["Desktop","Mobile","Figma"].map(label => <button key={label} type="button" aria-pressed={mode===label.toLowerCase()} onClick={()=>setMode(label.toLowerCase())}>{label}</button>)}
        </div>
      </div>
      <div className={styles.stage} data-mode={mode}>
        {mode==="figma" ? <iframe title="YenDidii website design file" allowFullScreen src={"https://embed.figma.com/design/"+design+"?node-id=0-1&embed-host=thomasboyeasante"} /> :
          <div className={styles.scroll} key={file+mode} tabIndex={0} role="region" aria-label={name+" full page design"}>
            <Image src={shot("layouts/" + file + width)} alt={name + " page of the YenDidii website"} width={width} height={height} unoptimized />
          </div>}
      </div>
      <div className={styles.caption}>
        <p aria-live="polite">{mode==="figma" ? "Choose Present in Figma to explore the desktop and mobile flows. If access is restricted, switch back to the local layouts." : note}</p>
        <a href={figma} target="_blank" rel="noreferrer">Open in Figma <ArrowUpRight size={17} aria-hidden /></a>
      </div>
    </section>
  )
}

const sections = [
  ["story", "Icons & cards"],
  ["prototype", "Prototyping"],
  ["foundations", "Foundations"],
  ["components", "Components"],
  ["wireframes", "Wireframes"],
  ["designs", "Explore the website"],
  ["handoff", "Handoff"],
]

const boards = [
  ["Colour & type", "2-15"],
  ["Components & states", "2-67"],
  ["Responsive layout", "2-109"],
  ["Accessibility checks", "2-137"],
]

const action = "inline-flex items-center justify-center gap-2 rounded-full bg-[#963b17] px-5 py-3 text-sm font-semibold text-white hover:bg-[#752d12]"
const link = "inline-flex items-center gap-1 py-3 text-sm font-semibold text-teal-800 hover:underline"
const copy = "max-w-[730px] text-lg leading-relaxed text-slate-600"
const label = "text-xs uppercase font-bold tracking-[.15em] text-[#963b17]"

function Chapter({ index, title, intro, children }: { index: number; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={sections[index][0]} className="scroll-mt-32 border-t border-slate-200 py-14 md:py-20">
      <p className={label}>0{index + 1} / {sections[index][1]}</p>
      <h2 className="mb-4 mt-3 text-3xl font-semibold tracking-tight md:text-[42px] md:leading-tight">{title}</h2>
      <p className={copy + " mb-8"}>{intro}</p>
      {children}
    </section>
  )
}

function Live({ node, title, prototype = false }: { node: string; title: string; prototype?: boolean }) {
  const [open, setOpen] = useState(false)
  const path = (prototype ? "/proto/" : "/design/") + design + "?node-id=" + node +
    (prototype ? "&page-id=0%3A1&starting-point-node-id=" + node.replace("-", "%3A") + "&scaling=scale-down&content-scaling=fixed" : "")
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" className={action} aria-expanded={open} onClick={() => setOpen(!open)}>
          {!open && <Play size={15} aria-hidden />}
          {open ? "Close preview" : prototype ? "Play prototype" : "Load live design"}
        </button>
        <a href={"https://www.figma.com" + path} target="_blank" rel="noreferrer" className={link}>
          {prototype ? "Open full screen" : title + " in Figma"} <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      {open && <iframe title={"YenDidii · " + title} allowFullScreen className="mt-4 h-[min(78vh,820px)] w-full rounded-2xl border bg-stone-100"
        src={"https://embed.figma.com" + path + "&embed-host=thomasboyeasante&viewport-controls=true"} />}
    </div>
  )
}

const palette = [
  [
    "Ink",
    "#3D251E"
  ],
  [
    "Body",
    "#7A5C53"
  ],
  [
    "Cream",
    "#FBF5F2"
  ],
  [
    "White",
    "#FFFFFF"
  ],
  [
    "Blush",
    "#F8E4DD"
  ],
  [
    "Brand",
    "#C25327"
  ],
  [
    "Action",
    "#9C3F12"
  ],
  [
    "Green",
    "#2F6B54"
  ],
  [
    "Mint",
    "#E6F3EC"
  ],
  [
    "Line",
    "#EBD6CC"
  ],
  [
    "Yellow",
    "#FFB300"
  ],
  [
    "Soft",
    "#FFF1EC"
  ]
]
const specimens = [
  [
    "Pull up a chair at a Ghanaian table.",
    "Display   /   52.8 px"
  ],
  [
    "A welcoming home dining experience.",
    "Section   /   36.8 px"
  ],
  [
    "Find a gathering near you, reserve a seat, and eat at the host’s table.",
    "Body   /   18 px"
  ],
  [
    "Download App",
    "Label   /   14.4 px"
  ]
]
const variants = [
  [
    [
      "Default",
      "Contact support"
    ],
    [
      "Hover",
      "Contact support"
    ],
    [
      "Pressed",
      "Contact support"
    ],
    [
      "Focus",
      "Contact support"
    ],
    [
      "Loading",
      "Sending…"
    ],
    [
      "Disabled",
      "Contact support"
    ]
  ],
  [
    [
      "Default",
      "Email address"
    ],
    [
      "Focus",
      "Email address"
    ],
    [
      "Filled",
      "guest@example.com"
    ],
    [
      "Error",
      "guest@"
    ],
    [
      "Disabled",
      "Email address"
    ]
  ]
]
const checks = [
  [
    [
      "≥ 1500 px",
      "Wide desktop",
      "Check the outer margins and the distance between the headline and the paired app screens."
    ],
    [
      "969–1100 px",
      "Compact desktop",
      "Keep the navigation in one row. Check the logo, full link labels and download button for collisions."
    ],
    [
      "≤ 968 px",
      "Menu & layout",
      "Switch to the compact navigation with a 44 px menu target. Allow 80 px above anchor destinations."
    ],
    [
      "≤ 576 px",
      "Phone",
      "Stack the hero actions. Keep their reading order and let labels wrap before shrinking text."
    ],
    [
      "≤ 380 px",
      "Small phone",
      "Check at 320 and 375 px. Verify that long words, form errors and device images stay inside the viewport."
    ],
    [
      "Landscape",
      "Short screens",
      "Test at 480 px height and below. All menu links and the close control must remain reachable."
    ]
  ],
  [
    [
      "Contrast",
      "Normal text",
      "Use Action on White for small labels. Brand on Cream falls below 4.5 to 1. Check gradients at their lightest point."
    ],
    [
      "Keyboard",
      "Navigation order",
      "Tab through the logo, menu, page actions, then footer. Escape closes an open menu and returns focus to its trigger."
    ],
    [
      "Focus",
      "Visible indicator",
      "Use a 3 px green outline with a light gap on cream. On dark surfaces use a white outline. Check sticky headers."
    ],
    [
      "Forms",
      "Error recovery",
      "Keep visible labels. Associate errors with their fields, focus the first invalid input and announce submission status."
    ],
    [
      "Screen reader",
      "Page structure",
      "Use one h1 and ordered headings. Describe meaningful app images and hide decorative icons. Test with VoiceOver."
    ],
    [
      "Motion & reflow",
      "Reduced motion",
      "Show content immediately with reduced motion. Test zoom to 400% and confirm reading order at 320 CSS px."
    ]
  ]
]
const descriptions = [
  "The website palette and type scale.",
  "Reusable variants for handoff. Focus, loading and validation examples are proposed behaviour.",
  "Reference widths are 1440 and 390 px. Check the intermediate layouts in the browser.",
  "Review targets for implementation and QA. These checks still need to be run on the live site."
]

function BoardContent({ index }: { index: number }) {
  if (index === 0) return <>
    <div className={styles.swatches}>
      {palette.map(([title, hex]) => <div key={title}>
        <div style={{backgroundColor: hex}} />
        <strong>{title}</strong><small>{hex}</small>
      </div>)}
    </div>
    {specimens.map(([phrase, size]) => <div className={styles.sample} key={size}>
      <span>{phrase}</span><small>{size}</small>
    </div>)}
  </>
  if (index === 1) return <div className={styles.families}>
    {["Primary button", "Email field"].map((title, i) => (
      <div key={title}>
        <h4>{title}</h4>
        <dl>{variants[i].map(([state, value]) => (
          <div key={state} data-state={state}>
            <dt>{state}</dt>
            <dd><span>{value}</span>{state === "Error" && <small>Enter a complete email address.</small>}</dd>
          </div>
        ))}</dl>
      </div>
    ))}
  </div>
  return <dl className={styles.rules}>
    {checks[index-2].map(([topic, title, detail]) => <div key={topic}>
      <dt>{topic}</dt><dd><strong>{title}</strong><span>{detail}</span></dd>
    </div>)}
  </dl>
}

function Guide({ index }: { index: number }) {
  const [name, node] = boards[index]
  const dialog = useRef<HTMLDialogElement>(null)
  const src = "/images/yendidii-website/guide-" + node.slice(2) + ".png"
  return (
    <div className="min-w-0">
      <section id={"guide-"+index} aria-labelledby={"heading-"+index} className={styles.board+" "+jakarta.className}>
        <div className={styles.meta}><span>YENDIDII　/　WEBSITE</span><span>0{index+1}　/　04</span></div>
        <h3 id={"heading-"+index}>{name}</h3>
        <p>{descriptions[index]}</p>
        <BoardContent index={index} />
      </section>
      <div className="flex flex-wrap items-center justify-between gap-x-4 pt-2">
        <button type="button" className={link} onClick={() => dialog.current?.showModal()} aria-label={"Enlarge " + name}>
          <ZoomIn size={18} aria-hidden /> Enlarge board
        </button>
        <a href={"https://www.figma.com/design/"+design+"?node-id="+node} className={link} target="_blank" rel="noreferrer">{name} in Figma <ArrowUpRight size={16} aria-hidden /></a>
      </div>
      <dialog ref={dialog} aria-label={name} className="m-auto w-[94vw] max-w-[1440px] rounded-2xl backdrop:bg-black/70">
        <div className="flex items-center justify-between px-5 py-2 font-semibold">
          {name}<button type="button" aria-label="Close design" className="p-3" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        <div className="max-h-[76vh] overflow-auto" tabIndex={0} role="region" aria-label={"Scroll " + name}>
          <Image src={src} width={1440} height={1020} unoptimized className="min-w-[1050px]" alt={name} />
        </div>
      </dialog>
    </div>
  )
}

const iconGroups = [
  ["Booking", "1-66", "Find a table", "Reserve a seat", "Dine together"],
  ["Guests", "1-108", "Dine in", "Hospitality", "Community"],
  ["Hosts", "1-164", "Dashboard", "Schedule", "Switch roles"],
  ["Map", "1-219", "Location", "Dish photo", "Distance"],
]

const examples = [
  ["Find a table", "Browse gatherings near you on the home screen or the map, with real photos, dates and prices."],
  ["Reserve your seat", "Choose your seats, tell the host about any allergies, and pay securely with mobile money or card."],
  ["Dine at your host’s table", "Arrive at the time shown and enjoy a home-cooked meal with your host and fellow guests."],
  ["Dine in at the host’s home", "Every gathering shows its date, time and how many seats are left."],
  ["Traditional hospitality", "Discover Ghanaian dishes like jollof, fufu with light soup, and banku with tilapia."],
  ["Community", "Meet the people preparing your food and support a local home cook."],
  ["Kitchen dashboard", "Monitor your active sessions, orders and total revenue."],
  ["Flexible scheduling", "Start cooking sessions when you’re ready and switch your status to open or closed."],
  ["Switch roles", "Use one account to move between guest and host modes."],
  ["Gatherings near you", "See upcoming gatherings in your area, with the date, time and seats left."],
  ["See the dish before you tap", "Every map pin shows the real food photo and its price."],
  ["How far is it?", "Distances show right on each gathering, so you know how long the trip is."],
]

const categories = ["All", "Rice Dishes", "Soups & Stews", "Grills & Kebabs", "Seafood", "Pastries", "Vegan"]

function WebsiteElements() {
  const [selected, select] = useState(9)
  const card = useRef<HTMLDivElement>(null)
  function preview(id: number) {
    select(id)
    if (window.matchMedia("(max-width: 960px)").matches) {
      requestAnimationFrame(() => card.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }))
    }
  }
  const [category, setCategory] = useState(0)
  const [group, node] = iconGroups[Math.floor(selected / 3)]
  const [title, detail] = examples[selected]
  return (
    <div className={jakarta.className}>
      <div className={styles.library}>
        <div>
          <h3>Website icons</h3>
          <p>Choose an icon to see it in a card.</p>
          {iconGroups.map(([name, , ...items], row) => (
            <div key={name} className={styles.iconRow} role="group" aria-label={name}>
              <strong>{name}</strong>
              {items.map((item, col) => {
                const id = 3 * row + col
                return (
                  <button key={item} type="button" onClick={() => preview(id)} aria-pressed={selected === id}>
                    {siteIcons[id]}{item}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <div className={styles.cardStage}>
          <div ref={card} className={styles.card} data-host={group === "Hosts"} aria-live="polite" aria-atomic="true">
            <div className={styles.cardHead}>
              <span>{siteIcons[selected]}</span>
              <small>{group}　/　0{selected % 3 + 1}</small>
            </div>
            <h4>{title}</h4>
            <p>{detail}</p>
            {selected === 9 && <div className={styles.badges}>{["₵45","₵60","₵70","₵200"].map(price => <span key={price}>{price}</span>)}</div>}
            {selected === 11 && <div className={styles.badges}><em>850 m</em><em>2.4 km</em></div>}
          </div>
          <a className={link} href={"https://www.figma.com/design/"+design+"?node-id="+node} target="_blank" rel="noreferrer">
            View {group.toLowerCase()} section in Figma <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
      </div>
      <div className={styles.filters}>
        <h3>Filter by what you crave</h3>
        <p>I kept the food icons from the app and paired each one with a name. Try selecting a category to see how it stands out against the dark background.</p>
        <div role="group" aria-label="Food category preview">
          {categories.map((name,i) => (
            <button type="button" key={name} aria-pressed={category===i} onClick={()=>setCategory(i)}>
              {siteIcons[12+i]}{name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Prototype() {
  const [active, setActive] = useState(0)
  const flows = [
    ["Desktop", "2-165", "Select Explore Features to jump to the guest section. Scroll to the map to see how someone can find a gathering nearby."],
    ["Mobile", "2-587", "Open the menu and choose Become a Host. From there, launch the Host Academy to see how a cook starts training."],
  ]
  const [title, node, task] = flows[active]
  return (
    <div>
      <div className="grid items-center gap-7 md:grid-cols-[4fr_6fr]">
        <div>
          {flows.map(([name], i) => (
            <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
              className={"flex w-full items-center gap-4 rounded-xl p-4 text-left font-medium " + (i === active ? "bg-[#3d251e] text-white" : "hover:bg-orange-50")}>
              <span className="font-mono text-sm">0{i+1}</span>{name}
            </button>
          ))}
          <p className="mt-6 leading-relaxed text-slate-700" aria-live="polite">{task}</p>
          <p className="mt-3 text-sm text-slate-600">Figma may ask you to sign in. You can also <a href="#designs" className="underline">browse all 16 layouts here</a>.</p>
        </div>
        <div className="rounded-3xl bg-[#f8e4dd] p-4 md:p-7">
          {active === 0 ? <Image src={shot("home")} alt="Desktop prototype starting screen" width={1440} height={900} className="rounded-xl shadow-lg" /> :
            <div className="grid grid-cols-3 gap-3">
              {["index","become-cook","cook-training"].map((file,i) => <div key={file} className="aspect-[390/844] overflow-hidden rounded-xl shadow-md">
                <Image src={shot("layouts/"+file+"390")} alt={screens[i][1]} width={390} height={[8156,11188,3277][i]} unoptimized />
              </div>)}
            </div>}
        </div>
      </div>
      <Live key={node} node={node} title={title} prototype />
    </div>
  )
}

export function YenDidiiWebsiteCaseStudy() {
  const [sketch, setSketch] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const Sketch = [HomeSketch, HostSketch, MobileSketch][sketch]
  return (
    <article className="mx-auto max-w-[1248px] px-6 pb-24 pt-48 text-slate-900 md:px-12 md:pt-56">
      <header className="mb-10 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className={label}>Website · Shared dining in Ghana</p>
          <h1 className="mt-4 text-6xl font-semibold tracking-tighter md:text-8xl">YenDidii<br />Website</h1>
          <p className="my-6 max-w-xl text-xl leading-relaxed text-slate-700">
            After I helped design the <Link className="underline underline-offset-4" href="/work/yendidi">YenDidii iOS app</Link>, the team asked me to build the public website for their App Store submission. I started in Figma with a question. What would I want to know before sitting down at a stranger’s table?
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className={action} href="#prototype"><Play size={16} aria-hidden />Try the prototype</a>
            <a className={link} href="#designs">Explore the website ↓</a>
            <a className={link} href="https://yendidii.com/" target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16}/></a>
          </div>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-[#fcebe4] to-[#e1ae99] p-[6%]">
          <div className={styles.cover}>
            <div><small aria-hidden="true">yendidii.com</small>
              <Image src={shot("home")} width={1440} height={900} priority alt="YenDidii homepage on desktop" sizes="(max-width: 1023px) 90vw, 530px" />
            </div>
            <Image src={shot("mobile-home")} width={390} height={844} priority alt="Mobile homepage with stacked actions" sizes="150px" />
          </div>
        </div>
      </header>
      <ProjectFacts facts={[
        { label:"My role", value:"Web designer & developer" },
        { label:"Timeline", value:"May – November 2026" },
        { label:"Design", value:"Figma · Desktop & mobile" },
        { label:"Development", value:"HTML, CSS & JavaScript" },
      ]} />
      <nav aria-label="Case study sections" className="mb-10 flex flex-wrap gap-x-6">
        {sections.map(([id,name]) => <a key={id} href={"#"+id} className={link}>{name} ↓</a>)}
      </nav>
      <Chapter index={0} title="Icons, cards and food filters" intro="I carried the app’s visual language onto the website. A compass helps guests find a table, a calendar marks the host’s schedule, and a map pin sits beside the prices people compare.">
        <WebsiteElements />
      </Chapter>
      <Chapter index={1} title="Walk through the guest and host paths" intro="I linked the screens in Figma so I could follow the journey from the homepage to a specific task. Choose a starting point, then press Play prototype.">
        <Prototype />
      </Chapter>
      <Chapter index={2} title="Carrying the app’s identity onto the web" intro="I kept the app’s terracotta and cream so the website would feel familiar when someone opened the app. For smaller button labels, I paired white type with a deeper clay.">
        <Guide index={0} />
      </Chapter>
      <Chapter index={3} title="What happens when someone asks for help?" intro="I used the support form to work through the small moments that a finished screen can hide. Someone typing an address needs different feedback from someone waiting for a reply.">
        <Guide index={1} />
      </Chapter>
      <Chapter index={4} title="Planning the page before adding detail" intro="I used the homepage to explain a shared meal, then gave potential hosts their own page for earnings, requirements and training. On mobile, I had to choose which action came first.">
        <div className="grid items-start gap-6 md:grid-cols-[2fr_3fr] md:gap-12">
          <div>
            <div className="flex flex-wrap gap-2 md:grid">
              {["Home","Become a host","Mobile"].map((name,i)=>
                <button key={name} type="button" aria-pressed={i===sketch}
                  className={"rounded-xl px-4 py-3 text-left text-sm font-semibold "+(i===sketch?"bg-[#3d251e] text-white":"bg-stone-50 hover:bg-orange-50")}
                  onClick={()=>{setSketch(i); setExpanded(false)}}>{name}</button>)}
            </div>
            <p className="mt-5 leading-relaxed text-slate-600" aria-live="polite">{[
              "I placed the three booking steps before the guest and host sections so visitors could picture a meal before choosing a path.",
              "I put the earnings calculator above the requirements so cooks could estimate a dinner’s return before starting training.",
              "I stacked the phone layouts in reading order and kept the main action above the app previews."
            ][sketch]}</p>
          </div>
          <div className={"mx-auto w-full min-w-0 "+(sketch===2?"max-w-[610px]":"max-w-[410px]")}>
            <div key={String(expanded)} className={expanded ? styles.expandedSketch : styles.compactSketch}><Sketch /></div>
            <button type="button" className={link} aria-pressed={expanded} onClick={()=>setExpanded(!expanded)}>
              <ZoomIn size={16} aria-hidden />{expanded ? "Fit sketch" : "Enlarge sketch"}
            </button>
          </div>
        </div>
      </Chapter>
      <DesignViewer />
      <Chapter index={6} title="From Figma to the browser" intro="I built the site in HTML, CSS and JavaScript. The desktop and mobile frames gave me two reference points. I also needed to decide how the layout should behave between them.">
        <div className="grid gap-10">
          <Guide index={2} />
          <Guide index={3} />
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div><h3 className="text-xl font-semibold">What stayed with me</h3><p className={copy+" mt-3"}>“Order” suggests dinner will come to you. “Reserve a seat” tells you someone is expecting you at their table. That distinction shaped both the app and the website.</p><Link className={link} href="/work/yendidi">Read the app case study <ArrowRight size={16}/></Link></div>
          <div className="rounded-2xl bg-stone-50 p-5"><h3 className={label}>Figma file index</h3>
            {[...boards,["Desktop screens","1-2"],["Mobile screens","1-424"]].map(([name,id],i)=><a key={id} className="flex items-center justify-between border-b py-3 text-sm font-medium hover:underline" target="_blank" rel="noreferrer" href={"https://www.figma.com/design/"+design+"?node-id="+id}>0{i+1}　{name}<ArrowUpRight size={16}/></a>)}
          </div>
        </div>
      </Chapter>
      <div className="flex items-center justify-between gap-6 border-t pt-8">
        <Link className={link} href="/work/snapciet">Next project · Snapciet <ArrowRight size={18}/></Link>
        <a className={link} href="#prototype">Back to prototype ↑</a>
      </div>
    </article>
  )
}
