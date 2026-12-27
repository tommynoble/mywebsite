import { ProjectGallery } from "./project-gallery"
import { ExternalLink } from "lucide-react"
import Link from "next/link"

export function CaseStudiesSection() {
  return (
    <section id="work" className="min-h-screen pt-36 pb-24 md:pt-44 px-6 md:px-12 bg-gray-50/50">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Header (Aligned with Home/Journey style) */}
        <div className="mb-6 animate-fade-in">
          <h1 className="text-xl md:text-xl lg:text-2xl text-gray-700 mb-2">
            Selected <span className="font-semibold">Work</span>
          </h1>
        </div>

        {/* Impact Statement */}
        <div className="mb-12 md:mb-16 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-gray-700 max-w-4xl">
            Mobile products, audio tools and <span className="text-teal-800">technical workflows.</span>
          </h2>
        </div>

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