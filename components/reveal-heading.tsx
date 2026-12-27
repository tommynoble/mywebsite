"use client"

import { useEffect, useRef } from "react"
import styles from "./about-section.module.css"

export function RevealHeading({ children }: { children: string }) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const element = heading.current
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return

    const section = element.closest("section")
    if (!section) return

    // Observe paragraphs separately so stacked mobile copy waits for its turn.
    const copy = Array.from(
      section.querySelectorAll<HTMLElement>("p, a"),
    ).slice(1)
    const targets = [element, ...copy]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.12) continue
          const target = entry.target as HTMLElement
          target.dataset.revealed = "true"
          observer.unobserve(target)
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0.12 },
    )

    targets.forEach((target) => {
      target.dataset.revealed = "false"
      observer.observe(target)
    })
    return () => {
      observer.disconnect()
      targets.forEach((target) => delete target.dataset.revealed)
    }
  }, [])

  return (
    <h2 ref={heading} className={styles.reveal} aria-label={children}>
      <span aria-hidden="true">
        {Array.from(children, (letter, i) =>
          letter === " " ? (
            " "
          ) : (
            <span key={i} style={{ animationDelay: `${i * 24}ms` }}>{letter}</span>
          ),
        )}
      </span>
    </h2>
  )
}
