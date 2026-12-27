"use client"

import { FigmaViewer } from "./figma-viewer"
import Image from "next/image"
import Link from "next/link"
import { useState, type ReactNode } from "react"
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react"
import { ProjectFacts } from "./project-facts"

const base = "/images/culdaet/"
const live = "https://www.culdaetaudio.com/"
const label = "text-xs font-semibold uppercase tracking-[0.17em] text-teal-800"
const body = "max-w-3xl text-lg leading-relaxed text-slate-700"
const action = "inline-flex min-h-11 items-center gap-2 font-semibold text-teal-800 underline underline-offset-4"
const panel = "rounded-3xl bg-[#15191f] p-4 text-white md:p-10"
const rider = "figma-rider.png"

function Chapter({n,title,copy,children}:{n:string,title:string,copy:string,children:ReactNode}) {
  return <section className="mt-20 border-t border-slate-200 pt-8 md:mt-28">
    <p className={label}>{n}</p>
    <h2 className="my-5 max-w-4xl font-outfit text-3xl font-medium leading-tight tracking-tight md:text-[42px]">{title}</h2>
    <p className={body}>{copy}</p>
    <div className="mt-9">{children}</div>
  </section>
}
function Header({web=false}:{web?:boolean}) {
  return <>
    <header className="mb-8">
      <p className={label}>Culdaet Audio · {web?"Product discovery":"Audio software"}</p>
      <h1 className="mt-4 font-outfit text-5xl font-medium tracking-tight md:text-7xl">{web?"Culdaet Audio website":"Voc Ryder"}</h1>
      <p className="mt-5 max-w-3xl text-xl font-light leading-relaxed text-slate-700 md:text-2xl">{web?"A producer knows the quiet words keep disappearing. How do we help them choose among six plug-ins when they don’t know what any of them are called?":"I designed a vocal leveling plug-in that shows recording engineers exactly when it changes the volume, how far it moves and how to take back control."}</p>
      <a className={action+" mt-5"} href={web?live:live+"plugins/rider"}>{web?"Visit the live website":"View the released plug-in"}<ArrowUpRight size={17} aria-hidden/></a>
    </header>
    <ProjectFacts facts={(web?[["Role","Design contributor"],["Platform","Responsive web"],["Design scope","Home + 6 product pages"],["Status","Live"]]:[["Role","Product designer"],["Platform","macOS · AU / VST3"],["Design tool","Figma"],["Status","Released"]]).map(([label,value])=>({label,value}))}/>
  </>
}
function Original({file,caption}:{file:string,caption:string}) {
  return <a className={action+" text-sm"} href={base+file} target="_blank" rel="noreferrer"><Maximize2 size={15} aria-hidden/>{caption}</a>
}
function Notes({items}:{items:string[][]}) {
  return <div className="grid gap-7 md:grid-cols-3">{items.map(([title,copy])=><div key={title} className="border-l-2 border-teal-600 pl-5"><h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="leading-relaxed text-slate-700">{copy}</p></div>)}</div>
}
const zones=[
  {name:"Ride lane",box:[3.7,26,72,34],title:"See a phrase in context",copy:"The bars show the voice. The dashed lines mark the target, and the orange trace below shows the correction. Aligning the two plots in time lets an engineer connect a quiet word to the lift that followed."},
  {name:"Detect",box:[5,62,35,31],title:"Choose how closely to follow",copy:"Target sets where the vocal should sit. Range caps the correction. Speed sets how quickly it responds. I placed these three controls together so an engineer can change the response without losing sight of the phrase."},
  {name:"Protect",box:[40,62,34,31],title:"Keep a breath from becoming a word",copy:"The same lift that brings back a soft syllable can pull room noise and breathing forward. Floor sets a lower boundary. Breath and Esses give the engineer separate control over two sounds that a level meter alone can’t distinguish."},
  {name:"Live gain",box:[77.6,26,19,63],title:"Read the correction at a glance",copy:"In this frame, +2.4 dB is the current lift. The fader’s position shows direction relative to zero, while the signed number gives the precise amount. The target stays in the graph, so the two values have different homes."},
  {name:"Modes",box:[77,5,20,20],title:"Separate a mode from a continuous value",copy:"Music accounts for the backing track. Lookahead anticipates changes. Write Auto sends movements to the workstation for editing. The words ON and OFF remain visible alongside color, especially important before writing an automation pass."}
]
function Inspector(){
  const [active,set]=useState(0)
  const z=zones[active]
  const [x,y,w,h]=z.box
  return <>
    <div className={panel}>
      <div className="relative mx-auto max-w-[1026px] overflow-hidden rounded-xl">
        <Image unoptimized src={base+rider} alt="Original Voc Ryder Figma frame showing the ride lane, six knobs, three switches and a vertical gain fader" width={1026} height={548} className="w-full"/>
        <div aria-hidden className="pointer-events-none absolute rounded-lg border-2 border-amber-300 shadow-[0_0_0_1200px_rgba(0,0,0,.48)] motion-safe:transition-all" style={{left:x+"%",top:y+"%",width:w+"%",height:h+"%"}}/>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Inspect the plug-in controls">{zones.map(({name},i)=><button key={name} aria-pressed={active===i} onClick={()=>set(i)} className={"min-h-11 rounded-full border px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white "+(active===i?"border-amber-300 bg-amber-300 text-slate-950":"border-slate-500 hover:bg-white/10")}>{name}</button>)}</div>
      <div aria-live="polite" className="mt-7 max-w-3xl md:min-h-[136px]"><h3 className="mb-2 text-2xl font-medium">{z.title}</h3><p className="leading-relaxed text-slate-200">{z.copy}</p></div>
    </div>
    <Original file={rider} caption="Open the unmarked Figma export"/>
    <FigmaViewer frame="rider"/>
  </>
}
function RangeDemo(){
  const [limit,set]=useState(3)
  const values=[-4,2,6,-2,4,-5,1]
  return <div className={panel}>
    <p className="text-xs font-medium uppercase tracking-widest text-amber-300">Illustrative example · Seven words</p>
    <div className="my-7 flex items-center justify-between gap-4"><label htmlFor="range-limit" className="text-lg">Maximum correction</label><output className="text-2xl tabular-nums" htmlFor="range-limit">±{limit} dB</output></div>
    <input id="range-limit" type="range" min="0" max="6" step="1" value={limit} aria-valuetext={limit+" decibels in either direction"} onChange={e=>set(Number(e.target.value))} className="h-9 w-full accent-amber-300"/>
    <div className="relative my-6 grid h-44 grid-cols-7 border-y border-slate-600">
      <div className="absolute inset-x-0 top-1/2 border-t border-slate-500"/>
      {values.map((v,i)=>{const amount=Math.min(Math.abs(v),limit);return <div key={i} className="relative flex justify-center">
        <div className="absolute w-2/3 max-w-12 rounded-sm border border-slate-400" style={{[v>0?"bottom":"top"]:"50%",height:Math.abs(v)*7+"%"}}/>
        <div className="absolute w-2/3 max-w-12 rounded-sm bg-amber-300 motion-safe:transition-all" style={{[v>0?"bottom":"top"]:"50%",height:amount*7+"%"}}/>
      </div>})}
    </div>
    <p className="text-sm leading-relaxed text-slate-300">Outlines show the proposed changes. Gold shows the allowed correction. Bars above the line lift a word and bars below it lower one.</p>
    <p className="mt-4 font-medium" aria-live="polite">The third word needs +6 dB. With this limit, it gets +{limit} dB.</p>
  </div>
}
function Next({href,name}:{href:string,name:string}){
  return <div className="mt-24 border-t border-slate-200 pt-12"><p className={label}>Next project</p><Link className="mt-3 inline-flex items-center gap-4 font-outfit text-4xl font-medium hover:text-teal-800 md:text-6xl" href={href}>{name}<ArrowRight aria-hidden/></Link></div>
}
const wrap="mx-auto max-w-[1248px] px-6 pb-24 pt-64 text-slate-900 md:px-12 md:pt-80"
export function CuldaetAudio(){
  return <article className={wrap}>
    <Header/>
    <figure><div className="rounded-3xl bg-gradient-to-br from-[#424953] to-[#101318] p-3 md:p-14"><Image unoptimized priority width={1026} height={548} className="mx-auto w-full max-w-[1026px] rounded-xl shadow-2xl" src={base+rider} alt="Voc Ryder desktop plug-in as designed in Figma"/></div><figcaption className="mt-4 text-sm text-slate-600">Original Figma design · 1026 × 548 · Culdaet Audio</figcaption></figure>
    <Chapter n="01 / The session" title="A quiet word and a quiet breath need different treatment" copy="Imagine a singer dropping to a whisper at the end of a verse. Raising the whole passage also raises the breath before the chorus. An engineer can draw volume changes word by word, but each new take means repeating that work.">
      <Notes items={[["What to automate","Follow the vocal level through the take, so the engineer can concentrate on the performance."],["What to expose","Make every correction visible against the original phrase. An engineer can then tell whether the software reacted too late or moved too far."],["What to leave editable","Keep final judgment with the engineer. Write the changes to the digital audio workstation so a single word can still be adjusted."]]}/>
    </Chapter>
    <Chapter n="02 / Interface anatomy" title="One window, five places to look" copy="I gave the history of the performance the most space. The settings sit beneath it, and a separate fader shows what is happening right now. Select a group to see how it supports a different decision."><Inspector/></Chapter>
    <Chapter n="03 / Interaction design" title="How much correction is too much?" copy="The target describes the desired level. Range answers a different question. How much freedom should the plug-in have to get there? I built this visual example for the case study so you can explore the distinction using sample values.">
      <RangeDemo/>
      <p className={body+" mt-6"}>A narrow range preserves more of the original dynamics but can leave a word too quiet. A wider range gives the software more authority. Keeping Range beside Target makes that trade-off available during playback.</p>
    </Chapter>
    <Chapter n="04 / Visual design" title="A shared language for studio tools" copy="The two frames below show the evolution of Booth, a sibling plug-in in the same suite. The early design groups each task inside its own panel. The later one gives related controls a common surface and uses rings of light to show knob positions.">
      <div className="grid gap-7 md:grid-cols-2">{[["old.png","Booth · Early flat design"],["current.png","Booth · Current design"]].map(([file,title])=><figure key={file}><Image unoptimized src={base+file} width={1200} height={760} alt={title} className="rounded-xl"/><figcaption className="mt-4 font-semibold">{title}</figcaption><Original file={file} caption="Inspect frame"/></figure>)}</div>
      <p className={body+" mt-6"}>On Voc Ryder, cyan rings group the detection controls and amber marks the protection controls. The labels and dividing lines carry the same distinction. The textured surface gives the suite a hardware feel, but the smaller labels need a careful contrast check at reduced window sizes.</p>
    </Chapter>
    <Chapter n="05 / Release and review" title="What shipped and what I’d test next" copy="Culdaet offers Voc Ryder as a macOS plug-in. My role was the interface design. The next test I’d run would focus on whether engineers can predict what the plug-in will do before they commit a take.">
      <Notes items={[["Read the meters","Ask an engineer to explain the difference between the target and +2.4 dB. Watch which display they consult first."],["Control the lift","Ask them to preserve a soft phrase without raising breaths. Record the first control they reach for and any reversals."],["Commit safely","Ask them to identify whether Write Auto is armed and edit one move in the workstation. Check for unintended writes."]]}/>
      <Link className={action+" mt-8"} href="/work/culdaet-website">Explore the separate website case study <ArrowRight size={18} aria-hidden/></Link>
    </Chapter>
    <Next href="/work/scout-cam" name="Scout Cam"/>
  </article>
}

