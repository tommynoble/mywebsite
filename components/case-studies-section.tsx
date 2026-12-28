import { ProjectGallery } from "./project-gallery"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

export function CaseStudiesSection() {
  return (
    <section id="work" className="min-h-screen pt-36 pb-24 md:pt-44 px-6 md:px-12 bg-gray-50/50">
      <div className="max-w-6xl mx-auto w-full">
        
        <header className="mx-auto max-w-[65rem] mb-10 md:mb-14 animate-fade-in">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-teal-800">
            Selected work
          </p>
          <h1 className="font-outfit text-[clamp(1.625rem,8vw,2.25rem)] sm:text-[clamp(2.25rem,5.2vw,4rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-slate-900">
            Mobile products, <span className="block sm:inline">audio tools</span>{" "}
            <span className="sm:block">and <span className="text-teal-800">technical workflows.</span></span>
          </h1>
        </header>

        <ProjectGallery all />
        {/* Footer CTA */}
        <div className="mt-16 pt-12 border-t border-gray-200/60 animate-fade-in text-center" style={{ animationDelay: '0.8s' }}>
           <h3 className="text-3xl font-light text-gray-800 mb-6">
              Let&apos;s build something <span className="font-medium text-gradient-teal">amazing</span> together.
           </h3>
           <Link 
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-teal-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-lg font-light"
            >
              Start a Conversation
              <ExternalLink size={18} />
           </Link>
        </div>

      </div>
    </section>
  )
}