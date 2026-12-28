import type { ReactNode } from "react";

export const block = "scroll-mt-40 border-t border-slate-200 py-14 md:py-20";
export const copy = "max-w-[730px] text-lg leading-relaxed text-slate-600";
export const showcaseLink =
  "inline-flex items-center gap-1 py-3 text-sm font-semibold text-teal-800 hover:underline";

type Sections = readonly (readonly string[])[];
export function ShowcaseNav({ sections }: { sections: Sections }) {
  return (
    <nav
      aria-label="Case study sections"
      className="mb-10 flex flex-wrap gap-x-6"
    >
      {sections.map(([id, name]) => (
        <a key={id} href={"#" + id} className={showcaseLink}>
          {name} ↓
        </a>
      ))}
    </nav>
  );
}

export function ShowcaseHeading({
  index,
  title,
  children,
  sections,
  label,
}: {
  index: number;
  title: string;
  children: ReactNode;
  sections: Sections;
  label: string;
}) {
  return (
    <div className="mb-8">
      <p className={label}>
        {String(index + 1).padStart(2, "0")} / {sections[index][1]}
      </p>
      <h2 className="mb-4 mt-3 text-3xl font-semibold tracking-tight md:text-[42px] md:leading-tight">
        {title}
      </h2>
      <p className={copy}>{children}</p>
    </div>
  );
}
