import { useId, useState, type ReactNode } from "react";
import Image from "next/image";
import { Caveat } from "next/font/google";
import { Box, Line, Say } from "./yendidii-sketches";
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"] });
const graphite = "#393936";

function Paper({
  label,
  seed,
  children,
}: {
  label: string;
  seed: number;
  children: ReactNode;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="-20 -20 340 530"
      className={hand.className + " block w-full rounded-2xl bg-[#f7f5ee]"}
      role="img"
      aria-label={label}
    >
      <defs>
        <filter id={id + "paper"} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".64"
            numOctaves="3"
            seed={seed + 7}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <filter id={id + "lead"} colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".033 .042"
            numOctaves="4"
            seed={seed + 2}
            result="wobble"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="wobble"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="drawn"
          />
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".68"
            numOctaves="3"
            seed={seed + 5}
            result="grain"
          />
          <feColorMatrix
            in="grain"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2 0 0 0 -.15"
            result="pressure"
          />
          <feComposite in="drawn" in2="pressure" operator="in" />
        </filter>
        <pattern
          id={id + "shade"}
          patternUnits="userSpaceOnUse"
          width="21"
          height="20"
        >
          <path
            d="M-1 6L6 -1 M-1 12L13 -1 M-1 18L18 -1 M2 21L22 2 M8 21L22 8 M14 21L22 13"
            fill="none"
            stroke="#51514c"
            opacity=".52"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>
      <rect
        x="-20"
        y="-20"
        width="340"
        height="530"
        filter={"url(#" + id + "paper)"}
        opacity=".24"
      />
      <g
        filter={"url(#" + id + "lead)"}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ "--shade": "url(#" + id + "shade)" } as React.CSSProperties}
      >
        <g
          id={id + "drawing"}
          className="[&_text]:fill-[#292926] [&_rect]:stroke-[#44443f] [&_line]:stroke-[#4b4b49] [&_rect]:stroke-[1.55]"
        >
          {children}
        </g>
        <use
          href={"#" + id + "drawing"}
          transform="translate(-1.6 1.5) rotate(-.32 145 220)"
          opacity=".24"
        />
        <path
          d="M22 9L280 11M37 -2L40 411M264 4L261 414M25 400L276 397M31 70L270 68M33 327L269 325"
          fill="none"
          stroke={graphite}
          opacity=".35"
        />
        <path
          d="M245 437Q291 409 234 370l5 15m-5-15 17 4M68 461Q144 454 222 459l-97 4"
          stroke={graphite}
          strokeWidth="1.8"
          fill="none"
        />
      </g>
    </svg>
  );
}

