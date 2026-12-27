import { ProjectGallery } from "./project-gallery"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FeaturedWork() {
  return (
    <section id="selected-work" aria-labelledby="selected-work-title" className="scroll-mt-32 px-6 pt-12 md:px-12 md:pt-20">
      <div className="mx-auto w-full max-w-[65rem]">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-4 md:mb-10">
          <h2 id="selected-work-title" className="font-outfit text-[32px] font-medium leading-tight tracking-[-.045em] text-slate-900 md:text-5xl">Selected work</h2>
          <Link href="/work" className="group inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium text-teal-800 md:text-base hover:text-teal-900">
            View all work <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <ProjectGallery />
      </div>
    </section>
  )
}
