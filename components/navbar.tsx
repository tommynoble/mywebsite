"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react"
import styles from "./navbar.module.css"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Journey", href: "/journey" },
]

const socialLinks = [
  { name: "GitHub", href: "https://github.com/tommynoble", icon: Github },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/thomas-boye-asante-6241a7145",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/thomasasante_/",
    icon: Instagram,
  },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [compact, setCompact] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const close = () => setIsOpen(false)

  const section =
    pathname === "/contact"
      ? "Contact"
      : (navigation.find(
          ({ href }) => pathname === href || pathname.startsWith(href + "/"),
        )?.name ?? "Menu")

  useEffect(() => {
    setIsOpen(false)
    setCompact(false)
  }, [pathname])

  useEffect(() => {
    // A small travel threshold filters out trackpad jitter and scroll bounce.
    let anchor = window.scrollY
    const update = () => {
      const length = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const y = Math.max(0, Math.min(window.scrollY, length))
      const progress = length ? Math.min(1, y / length) : 0
      nav.current?.style.setProperty("--remaining", String(100 * (1 - progress)))
      setScrolled(y > 24)
      if (y <= 80) {
        setCompact(false)
      } else if (y <= anchor - 8) {
        setCompact(false)
      } else if (y >= anchor + 32) {
        if (!isOpen && !nav.current?.querySelector(":focus-visible"))
          setCompact(true)
      } else return
      anchor = y
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      resize.disconnect()
    }
  }, [isOpen, pathname])

  function showMenu() {
    setCompact(false)
    if (window.matchMedia("(min-width: 900px)").matches) {
      requestAnimationFrame(() => {
        const current =
          nav.current?.querySelector<HTMLElement>("[aria-current]")
        const first = nav.current?.querySelector<HTMLElement>("#main-menu a")
        ;(current ?? first)?.focus({ preventScroll: true })
      })
    } else {
      setIsOpen((open) => !open)
    }
  }

  useEffect(() => {
    if (!isOpen) return
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setIsOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false)
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia("(min-width: 900px)")
    const reset = () => setIsOpen(false)
    desktop.addEventListener("change", reset)
    document.addEventListener("pointerdown", outside)
    document.addEventListener("keydown", escape)
    return () => {
      desktop.removeEventListener("change", reset)
      document.removeEventListener("pointerdown", outside)
      document.removeEventListener("keydown", escape)
    }
  }, [isOpen])

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className={styles.bar}
      data-scrolled={scrolled}
      data-compact={compact}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <svg className={styles.progress} aria-hidden="true" fill="none" strokeWidth="2">
        <rect width="100%" height="100%" rx="27" ry="27" stroke="var(--project-accent)" strokeOpacity=".15" />
        <rect width="100%" height="100%" rx="27" ry="27" stroke="var(--project-accent)"
          pathLength="100" strokeDasharray="100" strokeDashoffset="var(--remaining, 100)" strokeLinecap="round" />
      </svg>
      <Link
        href="/"
        onClick={close}
        aria-label="Thomas Boye, home"
        className={styles.brand}
      >
        <Image
          src="/images/about/logo-avatar.jpg"
          alt=""
          width={80}
          height={80}
          priority
          className="size-10 rounded-full object-cover ring-1 ring-black/10"
        />
        <span className={styles.identity}>
          <span className="block text-[17px] font-semibold leading-5 tracking-tight">
            Thomas Boye
          </span>
          <span className="block text-xs leading-4 text-slate-600">
            Product Designer
          </span>
        </span>
      </Link>
      {compact && <span className={styles.section}>{section}</span>}
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        onClick={showMenu}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="main-menu"
      />
      <div id="main-menu" className={styles.menu} data-open={isOpen}>
        <div className={styles.links}>
          {navigation.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={
                pathname === href
                  ? "page"
                  : pathname.startsWith(href + "/")
                    ? "location"
                    : undefined
              }
            >
              {name}
            </Link>
          ))}
        </div>
        <div className={styles.actions}>
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              aria-label={name}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden />
            </a>
          ))}
          <Link
            href="/contact"
            onClick={close}
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={styles.contact}
          >
            Let’s talk <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </nav>
  )
}