const pages=[
  {name:"Homepage",file:"home.png",height:4699,parts:[
    ["Opening",0,"The first screen pairs the editing problem with Booth. It gives people two paths, a trial for those ready to start and a comparison for those still evaluating."],
    ["Comparison",13,"A familiar knob connects the untouched take and the processed result. The same interaction returns on the detail page."],
    ["Catalog",25,"Each card repeats a screenshot, product name, task, price and actions. A producer can compare the tools without learning a new layout on every card."],
    ["Pricing",73,"Single products, a vocal bundle and the complete suite sit together. The highlighted middle option needs a clear explanation of what the additional cost buys."]
  ]},
  {name:"Product page",file:"product.png",height:5248,parts:[
    ["Opening",0,"The product name, price and trial sit alongside the interface. Numbered callouts connect features to the controls a producer will use."],
    ["Setup",13,"Three panels explain the order of work. Set the target, protect breaths, then write changes into the recording session."],
    ["Controls",35,"The page isolates the graph, knobs and switches. Each detail gets enough room for a short explanation of what it changes."],
    ["Compatibility",69,"Format, operating system, host and license information sit together before the closing invitation to try the product."]
  ]}
]
function PageExplorer(){
  const [page,choose]=useState(0)
  const [part,select]=useState(0)
  const p=pages[page],spot=p.parts[part]
  const toggle=(on:boolean)=>"min-h-11 rounded-full px-4 py-2 text-sm font-medium "+(on?"bg-teal-800 text-white":"bg-slate-100 hover:bg-slate-200")
  return <div>
    <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Website frame">{pages.map((v,i)=><button key={v.name} onClick={()=>{choose(i);select(0)}} aria-pressed={page===i} className={toggle(page===i)}>{v.name}</button>)}</div>
    <div className="overflow-hidden rounded-2xl border border-slate-300 bg-[#36373b]">
      <div className="flex items-center gap-2 bg-slate-100 px-4 py-3 text-xs text-slate-700"><span aria-hidden>● ● ●</span><span className="ml-3">Figma / {p.name} · 1440 px</span></div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image unoptimized key={p.file} src={base+p.file} alt={p.name+" Figma design, "+spot[0]} width={1080} height={p.height} className="absolute left-0 top-0 h-auto w-full max-w-none motion-safe:transition-transform motion-safe:duration-500" style={{transform:"translateY(-"+spot[1]+"%)"}}/>
      </div>
    </div>
    <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Inspect page sections">{p.parts.map(([name],i)=><button key={name} onClick={()=>select(i)} aria-pressed={part===i} className={toggle(part===i)}>{name}</button>)}</div>
    <p className={body} aria-live="polite">{spot[2]}</p>
    <Original file={p.file} caption="Open the complete page design"/>
    <FigmaViewer frame={page===0?"home":"product"}/>
  </div>
}
const tasks=[
  ["Clean up a take","Booth","booth","Capture the recording and bring a cleaned take back into the session."],
  ["Even out quiet words","Voc Ryder","rider","Control the vocal level while retaining editable fader movements."],
  ["Build a complete chain","Studio+","studio","Adjust several stages of vocal processing in the same window."],
  ["Find a harsh frequency","Culdaet EQ","culdaet-eq","Find the frequency responsible for a harsh or boxy sound."],
  ["Shape a buried voice","Vocal Chain","vocal-chain","Adjust clarity, warmth, presence and air."],
  ["Add space to a vocal","Echo Space","echo-space","Set delays and ambience in time with the session."]
]
function Finder(){
  const [index,pick]=useState(1)
  const [,name,slug,desc]=tasks[index]
  return <div className={panel}>
    <p className="mb-6 text-sm text-amber-300">Interactive map · One plug-in per task</p>
    <div className="grid items-center gap-8 md:grid-cols-2">
      <div className="grid gap-2">{tasks.map(([task],i)=><button key={task} aria-pressed={i===index} onClick={()=>pick(i)} className={"flex min-h-12 items-center justify-between rounded-xl border px-4 py-3 text-left "+(index===i?"border-amber-300 bg-amber-300 text-slate-950":"border-slate-600 hover:bg-slate-700")}>{task}<ArrowRight size={16} aria-hidden/></button>)}</div>
      <div aria-live="polite">
        <Image className="mb-5 aspect-[16/9] w-full object-contain" src={base+slug+".webp"} width={640} height={405} alt={name+" plug-in interface"}/>
        <h3 className="mb-2 text-3xl font-medium">{name}</h3><p className="leading-relaxed text-slate-200">{desc}</p>
        <a href={live+"plugins/"+slug} className="mt-4 inline-flex min-h-11 items-center gap-2 text-amber-300 underline underline-offset-4">See {name} <ArrowUpRight size={16} aria-hidden/></a>
      </div>
    </div>
  </div>
}
export function CuldaetWebsite(){
  return <article className={wrap}>
    <Header web/>
    <figure>
      <div className="overflow-hidden rounded-3xl bg-[#393a3d]"><div className="aspect-[16/9] overflow-hidden"><Image priority unoptimized src={base+"home.png"} width={1080} height={4699} className="h-auto w-full" alt="Original Culdaet Audio homepage with the Booth interface, a free trial and a comparison option"/></div></div>
      <figcaption className="mt-4 text-sm text-slate-600">Homepage concept · Original desktop design in Figma</figcaption>
    </figure>
    <Chapter n="01 / My role" title="Designing the path into the product" copy="I designed the plug-in interfaces and helped create the Culdaet Audio website. On the site, the same controls had a different job. They had to explain the product to someone who had never installed it.">
      <Notes items={[["A producer with a problem","Start with what takes too long in a session. Connect that task to a short list of tools."],["An engineer comparing tools","Show the panel, explain what each control changes and make it possible to hear the same take before and after processing."],["A returning visitor","Keep a direct route to trials and support in the navigation so someone who knows the product can skip the tour."]]}/>
    </Chapter>
    <Chapter n="02 / Information architecture" title="Two page types carry most of the explanation" copy="The homepage helps people choose a product. Each detail page helps them decide whether to try it. The Figma file has one homepage and six product layouts. Switch between the two examples below, then select a section to inspect its role.">
      <PageExplorer/>
      <p className="mt-4 text-sm text-slate-600">The original website frame uses the name Vocal Rider. The released plug-in is called Voc Ryder.</p>
    </Chapter>
    <Chapter n="03 / Product discovery" title="Start with the task a producer recognizes" copy="The live guide asks what takes the most time, then how much of the session the visitor wants handled. Choosing level adjustments and a single fix leads to Voc Ryder. This simplified map shows the single-product route for each task.">
      <Finder/>
      <p className={body+" mt-7"}>The trade-off is an extra decision before a recommendation. The full catalog stays available for people who already know what they want. Someone exploring a bundle can compare the broader options separately.</p>
    </Chapter>
    <Chapter n="04 / From Figma to the live site" title="The first screen changed its focus" copy="The original frame leads with the Booth interface. On the live homepage, studio photography puts the recording session first. The panel makes the software tangible. The photograph gives a new visitor a faster way to recognize the setting, but leaves more work for the product cards.">
      <div className="grid gap-6 md:grid-cols-2">
        <figure><div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#393a3d]"><Image unoptimized src={base+"home.png"} width={1080} height={4699} alt="Booth interface in the original homepage design" className="w-full"/></div><figcaption className="mt-3 font-medium">Figma · Product-led opening</figcaption></figure>
        <figure><Image src={base+"live-hero.webp"} width={1280} height={800} className="aspect-[16/10] w-full rounded-xl object-cover" alt="Engineer working with a singer in a recording booth"/><figcaption className="mt-3 font-medium">Live site · Opening photograph</figcaption></figure>
      </div>
      <p className={body+" mt-8"}>The comparison control connects both approaches. The knob looks familiar to someone who mixes audio. The two labeled endpoints also give a first-time visitor a direct choice. Matching loudness helps listeners judge the effect without favoring the louder version.</p>
      <a className={action+" mt-3"} href={live+"#demo"}>Visit the live comparison <ArrowUpRight size={16} aria-hidden/></a>
    </Chapter>
    <Chapter n="05 / Evaluation plan" title="Can someone choose the right trial?" copy="The site is live. I’d evaluate the path from a specific recording problem to a compatible download with three tasks. These are proposed checks for the next iteration.">
      <Notes items={[["Find the tool","Give a producer a quiet vocal and no product name. Observe their first click, time to a relevant product and whether they backtrack."],["Explain the effect","Ask what changes between the raw and processed take. Check whether a keyboard user can choose both endpoints and identify the current selection."],["Check compatibility","Ask an engineer to confirm host, format and operating system before starting a trial. Record missed requirements separately from download clicks."]]}/>
      <Link href="/work/culdaet-audio" className={action+" mt-8"}>Read the Voc Ryder interface study <ArrowRight size={17} aria-hidden/></Link>
    </Chapter>
    <Next href="/work/scout-cam" name="Scout Cam"/>
  </article>
}
