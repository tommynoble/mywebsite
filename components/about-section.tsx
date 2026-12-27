import { RevealHeading } from "./reveal-heading"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin } from "lucide-react"
import styles from "./about-section.module.css"

function Portrait() {
  return (
    <div className={styles.portrait}>
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <clipPath id="portrait-outline" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.0009765625 .00097943)"
              d="M48 1021 Q54 918 109 893 L323 786 L352 758 L355 674 Q330 637 327 604 Q295 551 305 452 L313 419 Q295 337 328 330 Q340 208 385 152 Q454 66 566 40 Q659 20 728 102 Q798 162 780 274 L760 396 Q800 372 749 526 L710 609 L759 670 Q771 666 801 712 L842 758 L1024 846 L1024 1021Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className={styles.halo} />
      <div className={styles.frame}>
        <Image
          src="/profile.png"
          alt="Illustrated portrait of Thomas Boye Asante"
          width={1024}
          height={1021}
          sizes="(max-width: 800px) 90vw, 520px"
          priority
          className={styles.photo}
        />
      </div>
      <svg
        className={styles.spark}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M49 69 Q30 58 10 59 M64 49 Q46 21 34 15 M83 37 L84 9" />
      </svg>
      <Image
        className={styles.signature}
        src="/images/about/sign.png"
        width={200}
        height={100}
        alt=""
      />
    </div>
  )
}

export function AboutSection() {
  return (
    <div id="about" className={styles.about}>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <div className={styles.bio}>
            <p className={styles.label}>
              Thomas Boye Asante · Product Designer
            </p>
            <h1>
              Hi, I’m
              <br />
              <span>Thomas.</span>
            </h1>
            <p className={styles.lead}>
              I design and build digital products for people looking for care,
              planning a career in nursing or joining a stranger for dinner.
            </p>
            <div className={styles.actions}>
              <a href="#my-story" className={styles.primary}>
                My story <ArrowDown size={17} />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                Résumé <ArrowUpRight size={17} />
              </a>
            </div>
            <p className={styles.location}>
              <MapPin size={16} aria-hidden /> Fredericksburg, Virginia
            </p>
          </div>
          <Portrait />
        </div>
      </header>

      <div className={styles.content}>
        <section id="my-story" className={styles.story}>
          <div>
            <p className={styles.label}>Indian Health Service</p>
            <RevealHeading>Can people find the care information they need?</RevealHeading>
          </div>
          <div className={styles.prose}>
            <p>
              Since September 2023, I’ve worked as a UI/UX designer at the{" "}
              <strong>Indian Health Service</strong>. I use site analytics and
              usability checks to see where American Indian and Alaska Native
              patients and health staff get stuck. Sometimes the problem is
              where a link sits. Sometimes it’s what the link says.
            </p>
            <p>
              I map those paths in Figma, then work with developers and content
              teams to build the pages in Mura CMS. As part of our Section 508
              checks, I review color contrast, navigate with a keyboard and
              check how a screen reader presents the headings.
            </p>
            <Link href="/journey">
              Explore my journey <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        <section className={styles.example}>
          <div className={styles.exampleCopy}>
            <p className={styles.label}>Inside YenDidii</p>
            <RevealHeading>Picture yourself at a stranger’s door.</RevealHeading>
            <p>
              You’ve booked dinner at someone’s home in Ghana. The host opens
              the door. You pull out your phone. Where’s your pass?
            </p>
            <p>
              I put “View pass” right on the booking card. Guests can skip the
              itinerary, and the host can scan the pass to see how many people
              to welcome in.
            </p>
            <Link href="/work/yendidi">
              See how I built YenDidii <ArrowRight size={17} />
            </Link>
          </div>
          <div className={styles.screens}>
            <Image
              src="/images/yendidii-figma/G-10.png"
              width={402}
              height={874}
              alt="YenDidii upcoming seats with the View pass action"
            />
            <Image
              src="/images/yendidii-figma/G-13.png"
              width={402}
              height={874}
              alt="A guest’s pass for the host to scan"
            />
          </div>
        </section>

        <section className={styles.story}>
          <div>
            <p className={styles.label}>Nurse.org</p>
            <RevealHeading>What’s the next step in a nursing career?</RevealHeading>
          </div>
          <div className={styles.prose}>
            <p>
              At <strong>Nurse.org</strong>, I survey people exploring nursing
              careers and education. Their answers help me and the editorial
              team decide which questions a page needs to answer first.
            </p>
            <p>
              I start with the smallest screen. I sketch the layout, test the
              idea in a prototype and build responsive components in HTML, CSS
              and JavaScript.
            </p>
            <Link href="/work">
              Browse my work <ArrowRight size={17} />
            </Link>
          </div>
        </section>
        <section className={styles.personal}>
          <div>
            <p className={styles.label}>On my own time</p>
            <RevealHeading>I like taking an idea all the way to launch.</RevealHeading>
          </div>
          <div className={styles.prose}>
            <p>
              I founded <strong>CreativeBoye Agency</strong> to bring web
              design, software and video under one roof. I also built{" "}
              <strong>Madmansinsight</strong>, a blog magazine I still run
              myself.
            </p>
            <p>
              And if you’d rather talk design in French,{" "}
              <span lang="fr">on peut faire ça aussi.</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
