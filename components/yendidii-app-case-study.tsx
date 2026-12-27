"use client";
import { useState, useRef } from "react";
import { file, guestStart, hostStart, prototypePath } from "@/lib/yendidii";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ZoomIn, X, Play } from "lucide-react";
import { ProjectFacts } from "./project-facts";

const store = "https://apps.apple.com/us/app/yendidii/id6768815620";

const src = (id: string) => "/images/yendidii-figma/" + id + ".png";
const pages = [
  ["Cover", "35-2"],
  ["Read me", "34-2"],
  ["Foundations", "32-2"],
  ["Components", "2-4"],
  ["Lo-fi wireframes", "2-5"],
  ["Hi-fi screens", "2-6"],
  ["Reference", "36-296"],
];
const sections = [
  ["story", "Design decisions"],
  ["prototype", "Prototyping"],
  ["foundations", "Foundations"],
  ["components", "Components"],
  ["wireframes", "Lo-fi wireframes"],
  ["screens", "Hi-fi screens"],
  ["handoff", "Handoff"],
  ["release", "After launch"],
];
const groups = [
  [
    "Guest · Discover",
    "G",
    1,
    "I put the host, time, price per seat and remaining places beside the meal. The map gives guests a neighborhood to plan around while keeping the exact address private.",
    "Home",
    "Explore map",
    "Event details",
    "Host profile",
  ],
  [
    "Guest · Book",
    "G",
    5,
    "Guests can change the seat count, review the total and write a private note to the host before paying. The reservation alert takes them straight to their seats.",
    "Secure your seat",
    "Reservation alert",
    "Empty cart",
    "Empty watchlist",
    "Notifications",
  ],
  [
    "Guest · Seats & messages",
    "G",
    10,
    "A guest arriving at the door needs a pass quickly. I put View pass on the booking card so they can skip the full itinerary. Directions and a message shortcut stay together in the details.",
    "Upcoming seats",
    "No upcoming seats",
    "Seat details",
    "Guest pass",
    "Messages",
    "Chat with host",
  ],
  [
    "Guest · Profile & settings",
    "G",
    16,
    "I separated what a guest shares with the community from what they use to manage their account. The public profile shows tastes and tables joined. Allergies and reward stamps stay off it.",
    "Profile",
    "Personal information",
    "Privacy and security",
    "Payment methods",
    "Location",
    "Public guest profile",
  ],
  [
    "Host · Dashboard",
    "H",
    1,
    "A host opening the app before dinner needs the guest list. After dinner they may want to check a payout. I kept bookings one tap away and gave earnings their own view with date filters.",
    "Kitchen dashboard",
    "Business overview",
    "Host notifications",
    "Host training",
  ],
  [
    "Host · Events & bookings",
    "H",
    5,
    "Hosts set the terms when they post an event. A pending booking puts the seat count and guest note beside Accept and Decline. At the door, a successful scan shows how many people to admit.",
    "Create an event",
    "Pending bookings",
    "Camera permission",
    "Scan a pass",
    "Checked in",
  ],
  [
    "Host · Kitchen",
    "H",
    10,
    "The calendar answers “Am I hosting today?” The list lets a cook plan several dates at once. The kitchen profile keeps recurring details like the address and bio separate from each event.",
    "Weekly schedule",
    "Host days",
    "Kitchen settings",
  ],
  [
    "Onboarding & sign in",
    "O",
    0,
    "I gave curious guests a way to explore from the welcome screen. Food preferences can wait. People who want to host have a separate path for cooking experience and identity checks.",
    "Launch still",
    "Akwaaba",
    "Enter email",
    "Verify code",
    "Your name",
    "Food preferences",
    "Location permission",
    "Hosting experience",
    "Identity verification",
  ],
] as const;
type Frame = { id: string; name: string };
const journeys = groups.map(
  ([name, prefix, start, description, ...labels], index) => ({
    name,
    description,
    wire: { id: "Wire" + index, name: name + " wireframes" },
    frames: labels.map((name, i) => ({
      id: prefix + "-" + String(start + i).padStart(2, "0"),
      name,
    })),
  }),
);
const all = journeys.flatMap((j) => j.frames);
const flows = [
  [
    "Discover & book",
    guestStart,
    "Find Jollof & Highlife Night, review the host and reserve a seat. Look for the handoff from payment to Your Seats.",
    "G-01 G-03 G-05 G-06 G-10 G-12 G-13",
  ],
  [
    "Onboarding & sign in",
    "37-2006",
    "The intro advances after 5.5 seconds. Try email sign-in and watch the two-second code check. The location prompt illustrates the iOS permission request.",
    "O-00 O-01 O-02 O-03 O-04 O-05 O-06 O-07 O-08",
  ],
  [
    "Host dashboard & bookings",
    hostStart,
    "Start in the kitchen dashboard. Explore how a host posts an event, then open Bookings to see what they know before accepting a guest.",
    "H-01 H-05 H-06 H-10 H-11",
  ],
  [
    "Guest profile & settings",
    "22-816",
    "Open Privacy & Security to review account protection. Compare the information in the account with the public guest profile.",
    "G-16 G-17 G-18 G-19 G-20 G-21",
  ],
  [
    "Scan guest passes",
    "24-1545",
    "Start with camera permission. The prototype simulates a scan after 1.5 seconds. Check the seat count, then choose Scan next pass or Done.",
    "H-07 H-08 H-09",
  ],
];
const boards = ["Cards", "Controls", "Navigation", "Icons", "Sample"].map(
  (id, i) => ({
    id,
    name: [
      "Event cards",
      "Controls",
      "Navigation",
      "Icons",
      "Sample photography",
    ][i],
  }),
);
const action =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#963b17] px-5 py-3 text-sm font-semibold text-white hover:bg-[#752d12]";
const link =
  "inline-flex items-center gap-1 py-3 text-sm font-semibold text-teal-800 hover:underline";
