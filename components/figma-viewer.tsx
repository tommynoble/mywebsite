"use client"

import { useState } from "react"
import { Figma } from "lucide-react"

const frames = {
  rider: ["Voc Ryder", "2048-579"],
  home: ["Culdaet Audio homepage", "2077-146"],
  product: ["Voc Ryder product page", "2100-2278"]
} as const

export function FigmaViewer({frame}: {frame: keyof typeof frames}) {
  const [open, setOpen] = useState(false)
  const [name, node] = frames[frame]
  const target = "/design/5j3VKfACMQqFpmt964dc5m/PLUGIN-BUILDER?node-id=" + node
  return (
    <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50" aria-label={name + " design file"}>
      <div className="flex flex-wrap items-center justify-between gap-4 p-5 md:p-7">
        <div className="max-w-lg">
          <h3 className="flex items-center gap-2 font-semibold text-slate-950"><Figma size={19} aria-hidden />{name} in Figma</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">Pan and zoom to explore the details. File access may be required.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
          <button type="button" aria-expanded={open} aria-controls="live-design" className="min-h-11 rounded-full bg-teal-800 px-5 py-3 text-white hover:bg-teal-900" onClick={() => setOpen(!open)}>
            {open ? "Close preview" : "Load live design"}
          </button>
        </div>
      </div>
      <div id="live-design" hidden={!open}>
        {open && <iframe key={node} title={name + " interactive Figma design"} src={"https://embed.figma.com" + target + "&embed-host=thomasboyeasante&viewport-controls=true&footer=false"} allowFullScreen className="block h-[clamp(400px,70vh,820px)] w-full border-0 border-t border-slate-200 bg-white" />}
      </div>
    </section>
  )
}
