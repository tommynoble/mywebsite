"use client"

import { CuldaetAudio, CuldaetWebsite } from "@/components/culdaet-audio"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { notFound } from "next/navigation"
import { motion } from "framer-motion"
import { ProjectFacts } from "@/components/project-facts"
import { ScoutCamCaseStudy } from "@/components/scout-cam-case-study"
import { SnapcietCaseStudy } from "@/components/snapciet-case-study"
import { YenDidiiAppCaseStudy } from "@/components/yendidii-app-case-study"
import { YenDidiiWebsiteCaseStudy } from "@/components/yendidii-website-case-study"

// This would ideally come from a CMS or a separate data file.
// Integrating it here for the dynamic route structure based on the user's plan.
const projectData: Record<string, any> = {}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function ProjectPage({ params }: { params: { project: string } }) {
  if (params.project === "culdaet-website") return <CuldaetWebsite />
  if (params.project === "culdaet-audio") return <CuldaetAudio />
  if (params.project === "scout-cam") {
    return <ScoutCamCaseStudy />
  }

  if (params.project === "snapciet") {
    return <SnapcietCaseStudy />
  }

  if (params.project === "yendidi") {
    return <YenDidiiAppCaseStudy />
  }

  if (params.project === "yendidii-website") {
    return <YenDidiiWebsiteCaseStudy />
  }

  const data: any = projectData[params.project as keyof typeof projectData]

  if (!data) {
    notFound()
  }

  return (
    <article className="relative pt-60 md:pt-72 pb-24 px-6 md:px-12 bg-white overflow-hidden">

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-50/40 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-50/40 rounded-full blur-3xl -z-10 translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto w-full">

        {/* Header Section */}
        <motion.header
          {...fadeInUp}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">

            {/* Title & Category */}
            <div>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-[12px] font-bold tracking-[0.2em] text-teal-600 uppercase mb-4"
              >
                {data.category}
              </motion.p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-gray-700">
                {data.title}
              </h1>
            </div>



          </div>
        </motion.header>

        <ProjectFacts
          facts={[
            { label: "Role", value: data.role },
            { label: "Timeline", value: data.timeline },
            { label: "Platform", value: data.platform },
            { label: "Team", value: data.team },
          ]}
        />

        {/* Hero Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden mb-24 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] group bg-gray-100"
        >
           <Image
            src={data.heroImage}
            alt={`${data.title} Hero`}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            priority
           />
        </motion.div>

        {/* Content Section */}
        <div className="max-w-6xl mx-auto space-y-32">

          {/* Summary / Meta Info Section */}
          <motion.section
            variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}
          >
            <h2 className="text-[36px] leading-tight md:text-[40px] font-medium font-outfit tracking-tight text-gray-900 border-b border-gray-200 pb-4 mb-12">Summary</h2>

            <div className="flex flex-col md:flex-row gap-16">
              {/* Left Column - Overview & Context */}
              <div className="max-w-4xl flex-1 space-y-12">
                <div>
                  <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mb-4">Overview</h3>
                  <p className="text-[17px] text-gray-600 font-light leading-relaxed">
                    {data.overview}
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mb-4">Context & Problem</h3>
                  <p className="text-[17px] text-gray-600 font-light leading-relaxed">
                    {data.problem}
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Impact Stats */}
          {data.impact && (
            <motion.section
              variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}
              className="py-16 border-t border-b border-gray-100"
            >
              <h3 className="text-[13px] font-bold text-gray-400 uppercase tracking-widest mb-10 text-center">Impact</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {data.impact.map((stat: any, i: number) => (
                  <div key={i}>
                    <p className="text-5xl font-light text-teal-600 mb-4">{stat.metric}</p>
                    <p className="text-[13px] text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* Dynamic Content Sections */}
          {data.sections?.map((section: any, idx: number) => (
            <motion.section
              key={idx}
              variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true, margin: "-100px" }}
              className="space-y-12 pt-16 border-t border-gray-100"
            >
              <div className="max-w-5xl">
                <h2 className="text-[36px] leading-tight md:text-[40px] font-medium font-outfit tracking-tight text-gray-900 mb-6">{section.title}</h2>
                {section.intro && (
                  <p className="text-[17px] text-gray-600 font-light leading-relaxed mb-12">
                     {section.intro}
                  </p>
                )}
              </div>

              <div className="space-y-24">
                {section.contentBlocks.map((block: any, bIdx: number) => (
                  <div key={bIdx} className="space-y-8">
                     <div className="max-w-5xl">
                       <h3 className="text-2xl font-medium font-outfit tracking-tight text-gray-900 mb-4">{block.heading}</h3>
                       {block.text.split('\n\n').map((paragraph: string, pIdx: number) => (
                         <p key={pIdx} className="text-[17px] text-gray-600 font-light leading-relaxed mb-4">
                           {paragraph}
                         </p>
                       ))}
                     </div>

                     {block.imageCaption && (
                       <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-gray-50 rounded-3xl border border-gray-100/60 shadow-sm flex flex-col items-center justify-center overflow-hidden relative group mt-12">
                          <span className="text-gray-400 font-semibold tracking-[0.2em] text-xs uppercase relative z-10 px-4 text-center">
                            {block.imageCaption}
                          </span>
                       </div>
                     )}
                  </div>
                ))}
              </div>
            </motion.section>
          ))}

          {/* External Link */}
          {data.link !== "#" && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="pt-10 flex flex-col items-center"
            >
              <a
                href={data.link}
                target="_blank"
                rel="noreferrer"
                className="group relative px-8 py-4 rounded-full border border-gray-200 hover:border-teal-500 flex items-center gap-3 transition-all duration-300 hover:shadow-md bg-white hover:bg-teal-50"
              >
                <span className="text-gray-900 group-hover:text-teal-700 font-medium transition-colors">Launch Project Website</span>
                <ExternalLink size={18} className="text-gray-400 group-hover:text-teal-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            </motion.div>
          )}

        </div>

        {/* Up Next - Major Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 pt-16 text-center"
        >
           <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.3em] mb-12">Next Project</p>

           <Link
            href={`/work/${data.nextProject.slug}`}
            className="group inline-flex flex-col items-center"
           >
              <div className="flex items-center gap-6">
                 <h2 className="text-6xl md:text-9xl font-bold text-gray-200 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-teal-400 group-hover:to-purple-500 transition-all duration-500 tracking-tighter">
                   {data.nextProject.name}
                 </h2>
                 <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-teal-400 group-hover:bg-teal-50/50 transition-all duration-500">
                   <ArrowRight className="w-8 h-8 md:w-10 md:h-10 text-gray-300 group-hover:text-teal-500 -rotate-45 group-hover:rotate-0 transition-all duration-500" />
                 </div>
              </div>
           </Link>
        </motion.div>

      </div>
    </article>
  )
}
