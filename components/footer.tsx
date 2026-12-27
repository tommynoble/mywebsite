import Image from "next/image"
import { existsSync } from "node:fs"
import { join } from "node:path"
import {
  Linkedin,
  Download,
  ArrowUp,
  ArrowUpRight,
  Mail,
  Plus,
} from "lucide-react"
import { MailMeButton } from "./mail-me-button"
import styles from "./footer.module.css"

export function Footer({ compact = false }: { compact?: boolean }) {
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"))
  return (
    <footer className={compact ? styles.compact : styles.footer}>
      <div className="mx-auto max-w-[65rem]">
        {!compact && (
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <p className="mb-6 flex items-center gap-3 text-sm font-medium text-white">
                <span className={styles.status} aria-hidden />
                Available for product design roles
              </p>
              <h2 className={styles.title}>
                Let’s
                <br />
                connect<span>.</span>
              </h2>
            </div>
            <div className={styles.links}>
              <MailMeButton className={styles.row}>
                <Mail aria-hidden />
                Email me
                <Plus aria-hidden />
              </MailMeButton>
              <a
                className={styles.row}
                href="https://www.linkedin.com/in/thomas-boye-asante-6241a7145"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin aria-hidden /> LinkedIn <ArrowUpRight aria-hidden />
              </a>
              {hasResume && (
                <a
                  className={styles.row}
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download aria-hidden /> Résumé <ArrowUpRight aria-hidden />
                </a>
              )}
            </div>
          </div>
        )}
        <div className={styles.base}>
          <Image
            src="/images/about/sign.png"
            alt="Thomas Boye signature"
            width={132}
            height={66}
          />
          <span>© {new Date().getFullYear()} Thomas Boye Asante</span>
          <a
            href="#main-content"
            className="inline-flex min-h-11 items-center gap-2 hover:underline"
          >
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}