function Portrait({
  x,
  y,
  variant,
}: {
  x: number;
  y: number;
  variant: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${variant * 3 - 4} 25 24)`}
      stroke={graphite}
      strokeWidth="1.4"
      fill="none"
    >
      <path
        d="M5 46Q6 37 19 33L19 28M31 28L32 33Q45 37 46 46M17 35L25 42 34 34M9 42L11 46M40 42L39 47"
        fill="var(--shade)"
      />
      <path d="M15 18Q14 6 24 6Q37 5 35 18Q37 17 36 22L33 24Q26 38 17 25L14 21Z M19 18l3 -1M28 17l3 1M25 19l-1 4h2M22 26h5" />
      <path
        d={
          variant === 1
            ? "M15 18Q8 13 13 10Q13 4 19 5Q21 0 26 4Q31 1 35 7Q41 12 35 18L32 12Q24 15 18 12Z"
            : "M15 19Q10 6 23 5Q37 2 35 19L32 12L18 13Z"
        }
        fill="#555550"
      />
    </g>
  );
}

function Match() {
  return (
    <g stroke={graphite} fill="none" strokeWidth="1.5">
      <Box x={57} y={79} w={186} h={108} />
      <path
        opacity=".6"
        d="M60 116L239 113M60 119L235 116M79 144L90 103H64M61 161L241 150M61 135L240 122M178 131L207 144L242 141M179 113L180 92H229L228 113M181 92L189 100L188 112M229 92L236 101V112M190 99H235"
      />
      <path
        fill="var(--shade)"
        d="M61 92L164 87L174 110L60 114ZM68 173L146 164L133 174ZM170 172L211 167L188 174Z"
      />
      <path d="M107 108q-6-11 4-12q9 1 4 12l-4 3z" fill="#51514d" />
      <path
        d="M105 109L94 116L99 122L102 120L97 137L116 139L119 118L124 122L128 116L116 110L110 114Z"
        fill="var(--shade)"
        strokeWidth="2"
      />
      <path
        d="M96 119L88 128L78 125M126 119L135 128L142 121M104 121l7 -2 -6 12M97 137L92 147L102 150L106 145L115 150L122 144L115 137Z"
        strokeWidth="2.3"
      />
      <path
        d="M96 149L87 160L83 174L94 173L88 170L100 151M116 149L131 155L145 144L147 150L132 161L111 152"
        fill="var(--shade)"
      />
      <circle cx="158" cy="142" r="6" />
      <path d="M154 141l5-3 3 5-6 2z" fill={graphite} />
      <path d="M184 167h42M203 143l16 10-16 9z" fill={graphite} />
    </g>
  );
}
const notes = [
  [
    "Review clips",
    "Check the tag",
    "Coach",
    "A suggested highlight stays in review until the coach checks who’s in the clip.",
  ],
  [
    "Profile visibility",
    "Choose what’s visible",
    "Player or parent",
    "A family can review sharing permissions before a scout sees a player’s profile.",
  ],
  [
    "Find players",
    "Go through the academy",
    "Scout",
    "The contact action leads to an academy representative, keeping a young player’s inbox private.",
  ],
];
export function ScoutSketches() {
  const [current, setCurrent] = useState(false);
  return (
    <>
      <div
        className="flex gap-2 mb-6"
        role="group"
        aria-label="Compare design stages"
      >
        {["Sketches", "Current screens"].map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={current === Boolean(i)}
            onClick={() => setCurrent(Boolean(i))}
            className={
              "rounded-full px-4 py-3 text-sm font-semibold " +
              (current === Boolean(i)
                ? "bg-[#0B0F0D] text-white"
                : "bg-[#edf3e9] hover:bg-lime-100")
            }
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {notes.map(([title, note, role, description], i) => (
          <figure key={title}>
            <div className="relative mx-auto w-[82%] max-w-[280px]">
              {current && (
                <div className="absolute inset-0 rounded-2xl bg-[#edf3e9] p-4">
                  <div className="relative mx-auto h-full aspect-[390/844] overflow-hidden rounded-[1.5rem] border-4 border-[#222B26]">
                    <Image
                      src={
                        "/images/scout-cam/" +
                        ["review-clips", "consent", "scout-search"][i] +
                        ".png?v=2"
                      }
                      fill
                      sizes="280px"
                      alt={title}
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              )}
              <div className={current ? "invisible" : ""}>
                <Paper label={role + " sketch. " + description} seed={i}>
                  <g
                    transform={
                      i === 1 ? "rotate(1 150 215)" : "rotate(-1 150 215)"
                    }
                  >
                    <Box x={40} y={10} w={220} h={389} r={23} fill="none" />
                    <Line x1={128} y1={23} x2={172} y2={23} />
                    <Say x={57} y={60} bold>
                      {title}
                    </Say>
                    {i === 0 ? (
                      <>
                        <Match />
                        {[0, 1, 2, 3, 4].map((n) => (
                          <Box
                            key={n}
                            x={57 + n * 38}
                            y={197}
                            w={33}
                            h={28}
                            fill={n === 2 ? "var(--shade)" : "none"}
                          />
                        ))}
                        <Say x={57} y={260} size={19}>
                          Who made the pass?
                        </Say>
                        <Box x={57} y={274} w={186} h={39} />
                        <Say x={68} y={300} size={19}>
                          #8 Midfield ⌄
                        </Say>
                      </>
                    ) : i === 1 ? (
                      <>
                        <circle
                          cx="150"
                          cy="111"
                          r="29"
                          stroke={graphite}
                          fill="none"
                          strokeWidth="2"
                        />
                        <Portrait x={125} y={85} variant={1} />
                        <path
                          d="M112 155l60 -2 -43 5 57 -2"
                          fill="none"
                          stroke={graphite}
                        />
                        {[
                          "Show highlights",
                          "Show statistics",
                          "Show full name",
                        ].map((t, n) => (
                          <g key={t}>
                            <Say x={57} y={207 + n * 46} size={18}>
                              {t}
                            </Say>
                            <Box
                              x={201}
                              y={189 + n * 46}
                              w={40}
                              h={21}
                              r={11}
                              fill={n === 2 ? "white" : "var(--shade)"}
                            />
                            <circle
                              cx={n === 2 ? 212 : 230}
                              cy={200 + n * 46}
                              r={7}
                              fill={graphite}
                            />
                          </g>
                        ))}
                      </>
                    ) : (
                      <>
                        <Box x={56} y={78} w={189} h={34} />
                        <Say x={66} y={101} size={17}>
                          Position / Region +
                        </Say>
                        {[0, 1, 2].map((n) => (
                          <g key={n}>
                            <Box x={57} y={130 + n * 68} w={51} h={50} />
                            <Portrait x={57} y={130 + n * 68} variant={n} />
                            <path
                              transform={`translate(121 ${139 + n * 68})`}
                              d="M0 0l74 -1 -53 3 70 -2M1 11l58 -1 -39 3 47 -1"
                              stroke={graphite}
                              fill="none"
                            />
                            <Line
                              x1={122}
                              y1={166 + n * 68}
                              x2={174}
                              y2={166 + n * 68}
                              color={graphite}
                            />
                          </g>
                        ))}
                      </>
                    )}
                    <Box
                      x={57}
                      y={334}
                      w={186}
                      h={41}
                      fill="var(--shade)"
                      r={15}
                    />
                    <Say x={150} y={361} size={19} anchor="middle" bold>
                      {["Approve clip", "Save choices", "Contact academy"][i]}
                    </Say>
                  </g>
                  <Say
                    x={142}
                    y={450}
                    anchor="middle"
                    size={23}
                    color={graphite}
                    bold
                  >
                    {note}
                  </Say>
                </Paper>
              </div>
            </div>
            <figcaption>
              <h3 className="mt-5 mb-2 text-xl font-semibold">{role}</h3>
              <p className="text-slate-600 leading-relaxed">{description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
