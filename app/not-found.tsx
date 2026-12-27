import Link from "next/link"

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-start justify-center bg-gradient-connect-light px-6 pt-32 md:px-12">
      <div className="mx-auto w-full max-w-6xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-gray-600">Page not found</p>
        <h1 className="max-w-3xl text-4xl font-light leading-tight text-gray-700 md:text-6xl">This page doesn&apos;t exist, but the work does.</h1>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/work" className="inline-flex min-h-11 items-center rounded-full bg-gray-900 px-7 py-3 text-white transition-colors hover:bg-teal-700">View my work</Link>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-gray-300 px-7 py-3 text-gray-800 transition-colors hover:bg-white">Go home</Link>
        </div>
      </div>
    </section>
  )
}
