"use client"

import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import { Check, Copy, ExternalLink, Mail } from "lucide-react"

const email = "thomasboyeasante@gmail.com"
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`
const optionClass =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-gray-800 transition-colors hover:bg-gray-100"

export function MailMeButton({ children, className }: { children?: ReactNode; className?: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener("mousedown", closeOnOutsideClick)
    document.addEventListener("keydown", closeOnEscape)
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick)
      document.removeEventListener("keydown", closeOnEscape)
    }
  }, [isOpen])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // The address stays visible in the menu, so it can still be copied by hand.
      setCopied(false)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mail-me-options"
        className={className ?? "flex min-w-[160px] items-center gap-3 rounded-2xl border border-white/20 bg-black px-6 py-4 transition-all duration-300 hover:bg-gray-900"}
      >
        {children ?? <>
        <Mail size={32} className="text-red-400" strokeWidth={1.5} aria-hidden />
        <span className="font-medium text-white">Mail me</span>
        </>}
      </button>

      {isOpen && (
        <div
          id="mail-me-options"
          className="absolute bottom-full left-1/2 z-20 mb-3 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl bg-white p-2 text-gray-800 shadow-2xl"
        >
          <p className="break-all px-3 py-2 text-sm text-gray-600">{email}</p>
          <a href={gmailUrl} target="_blank" rel="noreferrer" className={optionClass}>
            <ExternalLink size={18} aria-hidden />
            Open in Gmail
          </a>
          <a href={`mailto:${email}`} className={optionClass}>
            <Mail size={18} aria-hidden />
            Open email app
          </a>
          <button type="button" onClick={copyEmail} className={optionClass}>
            {copied ? <Check size={18} className="text-teal-700" aria-hidden /> : <Copy size={18} aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
          </button>
        </div>
      )}
    </div>
  )
}
