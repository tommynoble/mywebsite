"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { guestStart, hostStart, prototypePath } from "@/lib/yendidii"
import { X, ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import { ProjectBackdrop } from "./project-backdrop"
import styles from "./hero-section.module.css"

const projects = [
  {
    title: "YenDidii",
    slug: "yendidi",
    category: "iOS · Shared dining in Ghana",
    text: "I designed and built a dining app for guests and hosts in Ghana. Guests can get to know a host, reserve a seat and find their way to the table.",
    phones: ["yendidii-figma/G-01.png", "yendidii-figma/H-01.png"],
    background: "linear-gradient(135deg,#fcebe4,#e1ae99)",
  },
  {
    title: "Voc Ryder",
    slug: "culdaet-audio",
    category: "Audio plug-in · Culdaet Audio",
    text: "I designed a vocal plug-in that lets engineers see how automation changes a performance and adjust the gain as they listen.",
    image: "culdaet/figma-rider.png",
    background:
      "radial-gradient(ellipse at 55% 95%,#617187,#222d3d 70%,#151c27)",
  },
  {
    title: "Scout Cam",
    slug: "scout-cam",
    category: "Mobile prototype · Football scouting",
    text: "I designed a way for young players to share match highlights with scouts while giving families control over who can see them.",
    phones: ["scout-cam/player-profile.png", "scout-cam/review-clips.png"],
    background: "linear-gradient(135deg,#effacb,#b4d657)",
  },
  {
    title: "Culdaet Audio",
    slug: "culdaet-website",
    category: "Website · Music production",
    text: "I designed the path from a recording problem to the right plug-in, helping producers compare tools and hear what each one does.",
    image: "culdaet/home.png",
    background: "linear-gradient(135deg,#f5efe8,#c0aca0)",
  },
]

function DiningPhone({ file, active, host }: { file: string; active: boolean; host: boolean }) {
  const viewport = useRef<HTMLSpanElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const label = host ? "Host dashboard" : "Discover & book"
  const path = prototypePath(host ? hostStart : guestStart)

  useEffect(() => {
    const screen = viewport.current
    if (!screen || !active || open || host) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return

    const start = performance.now()
    let frame: number
    const stop = () => cancelAnimationFrame(frame)
    const scroll = (now: number) => {
      const elapsed = (now - start) % 8500
      const progress = Math.min(1, Math.max(0, (elapsed - 1350) / 2750),
        Math.max(0, (7800 - elapsed) / 2600))
      screen.scrollTop = (screen.scrollHeight - screen.clientHeight) * (1 - Math.cos(progress * Math.PI)) / 2
      frame = requestAnimationFrame(scroll)
    }
    frame = requestAnimationFrame(scroll)
    screen.addEventListener("wheel", stop, { passive: true })
    screen.addEventListener("pointerdown", stop)
    motion.addEventListener("change", stop)
    return () => {
      stop()
      screen.removeEventListener("wheel", stop)
      screen.removeEventListener("pointerdown", stop)
      motion.removeEventListener("change", stop)
    }
  }, [active, host, open])

  const image = (
    <Image src={"/images/" + file} alt="" width={402} height={host ? 911 : 1300}
      priority sizes="(max-width: 900px) 38vw, 220px" className="block w-full" />
  )
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Try YenDidii prototype · ${label}`}
        title={`Try prototype · ${label}`}
        className={styles.phone}
        onClick={() => {
          setOpen(true)
          dialog.current?.showModal()
        }}
      >
        <span className={styles.feed} ref={viewport} data-static={host}>{image}</span>
        {!host && <span className={styles.pinned}>{image}</span>}
      </button>
      <dialog
        ref={dialog}
        aria-label={`YenDidii · ${label}`}
        className={styles.prototype}
        onClose={() => setOpen(false)}
        onKeyDown={e => e.stopPropagation()}
        onTouchStart={e => e.stopPropagation()}
        onTouchEnd={e => e.stopPropagation()}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-sm font-semibold">
          <span>{label}</span>
          <a href={"https://www.figma.com" + path} target="_blank" rel="noreferrer"
            className="ml-auto flex items-center gap-1 text-teal-800 hover:underline">
            Figma <ArrowUpRight size={16} aria-hidden />
          </a>
          <button aria-label="Close prototype" className="grid size-11 place-items-center rounded-full hover:bg-black/5"
            onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        {open && <iframe title={`YenDidii · ${label}`} allowFullScreen
          src={"https://embed.figma.com" + path + "&embed-host=thomasboyeasante&viewport-controls=true"} />}
      </dialog>
    </>
  )
}

export function HeroSection() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [reverse, setReverse] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const hero = useRef<HTMLElement>(null)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPlaying(!motion.matches)
    sync()
    motion.addEventListener("change", sync)
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    observer.observe(hero.current!)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", sync)
    }
  }, [])

  useEffect(() => {
    if (!playing || !visible || hovered) return
    const timer = window.setTimeout(() => {
      setReverse(false)
      setActive((i) => (i + 1) % projects.length)
    }, 8500)
    return () => window.clearTimeout(timer)
  }, [active, playing, visible, hovered])

  function select(index: number) {
    setPlaying(false)
    setReverse(index < active)
    setActive((index + projects.length) % projects.length)
  }

  return (
    <section
      ref={hero}
      aria-label="Featured projects"
      aria-roledescription="carousel"
      data-project={projects[active].slug}
      className={`${styles.hero} overflow-x-clip px-6 pb-20 pt-36 text-slate-900 md:px-12 md:pb-28 md:pt-44 lg:pt-48`}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          const next = active + (e.key === "ArrowLeft" ? -1 : 1)
          select(next)
          const buttons = hero.current?.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")
          buttons?.[(next + projects.length) % projects.length]?.focus({ preventScroll: true })
        }
      }}
    >
      <ProjectBackdrop project={projects[active].slug} reverse={reverse} />
      <div className="mx-auto max-w-6xl">
        <h1 className="sr-only">Thomas Boye Asante · Product Designer</h1>
        <div
          className={styles.stage}
          data-reverse={reverse}
          aria-live={playing ? "off" : "polite"}
          onFocus={() => setPlaying(false)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setHovered(true)
          }}
          onPointerLeave={() => setHovered(false)}
          onTouchStart={(e) => {
            if ((e.target as HTMLElement).closest("." + styles.feed)) setPlaying(false)
            const t = e.touches[0]
            touch.current = { x: t.clientX, y: t.clientY }
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return
            const dx = e.changedTouches[0].clientX - touch.current.x
            const dy = e.changedTouches[0].clientY - touch.current.y
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
              select(active + (dx < 0 ? 1 : -1))
            touch.current = null
          }}
        >
          {projects.map((p, i) => (
            <article
              key={p.slug}
              className={styles.slide}
              aria-hidden={i !== active}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${projects.length}`}
            >
              <div className={styles.copy}>
                <p
                  className="text-xs font-bold uppercase tracking-[.15em]"
                  style={{ color: "var(--project-accent)" }}
                >
                  {p.category}
                </p>
                <h2 className={styles.title} data-long={p.title.length > 10}>
                  {p.title}
                </h2>
                <p className="my-5 max-w-xl text-lg leading-relaxed text-slate-700 md:my-6 md:text-xl">
                  {p.text}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
                  <Link
                    href={"/work/" + p.slug}
                    tabIndex={i === active ? 0 : -1}
                    prefetch={false}
                    aria-label={"View " + p.title + " case study"}
                    style={{ backgroundColor: "var(--project-accent)" }}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-white transition hover:brightness-90"
                  >
                    View case study <ArrowRight size={17} aria-hidden />
                  </Link>
                  <a
                    className="inline-flex items-center gap-1 py-3 text-teal-800 hover:underline"
                    href="/resume.pdf"
                    tabIndex={i === active ? 0 : -1}
                  >
                    Résumé <ArrowUpRight size={16} aria-hidden />
                  </a>
                </div>
              </div>
              {p.slug === "yendidi" ? (
                <div className={styles.art} style={{ background: p.background }} onClick={() => setPlaying(false)}>
                  {p.phones?.map((file, j) => (
                    <DiningPhone key={file} file={file} host={j === 1} active={active === i && visible} />
                  ))}
                </div>
              ) : (
              <Link
                href={"/work/" + p.slug}
                className={styles.art}
                style={{ background: p.background }}
                prefetch={false}
                aria-label={"Explore " + p.title}
                tabIndex={-1}
              >
                {p.phones ? (
                  p.phones.map(file => (
                    <div key={file} className={styles.phone}>
                      <Image
                        src={"/images/" + file}
                        alt=""
                        priority={i === 0}
                        fill
                        sizes="(max-width: 900px) 38vw, 220px"
                        className="object-cover object-top"
                      />
                    </div>
                  ))
                ) : (
                  <div
                    className={
                      p.slug === "culdaet-audio"
                        ? styles.plugin
                        : styles.website
                    }
                  >
                    <Image
                      src={"/images/" + p.image}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 85vw, 520px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
              </Link>
              )}
            </article>
          ))}
        </div>
        <div className={styles.track} role="group" aria-label="Choose a project">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              aria-label={"Show " + p.title}
              aria-pressed={i === active}
              style={{ color: i === active ? "var(--project-accent)" : undefined }}
              onClick={() => select(i)}
              onFocus={() => setPlaying(false)}
            >
              <span>0{i + 1}</span> <strong>{p.title}</strong>
            </button>
          ))}
        </div>
        <div className={styles.details}>
          <p className={styles.availability}>
            Available for product design roles
            <span>Fredericksburg, VA</span>
          </p>
          <div className={styles.shortcuts}>
            <a href="#selected-work">
              Selected work <ArrowDown size={16} aria-hidden />
            </a>
            <Link href="/contact">
              Contact <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
