"use client"

import Image from "next/image"
import { useEffect, useState, type FormEvent } from "react"
import { ArrowUpRight, Check, Copy, ArrowRight } from "lucide-react"
import styles from "./contact-section.module.css"

const email = "thomasboyeasante@gmail.com"
const topics = [
  ["A role", "What’s the role, and who would I be working with?"],
  ["A project", "What are you building, and who’s it for?"],
  ["Just saying hi", "What’s on your mind?"],
]
const links = [
  ["LinkedIn", "https://www.linkedin.com/in/thomas-boye-asante-6241a7145"],
  ["GitHub", "https://github.com/tommynoble"],
  ["Résumé", "/resume.pdf"],
]

function LocalTime() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    })
    const update = () => setTime(format.format(new Date()))
    update()
    const timer = setInterval(update, 15000)
    return () => clearInterval(timer)
  }, [])
  return <span>{time}</span>
}

export function ContactSection() {
  const [topic, setTopic] = useState(0)
  const [feedback, setFeedback] = useState("")
  const [draft, setDraft] = useState(false)

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email)
      setFeedback("Address copied")
    } catch {
      setFeedback("Select the address to copy it manually.")
    }
    setTimeout(() => setFeedback(""), 3000)
  }

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(
      `${topics[topic][0]} — ${data.get("name")}`,
    )
    const body = encodeURIComponent(
      `${data.get("message")}\n\n${data.get("name")}\n${data.get("reply")}`,
    )
    if (data.get("client") === "gmail") {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`,
        "_blank",
        "noopener,noreferrer",
      )
    } else {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    }
    setDraft(true)
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.layout}>
        <div>
          <div className={styles.identity}>
            <Image
              src="/images/about/logo-avatar.jpg"
              alt=""
              width={54}
              height={54}
              priority
            />
            <div>
              <p>Thomas Boye Asante</p>
              <p>
                Fredericksburg, VA <LocalTime />
              </p>
            </div>
          </div>
          <h1>
            Let’s <span>talk.</span>
          </h1>
          <p className={styles.lead}>
            Looking for a product designer? Tell me about your team, what you’re
            building, and where I can help.
          </p>
          <div className={styles.address}>
            <a href={"mailto:" + email}>{email}</a>
            <button
              type="button"
              aria-label="Copy email address"
              title="Copy email address"
              onClick={copyAddress}
            >
              {feedback === "Address copied" ? (
                <Check size={18} />
              ) : (
                <Copy size={18} />
              )}
            </button>
            <span role="status">{feedback}</span>
          </div>
          <div className={styles.links}>
            {links.map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={15} aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <form
          className={styles.form}
          onSubmit={compose}
          onChange={() => setDraft(false)}
        >
          <fieldset>
            <legend>What’s this about?</legend>
            <div className={styles.topics}>
              {topics.map(([name], i) => (
                <label key={name}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="topic"
                    checked={topic === i}
                    onChange={() => setTopic(i)}
                    value={name}
                  />
                  <span>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              placeholder="Full name"
              required
              pattern=".*\S.*"
            />
          </label>
          <label>
            Your email
            <input
              name="reply"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              placeholder={topics[topic][1]}
              required
            />
          </label>
          <div className={styles.compose}>
            <select
              name="client"
              aria-label="Choose email app"
              defaultValue="default"
            >
              <option value="default">Email app</option>
              <option value="gmail">Gmail</option>
            </select>
            <button type="submit">
              Open draft <ArrowRight size={17} aria-hidden />
            </button>
          </div>
          <p role="status">
            {draft
              ? "No draft? Try the other email option or copy my address."
              : "You’ll review and send the message in your email app."}
          </p>
        </form>
      </div>
    </section>
  )
}
