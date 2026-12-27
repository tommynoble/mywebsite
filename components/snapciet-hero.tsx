"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Pause, Play } from "lucide-react"

const SCENE_MS = 3800
const scenes = [
  { src: "dashboard-v2", alt: "Snapciet dashboard with receipt upload, spending chart and recent receipts" },
  { src: "receipts", alt: "Receipts page with search, filters and a list of categorized receipts" },
  { src: "expenses", alt: "Expenses page with total spending and top merchants" },
  { src: "tax", alt: "Tax calculator with filters and a tax summary" },
]

export function SnapcietHero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = !paused && !reduce && inView

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % scenes.length), SCENE_MS)
    return () => clearTimeout(timer)
  }, [playing, index])

  return (
    <div ref={ref} role="group" aria-label="Animated walkthrough of the Snapciet app, shown with sample data" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#D444EF] via-[#AF3AEB] to-[#581C87] p-5 shadow-[0_32px_64px_-15px_rgba(88,28,135,0.5)] md:p-12">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl border border-white/30 bg-[#581C87] shadow-[0_30px_60px_-16px_rgba(0,0,0,0.6)]">
        <div aria-hidden className="flex h-7 items-center gap-1.5 bg-white/15 px-3">
          <span className="h-2 w-2 rounded-full bg-white/60" /><span className="h-2 w-2 rounded-full bg-white/60" /><span className="h-2 w-2 rounded-full bg-white/60" />
        </div>
        <div className="relative aspect-[16/10] w-full">
          {scenes.map((s, i) => (
            <motion.div key={s.src} aria-hidden={i !== index} initial={false} animate={{ opacity: i === index ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.5 }} className="absolute inset-0">
              <Image src={`/images/snapciet/${s.src}.jpg`} alt={i === index ? s.alt : ""} fill loading="eager" sizes="(max-width: 1100px) 92vw, 1000px" className="object-cover object-top" />
            </motion.div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"} className="motion-reduce:hidden absolute bottom-1 right-1 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:bottom-3 md:right-3">
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </div>
  )
}
