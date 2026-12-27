"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { Pause, Play } from "lucide-react"

const SCENE_MS = 4600
const SCREEN_W = 390
const SCREEN_H = 844

const scenes = [
  { src: "coach-home", h: 1479, scroll: 0, tap: [195, 166], alt: "Coach home with the Upload match action" },
  { src: "upload-queue", h: 1177, scroll: 0, tap: [115, 421], alt: "Upload queue paused to save mobile data" },
  { src: "review-clips", h: 969, scroll: 125, tap: [257, 713], alt: "Coach reviewing AI clips before publishing" },
  { src: "consent", h: 1143, scroll: 299, tap: [195, 677], alt: "Parent approving what scouts can see" },
  { src: "scout-search", h: 2339, scroll: 0, tap: [160, 801], alt: "Scout search results for a left-footed winger" },
  { src: "contact-academy", h: 1176, scroll: 332, tap: [195, 722], alt: "Scout message addressed to the academy head coach" },
]

export function ScoutCamHero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const playing = !paused && !reduce && inView
  const current = scenes[index]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % scenes.length), SCENE_MS)
    return () => clearTimeout(timer)
  }, [playing, index])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      role="group"
      aria-label="Animated walkthrough of the Scout Cam app"
      className="relative mb-24 flex justify-center overflow-hidden rounded-3xl bg-[#0B0F0D] px-6 py-10 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.25)] md:py-14"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,241,53,0.14),transparent_55%)]" />
      <svg aria-hidden viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-[0.18]">
        <g fill="none" stroke="#C6F135" strokeWidth="1.5">
          <rect x="40" y="40" width="1120" height="680" />
          <line x1="600" y1="40" x2="600" y2="720" />
          <circle cx="600" cy="380" r="230" />
          <circle cx="600" cy="380" r="5" fill="#C6F135" />
          <rect x="40" y="170" width="190" height="420" />
          <rect x="40" y="280" width="70" height="200" />
          <rect x="970" y="170" width="190" height="420" />
          <rect x="1090" y="280" width="70" height="200" />
          <path d="M230 300a90 90 0 0 1 0 160" />
          <path d="M970 300a90 90 0 0 0 0 160" />
        </g>
      </svg>

      <div className="relative z-10 w-[250px] rounded-[2rem] border-[6px] border-[#222B26] bg-[#0B0F0D] shadow-[0_30px_60px_-16px_rgba(0,0,0,0.85)] md:w-[300px]">
        <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[1.6rem]">
          {scenes.map((s, i) => {
            const active = i === index
            const offset = reduce || !active ? 0 : -(s.scroll / s.h) * 100
            return (
              <motion.div
                key={s.src}
                aria-hidden={!active}
                initial={false}
                animate={{ opacity: active ? 1 : 0, x: active || reduce ? 0 : i < index ? -28 : 28 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <motion.div
                  initial={false}
                  animate={{ y: `${offset}%` }}
                  transition={active && !reduce ? { delay: 0.7, duration: 1.3, ease: [0.4, 0, 0.2, 1] } : { duration: 0 }}
                >
                  <Image
                    src={`/images/scout-cam/hero/${s.src}.jpg`}
                    alt={active ? s.alt : ""}
                    width={SCREEN_W}
                    height={s.h}
                    loading="eager"
                    sizes="300px"
                    className="h-auto w-full"
                  />
                </motion.div>
              </motion.div>
            )
          })}

          {playing ? (
            <motion.span
              key={`tap-${index}`}
              aria-hidden
              initial={{ opacity: 0, scale: 1.5 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [1.5, 1, 0.85, 1.7] }}
              transition={{ delay: 2.5, duration: 1, times: [0, 0.3, 0.5, 1] }}
              style={{ left: `${(current.tap[0] / SCREEN_W) * 100}%`, top: `${(current.tap[1] / SCREEN_H) * 100}%` }}
              className="pointer-events-none absolute z-20 -ml-5 -mt-5 h-10 w-10 rounded-full border-2 border-white bg-white/40"
            />
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play animation" : "Pause animation"}
        className="motion-reduce:hidden absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full text-[#94A39A] transition-colors hover:bg-[#1A221E] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
      >
        {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
      </button>
    </motion.div>
  )
}
