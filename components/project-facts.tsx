export type ProjectFact = { label: string; value: string }

export function ProjectFacts({ facts }: { facts: ProjectFact[] }) {
  const columns = facts.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"
  return (
    <dl className={`mb-12 grid grid-cols-2 gap-8 border-y border-gray-200 py-8 ${columns}`}>
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="mb-2 text-[12px] font-bold uppercase tracking-[0.15em] text-gray-500">{fact.label}</dt>
          <dd className="font-medium text-gray-800">{fact.value}</dd>
        </div>
      ))}
    </dl>
  )
}