const label = "text-xs uppercase font-bold tracking-[.15em] text-[#963b17]";
const copy = "max-w-[730px] text-lg leading-relaxed text-slate-600";
const panel = "rounded-3xl bg-[#f8e4dd] overflow-hidden";
const block = "scroll-mt-40 border-t border-slate-200 py-14 md:py-20";
function Heading({
  index,
  title,
  children,
}: {
  index: number;
  title: string;
  children: string;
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
function Live({
  page,
  node,
  flow,
}: {
  page?: number;
  node?: string;
  flow?: string;
}) {
  const [open, set] = useState(false);
  const [name, id] = page !== undefined ? pages[page] : [flow!, node!];
  const path = flow ? prototypePath(id) : "/design" + file + id;
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          className={action}
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {!open && <Play size={15} aria-hidden />}
          {open
            ? "Close preview"
            : flow
              ? "Play prototype"
              : "Load live design"}
        </button>
        <a
          href={"https://www.figma.com" + path}
          target="_blank"
          rel="noreferrer"
          className={link}
        >
          {flow ? "Open full screen" : name + " in Figma"}{" "}
          <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      {open && (
        <iframe
          key={path}
          className="mt-4 h-[min(78vh,820px)] w-full rounded-2xl border bg-zinc-100"
          title={"YenDidii · " + name}
          allowFullScreen
          src={
            "https://embed.figma.com" +
            path +
            "&embed-host=thomasboyeasante&viewport-controls=true"
          }
        />
      )}
    </div>
  );
}
function Prototype() {
  const [active, set] = useState(0);
  const [title, node, task, list] = flows[active];
  const frames = list.split(" ").map((id) => all.find((f) => f.id === id)!);
  return (
    <div className="grid items-center gap-7 md:grid-cols-[4fr_6fr]">
      <div>
        {flows.map(([name], i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => set(i)}
            className={
              "flex w-full items-center gap-4 rounded-xl p-4 text-left font-medium " +
              (active === i ? "bg-[#3d251e] text-white" : "hover:bg-orange-50")
            }
          >
            <span className="font-mono text-sm">0{i + 1}</span>
            {name}
          </button>
        ))}
        <p className="mt-6 leading-relaxed text-slate-700" aria-live="polite">
          {task}
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Figma may require sign-in. Select a screen to step through the stills
          here.
        </p>
      </div>
      <div className={panel + " p-3 md:p-6"}>
        <div className="grid grid-cols-3 items-center gap-3 md:gap-5">
          {frames.slice(0, 3).map((f, i) => (
            <Preview key={f.id} frames={frames} index={i} />
          ))}
        </div>
        <Live node={node} flow={title} />
      </div>
    </div>
  );
}
function Preview({
  frames,
  index = 0,
  board = false,
}: {
  frames: Frame[];
  index?: number;
  board?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const [at, set] = useState(index);
  const item = frames[index],
    current = frames[at];
  const move = (i: number) => {
    set((i + frames.length) % frames.length);
    scroll.current?.scrollTo(0, 0);
  };
  return (
    <>
      <button
        aria-label={"Enlarge " + item.name}
        className="group relative block w-full"
        onClick={() => {
          move(index);
          dialog.current?.showModal();
        }}
      >
        <img
          loading="lazy"
          src={src(item.id)}
          alt={item.name}
          className={
            board
              ? "w-full rounded-xl"
              : "aspect-[402/874] w-full rounded-[9%/4%] object-cover object-top shadow-lg ring-1 ring-black/10"
          }
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-white p-2 text-black opacity-0 shadow group-hover:opacity-100 group-focus-visible:opacity-100">
          <ZoomIn size={16} />
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={item.name + " gallery"}
        className="m-auto max-h-[94dvh] w-[95vw] rounded-2xl bg-white backdrop:bg-black/70 md:max-w-[1100px]"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(at + 1);
          if (e.key === "ArrowLeft") move(at - 1);
        }}
      >
        <div className="flex items-center justify-between gap-2 px-4 py-2 text-sm font-medium">
          <span aria-live="polite">
            {current.name} · {at + 1}/{frames.length}
          </span>
          <div className="flex items-center">
            {frames.length > 1 && (
              <>
                <button
                  className="size-11 text-xl"
                  aria-label="Previous frame"
                  onClick={() => move(at - 1)}
                >
                  ←
                </button>
                <button
                  className="size-11 text-xl"
                  aria-label="Next frame"
                  onClick={() => move(at + 1)}
                >
                  →
                </button>
              </>
            )}
            <button
              className="grid size-11 place-items-center"
              aria-label="Close gallery"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
        </div>
        <div
          ref={scroll}
          className="max-h-[80dvh] overflow-auto bg-stone-100 p-3"
          tabIndex={0}
        >
          <a
            href={src(current.id)}
            target="_blank"
            rel="noreferrer"
            title="Open original size"
          >
            <img
              loading="lazy"
              className="mx-auto cursor-zoom-in"
              src={src(current.id)}
              alt={current.name}
            />
          </a>
        </div>
      </dialog>
    </>
  );
}
function Journey({ wire = false }: { wire?: boolean }) {
  const [active, set] = useState(0);
  const j = journeys[active];
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
      <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
        {journeys.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            className={
              "rounded-xl px-4 py-3 text-left text-sm font-medium " +
              (active === i
                ? "bg-[#3d251e] text-white"
                : "bg-stone-50 hover:bg-orange-50")
            }
            onClick={() => set(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="rounded-2xl bg-[#faf5f2] p-5 md:p-8">
        <h3 className="text-xl font-semibold">{j.name}</h3>
        <p className="mb-6 mt-2 leading-relaxed text-slate-700">
          {j.description}
        </p>
        {wire ? (
          <Preview frames={journeys.map((j) => j.wire)} index={active} board />
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-8">
            {j.frames.map((f, i) => (
              <figure key={f.id}>
                <Preview frames={j.frames} index={i} />
                <figcaption className="mt-4 text-sm">
                  <span className="font-mono text-[#963b17]">{f.id}</span>{" "}
                  {f.name}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export function YenDidiiAppCaseStudy() {
  const [board, setBoard] = useState(0);
  return (
    <article className="mx-auto max-w-[1248px] px-6 pb-24 pt-48 text-slate-900 md:px-12 md:pt-56">
      <header className="mb-10 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className={label}>iOS · Shared dining in Ghana</p>
          <h1 className="mt-4 text-6xl font-semibold tracking-tighter md:text-8xl">
            YenDidii
          </h1>
          <p className="my-6 max-w-xl text-xl leading-relaxed text-slate-700">
            What would you want to know before joining a stranger for dinner? I
            designed and built YenDidii so guests can get to know a host,
            reserve a seat and find their way to the table.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a className={action} href="#prototype">
              <Play size={16} />
              Try the prototype
            </a>
            <a className={link} href={store}>
              View on App Store ↗
            </a>
          </div>
        </div>
        <div
          className={
            panel +
            " flex aspect-[1.18] items-start justify-center gap-[5%] bg-gradient-to-br from-[#fcebe4] to-[#e1ae99] pt-[8%]"
          }
        >
          {["G-01", "H-01"].map((id, i) => (
            <img
              key={id}
              className={
                "w-[39%] rounded-[11%/5%] border-[4px] border-[#3d251e] shadow-2xl " +
                (i ? "mt-[8%]" : "")
              }
              src={src(id)}
              alt={
                i
                  ? "Host dashboard with bookings and income"
                  : "Jollof & Highlife Night on the discovery feed"
              }
            />
          ))}
        </div>
      </header>
      <ProjectFacts
        facts={[
          { label: "My role", value: "Product designer & developer" },
          { label: "Timeline", value: "January – December 2026" },
          { label: "Design", value: "Figma · iPhone 16 Pro" },
          { label: "Development", value: "React Native, Expo & Supabase" },
        ]}
      />
      <nav
        aria-label="Case study sections"
        className="mb-10 flex flex-wrap gap-x-6"
      >
        {sections.map(([id, name]) => (
          <a key={id} href={"#" + id} className={link}>
            {name} ↓
          </a>
        ))}
      </nav>
      <section className={block} id="story">
        <Heading index={0} title="From ordering food to joining a table">
          My first build had a cart, portions and a Cooking Now feed. It was
          easy to imagine ordering a meal and staying home. I shared early
          screens with potential users in Ghana over WhatsApp and followed up on
          voice and video calls. Those conversations helped me focus on what
          guests and hosts each need to know before they say yes.
        </Heading>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            [
              "G-03",
              "Before booking",
              "I put the host beside the meal and showed the neighborhood, time and seats left. Guests can judge the trip without seeing a private home address.",
            ],
            [
              "H-06",
              "Before accepting",
              "I paired the party size with the guest’s note. The host can check capacity and dietary requests in the same place they accept or decline.",
            ],
            [
              "G-12",
              "After confirmation",
              "Once the host confirms, the guest gets the street address, directions and a way to message the host. The pass connects that reservation to check-in.",
            ],
          ].map(([id, title, desc]) => (
            <div key={id}>
              <div className={panel + " px-[17%] py-7"}>
                <Preview frames={all.filter((f) => f.id === id)} />
              </div>
              <h3 className="mb-2 mt-6 text-xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className={block} id="prototype">
        <Heading index={1} title="Try both sides of a reservation">
          Choose one of five starting points, then press Play prototype. Start
          as a guest booking a seat, then switch to the host’s scanner to see
          how the same pass works at the door.
        </Heading>
        <Prototype />
        <details className="mt-6 border-y py-5">
          <summary className="cursor-pointer font-medium">
            Interaction details and native iOS behavior
          </summary>
          <div className="mt-4 grid gap-5 text-slate-600 md:grid-cols-2">
            <p>
              Forward steps push left. Sheets enter from above, alerts dissolve
              and tabs switch immediately. On longer screens the content scrolls
              beneath fixed controls in the 402 × 874 viewport.
            </p>
            <p>
              The design shows the states around Apple Maps, the Stripe payment
              sheet, location access and the camera. Payment and scanning are
              demonstrations. Both wireframes and finished designs have the five
              flows under Present in Figma.
            </p>
          </div>
        </details>
      </section>
      <section className={block} id="foundations">
        <Heading index={2} title="A shared visual language for two roles">
          I used warm surfaces to frame the food photography and reserved the
          burnt orange accent for actions like Book a Seat and Accept. A
          confirmed reservation pairs green with a written status so the meaning
          survives without color.
        </Heading>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="grid grid-cols-3 gap-4">
            {[
              ["Canvas", "F8E4DD"],
              ["Card", "FDFAF8"],
              ["Accent", "C25327"],
              ["Primary", "3D251E"],
              ["Success", "006A3C"],
              ["Danger", "B3261E"],
            ].map(([name, hex]) => (
              <div key={name}>
                <div
                  className="mb-2 h-16 rounded-xl border border-black/5"
                  style={{ backgroundColor: "#" + hex }}
                />
                {name}
                <p className="font-mono text-xs text-slate-600">#{hex}</p>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-5">
            <div className="w-24 shrink-0 border">
              <Preview
                frames={[{ id: "Foundations", name: "Foundations board" }]}
                board
              />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold">Plus Jakarta Sans</h3>
              <p className="leading-relaxed text-slate-600">
                Separate styles for the amount, currency and date keep event
                cards readable across markets. Prices follow the event currency.
                The sample screens use US dollars, while events in Ghana use
                cedis.
              </p>
              <p className="mt-4 text-sm">
                Spacing 2–32 px · Radii 8 px to full · Three shadow styles
              </p>
            </div>
          </div>
        </div>
        <Live page={2} />
      </section>
      <section className={block} id="components">
        <Heading index={3} title="What changes when a guest becomes a host?">
          One account supports both roles. I kept the same headers, controls and
          list rows, then changed the bottom navigation to match the work. A
          guest reaches for Seats and Messages. A host needs Bookings, a
          shortcut to post an event and a kitchen schedule.
        </Heading>
        <div className="mb-5 flex flex-wrap gap-2">
          {boards.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={board === i}
              onClick={() => setBoard(i)}
              className={
                "rounded-full px-4 py-3 text-sm font-medium " +
                (board === i ? "bg-[#3d251e] text-white" : "bg-stone-100")
              }
            >
              {name}
            </button>
          ))}
        </div>
        <div className="rounded-3xl border bg-stone-50 p-4 md:p-8">
          <div className="mx-auto max-w-3xl [&>button>img]:max-h-[580px] [&>button>img]:object-contain">
            <Preview frames={boards} index={board} board />
          </div>
        </div>
        <Live page={3} />
      </section>
      <section className={block} id="wireframes">
        <Heading index={4} title="Tracing the paths in grayscale">
          Every wireframe shares a screen ID and layer names with its finished
          counterpart. Select a group to inspect its layout, then enlarge the
          board to compare states. In Your Seats, for example, an empty list
          offers a way back to discovery, while a confirmed seat puts the pass
          within reach.
        </Heading>
        <Journey wire />
        <Live page={4} />
      </section>
      <section className={block} id="screens">
        <Heading index={5} title="42 screens across eight journeys">
          Explore 21 guest screens, 12 host screens and 9 onboarding screens.
          Select any preview to see the full design, including content below the
          fold. Use the arrow keys to move through the group.
        </Heading>
        <Journey />
        <Live page={5} />
      </section>
      <section className={block} id="handoff">
        <Heading index={6} title="From the running app back to Figma">
          I rebuilt the high-fidelity frames from simulator captures and the app
          code. I used sample content throughout the file to keep real bookings,
          names and messages private. The reference page explains how to compare
          each frame with the running app.
        </Heading>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">Catching a mismatch</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              The app cut off the title “Host notifications.” I documented the
              discrepancy in the Read me and showed the full title in H-03. The
              handoff calls for important titles and button labels to wrap onto
              a second line.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              I matched color and type names to the app’s tokens. Layer names
              identify the control and its label, so a developer can locate a
              button or row within the same screen in either fidelity.
            </p>
          </div>
          <div className="rounded-2xl bg-stone-50 p-5">
            <h3 className={label}>Figma file index</h3>
            {pages.map(([name, node], i) => (
              <a
                key={name}
                className="flex items-center justify-between border-b py-3 text-sm font-medium hover:underline"
                target="_blank"
                rel="noreferrer"
                href={"https://www.figma.com/design" + file + node}
              >
                <span>
                  0{i}　{name}
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
        <details className="mt-6">
          <summary className="cursor-pointer font-medium">
            View the cover, Read me and reference note here
          </summary>
          <div className="mt-5 grid items-start gap-5 sm:grid-cols-3">
            {["Cover", "Guide", "Reference"].map((id, i) => (
              <div key={id}>
                <Preview
                  frames={[{ id, name: pages[[0, 1, 6][i]][0] }]}
                  board
                />
                <Live page={[0, 1, 6][i]} />
              </div>
            ))}
          </div>
        </details>
      </section>
      <section className={block} id="release">
        <Heading index={7} title="What changed after launch">
          I shipped YenDidii on iOS in December 2026. In version 1.0.2, I
          simplified booking updates to three moments a guest could act on.
          Confirmed means the host is expecting you. Doors open means it’s time
          to arrive. Once the event ends, guests can rate the experience or send
          a private thank-you.
        </Heading>
        <p className={copy}>
          My next usability check would start outside the host’s door. Can a
          guest find the pass without opening a message, and can the host verify
          the party size while the next group waits?
        </p>
        <a href={store} className={link + " mt-4"}>
          See the iOS release history ↗
        </a>
      </section>
      <div className="flex items-center justify-between gap-6 border-t pt-8">
        <Link className={link} href="/work/culdaet-audio">
          Next project · Voc Ryder <ArrowRight size={18} />
        </Link>
        <a className={link} href="#prototype">
          Back to prototype ↑
        </a>
      </div>
    </article>
  );
}
