import { CareerTimeline } from "./career-timeline"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react"
import styles from "./journey-section.module.css"

const roles = [
  {
    id: "indian-health-service",
    company: "Indian Health Service",
    role: "Lead UI/UX Designer & Accessibility Specialist (Contract)",
    start: "2022",
    end: "2025",
    story: [
      "I designed pages that help American Indian and Alaska Native patients and health staff find care information. I used site analytics to spot where people lost their way, then checked whether the navigation or wording was getting in their way.",
      "I mapped those paths in Figma and worked with developers and content teams to build them in Mura CMS. I checked contrast, keyboard navigation and screen reader structure against Section 508 requirements, then optimized assets to keep pages fast.",
    ],
  },
  {
    id: "nurse-org",
    company: "Nurse.org",
    role: "UI/UX Designer",
    start: "2019",
    end: "2022",
    story: [
      "People come to Nurse.org with questions about education and careers. I ran surveys to learn what readers needed, then worked with our editorial and marketing teams to decide what a page should answer first.",
      "I started with mobile layouts in Figma, turned repeated patterns into reusable components and built responsive pages in HTML and CSS. I stayed involved through launch to fix issues that showed up in the browser.",
    ],
  },
  {
    id: "hisense",
    company: "Hisense USA",
    role: "IT Support Team Lead",
    start: "May 2021",
    end: "February 2023",
    story: [
      "I led the support team, managed our help desk and made sure we handled customer issues securely. When the same problem kept coming back, I tracked the pattern across tickets and reported it so the team could address the cause.",
    ],
  },
  {
    id: "samsung",
    company: "Samsung Electronics",
    role: "IT Support Technician",
    start: "February 2017",
    end: "February 2019",
    story: [
      "I helped customers troubleshoot hardware, software, email and network issues. Those conversations taught me to ask what someone expected to happen before explaining how a feature works.",
    ],
  },
]

const certifications = [
  "Google UX Design Professional Certificate",
  "AWS Certified Cloud Practitioner",
  "Information Systems Security Management",
  "WordPress Expert",
]

export function JourneySection() {
  return (
    <div id="journey" className={styles.journey}>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <div>
            <p className={styles.label}>My journey</p>
            <h1>
              From IT support
              <br />
              to <span>product design.</span>
            </h1>
            <p className={styles.lead}>
              Four years in support taught me to listen for the moment someone
              gets stuck. I brought that habit to Nurse.org and Indian Health
              Service, where I helped people plan nursing careers and find care.
            </p>
            <div className={styles.actions}>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                View résumé <ArrowUpRight size={17} aria-hidden />
              </a>
              <Link href="/work">
                View work <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
          <nav aria-label="Jump to a role" className={styles.index}>
            {roles.map(({ id, company, start }) => (
              <a key={id} href={"#" + id}>
                <span>{start.slice(-4)}</span>
                {company}
                <ArrowDown size={18} aria-hidden />
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className={styles.paper}>
        <CareerTimeline>
          {roles.map(({ id, company, start, end, role, story }) => (
            <article key={id} id={id} tabIndex={-1} className={styles.entry}>
              <div className={styles.when} data-current={end === "Present"}>
                <p>
                  {start} — {end}
                </p>
                <p>{role}</p>
              </div>
              <div className={styles.description}>
                <h2>{company}</h2>
                {story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </CareerTimeline>

        <section className={styles.ventures}>
          <p className={styles.label}>Ventures</p>
          <h2>Things I started.</h2>
          <div className={styles.columns}>
            <div>
              <h3>CreativeBoye Agency, LLC</h3>
              <p>
                I founded CreativeBoye to bring web design, software development
                and video production together in one agency.
              </p>
            </div>
            <div>
              <h3>Madmansinsight</h3>
              <p>
                I built this online magazine from the ground up. I still run it
                myself, from the site to the stories.
              </p>
            </div>
          </div>
        </section>

        <section
          className={styles.credentials}
          aria-label="Education and certifications"
        >
          <div>
            <h2 className={styles.label}>Education</h2>
            <h3>Northern Virginia Community College</h3>
            <p>Associate’s degree in Information Technology / Digital Media</p>
            <p>2014 — 2017</p>
          </div>
          <div>
            <h2 className={styles.label}>Certifications</h2>
            <ul>
              {certifications.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
