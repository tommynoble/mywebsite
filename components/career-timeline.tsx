"use client"

import { useEffect, useRef, type ReactNode } from "react"
import styles from "./journey-section.module.css"

export function CareerTimeline({ children }: { children: ReactNode }) {
  const timeline = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = timeline.current
    if (!root) return
    const entries = Array.from(root.querySelectorAll("article"))
    let frame = 0
    function draw() {
      frame = 0
      const cursor = window.innerHeight * 0.55
      const bounds = entries.map(entry => entry.getBoundingClientRect())
      const offset = window.matchMedia("(max-width: 880px)").matches ? 10 : 20
      entries.forEach((entry, i) => {
        const { top, height } = bounds[i]
        const distance = cursor - top - offset
        entry.style.setProperty("--progress", String(Math.min(1, Math.max(0, distance / height))))
        entry.toggleAttribute("data-reached", distance >= 0)
      })
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(root)
    draw()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return <section ref={timeline} className={styles.history} aria-label="Work experience">{children}</section>
}
