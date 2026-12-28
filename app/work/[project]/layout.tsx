import { ProjectBackdrop } from "@/components/project-backdrop"
import styles from "./project.module.css"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft } from "lucide-react"

const titles: Record<string, { title: string; description: string }> = {
  "culdaet-website": { title: "Culdaet Audio website", description: "How a recording task leads to the right plug-in across six product pages." },
  "culdaet-audio": { title: "Voc Ryder | Culdaet Audio", description: "Designing vocal plug-in interfaces that let engineers see and control automated gain changes." },
  "scout-cam": { title: "Scout Cam", description: "A mobile app in progress for grassroots football highlights, family permissions and scouting through academies." },
  yendidi: { title: "YenDidii App", description: "Designing and shipping a shared dining app for guests and hosts. Explore five Figma prototype flows, wireframes and the design system." },
  "yendidii-website": { title: "YenDidii Website", description: "How I went from helping design the YenDidii iOS app to designing and building its public website for App Store submission." },
  snapciet: { title: "Snapciet", description: "How I turned paper receipts into a simple, organized record of spending." },
}

export function generateMetadata({ params }: { params: { project: string } }): Metadata {
  const page = titles[params.project]
  return page ? { title: page.title, description: page.description, openGraph: { title: `${page.title} | Thomas Boye Asante`, description: page.description } } : { title: "Page not found" }
}

export default function ProjectLayout({
  children,
  params,
}: {
  params: { project: string }
  children: React.ReactNode
}) {
  return (
    <div className={styles.project} data-project={params.project}>
      <ProjectBackdrop project={params.project} />
      {/* Absolute Back Button */}
      <div className={`pointer-events-none absolute inset-x-0 z-40 ${["yendidi", "yendidii-website", "scout-cam"].includes(params.project) ? "top-32 md:top-40" : "top-[197px] md:top-[244px]"}`}>
        <div className="mx-auto w-full max-w-[1248px] px-6 md:px-12">
          <Link
            href="/work"
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={16} aria-hidden />
            <span className="text-sm font-medium">Back to Work</span>
          </Link>
        </div>
      </div>

      {children}
    </div>
  )
}
