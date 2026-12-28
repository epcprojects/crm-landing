"use client";

// "Built for every business that gets leads", laid out as a row of photo cards that open one at a time: the heading on
// the left, a short line on the right, then five businesses. The open card is wide and shows a customer's message and
// what happens next; the others stay narrow with their name. A counter and two arrows sit underneath, and the cards move
// on by themselves every few seconds until a visitor points at them. The old bento grid (PeopleBento) is kept as it was.
// Every name and message is sample data.

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Globe, Phone } from "@phosphor-icons/react/dist/ssr";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./crm-ui";

const cards: {
  src: string;
  alt: string;
  kind: string;
  /** where the message came from, with its real icon */
  source: string;
  icon: ReactNode;
  quote: string;
  next: string;
  /** where the photo is anchored, so no head is cut off */
  focus?: string;
}[] = [
  {
    src: "/people/keys.webp",
    alt: "An estate agent handing the keys of a new home to a young couple",
    kind: "Real estate",
    source: "Instagram DM",
    icon: <InstagramIcon size={15} />,
    quote: "“Could we see the apartment this Saturday?”",
    next: "Maya will confirm a viewing time with the owner.",
    focus: "object-[40%_30%]",
  },
  {
    src: "/people/world-gym.webp",
    alt: "A gym trainer shaking hands with a new member",
    kind: "Gyms",
    source: "WhatsApp",
    icon: <WhatsAppIcon size={15} />,
    quote: "“Can I book a free trial class?”",
    next: "Hamza gets the lead and books a trial for 6 pm.",
    focus: "object-top",
  },
  {
    src: "/people/world-salon3.webp",
    alt: "A salon owner at her reception checking bookings on a tablet",
    kind: "Salons",
    source: "Phone call",
    icon: <Phone weight="fill" className="size-[15px] text-[#0BA5EC]" />,
    quote: "“Is there a slot on Friday evening?”",
    next: "Sara books the slot and sends a reminder the day before.",
    focus: "object-[70%_top]",
  },
  {
    src: "/people/mix-cars.webp",
    alt: "A car salesman in a suit handing keys to a happy customer",
    kind: "Dealerships",
    source: "Facebook message",
    icon: <FacebookIcon size={15} />,
    quote: "“Can I take this model for a test drive?”",
    next: "Alex will arrange a test drive at the nearest showroom.",
    focus: "object-[50%_30%]",
  },
  {
    src: "/people/world-agency.webp",
    alt: "A mixed agency team of four looking at a laptop together in their office",
    kind: "Agencies",
    source: "Website form",
    icon: <Globe weight="bold" className="size-[15px] text-[#17B26A]" />,
    quote: "“Can you send a quote for our new website?”",
    next: "Omar gets the lead and sends the quote the same day.",
    focus: "object-[45%_30%]",
  },
];

/** how long each card stays open before the next one opens, in milliseconds */
const STAY = 5000;

export function PeopleGallery() {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  // bumped whenever a card opens, so the progress bar restarts from empty
  const [run, setRun] = useState(0);
  const still = useRef(false);

  const show = useCallback((i: number) => {
    setOpen((i + cards.length) % cards.length);
    setRun((r) => r + 1);
  }, []);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // move on by itself, unless the visitor is pointing at the cards or asked for less motion
  useEffect(() => {
    if (paused || still.current) return;
    const t = window.setTimeout(() => show(open + 1), STAY);
    return () => window.clearTimeout(t);
  }, [open, paused, run, show]);

  return (
    <section id="businesses" className="px-4 py-8 sm:px-10 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-8">
        {/* heading on the left, the short line on the right */}
        <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <h2 className="max-w-[16ch] text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.1rem,4.2vw,3.25rem)]">
            Built for every business that gets leads
          </h2>
          <p className="max-w-[330px] text-[15px] leading-relaxed text-[#5b5b66] sm:text-base lg:mt-2">
            From a first viewing to a trial class, Endpoint Leads helps your team see who’s interested, who’s following up and what happens next.
          </p>
        </div>

        {/* the cards: one open and wide, the rest narrow. In a column on phones, in a row from tablets up */}
        <div
          className="flex h-[640px] flex-col gap-2.5 sm:h-[420px] sm:flex-row sm:gap-2.5 lg:h-[440px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {cards.map((c, i) => {
            const on = i === open;
            return (
              <button
                key={c.src}
                type="button"
                onClick={() => show(i)}
                aria-expanded={on}
                aria-label={on ? `${c.kind}: ${c.quote} ${c.next}` : `Show ${c.kind}`}
                className={`group relative min-h-0 min-w-0 overflow-hidden rounded-[22px] bg-gray-200 text-left outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#6719FC] focus-visible:ring-offset-2 sm:rounded-[24px] ${
                  on ? "flex-[3.4_1_0%]" : "flex-[1_1_0%] cursor-pointer"
                }`}
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${c.focus ?? ""}`}
                />
                {/* shade so the white text reads: darker at the foot, and over the whole of a closed card */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${on ? "bg-[linear-gradient(180deg,rgba(17,17,19,0.28)_0%,transparent_28%,transparent_42%,rgba(17,17,19,0.78)_100%)]" : "bg-[linear-gradient(180deg,rgba(17,17,19,0.12)_0%,rgba(17,17,19,0.55)_100%)]"}`}
                />

                {/* open card: the business at the top left, the message and what happens next at the foot */}
                <span aria-hidden="true" className={`absolute left-4 top-4 inline-flex items-center rounded-full border border-white/25 bg-[#111113]/45 shadow-[0_6px_18px_-8px_rgba(17,17,19,0.6)] px-3.5 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md transition-opacity duration-300 sm:left-5 sm:top-5 sm:text-[14px] ${on ? "opacity-100 delay-300" : "opacity-0"}`}>
                  {c.kind}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-5 bottom-5 flex flex-col gap-3 transition-[opacity,transform] duration-500 sm:inset-x-6 sm:bottom-6 sm:min-w-[340px] ${on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-3 opacity-0"}`}
                >
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/70 bg-white/95 py-1 pl-1 pr-3 shadow-[0_12px_28px_-14px_rgba(17,17,19,0.55)] backdrop-blur">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#f3f4f6]">{c.icon}</span>
                    <span className="whitespace-nowrap text-[12px] font-semibold leading-none text-gray-900">{c.source}</span>
                  </span>
                  <span className="max-w-[440px] text-[1.4rem] font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-[1.75rem]">{c.quote}</span>
                  <span className="h-px w-full bg-white/30" />
                  <span className="text-[13px] leading-snug text-white/90 sm:text-[14px]">{c.next}</span>
                </span>

                {/* closed card: the name at the foot */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2 bottom-4 flex justify-center transition-opacity max-sm:left-4 max-sm:justify-start sm:bottom-5 ${on ? "opacity-0 duration-100" : "opacity-100 duration-300 delay-200"}`}
                >
                  <span className="inline-flex items-center whitespace-nowrap rounded-full border border-white/25 bg-[#111113]/45 shadow-[0_6px_18px_-8px_rgba(17,17,19,0.6)] px-3 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-md sm:text-[13px]">{c.kind}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* the counter with its progress line, and the arrows */}
        <div className="flex items-center justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {/* the number of the open card, large, then the total and its name */}
            <span className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[20px] font-semibold leading-none tracking-[-0.02em] text-[#111113]">{String(open + 1).padStart(2, "0")}</span>
              <span className="text-[13px] text-[#9a9aa3]">/ {String(cards.length).padStart(2, "0")}</span>
            </span>
            {/* one short bar per card: the passed ones full, the open one filling while it stays open, the rest empty.
                Each bar is a button with a taller hit area, so it can be used to jump to its card */}
            <span className="flex items-center gap-1.5">
              {cards.map((c, i) => (
                <button key={c.src} type="button" onClick={() => show(i)} aria-label={`Show ${c.kind}`} aria-current={i === open} className="group/bar flex h-11 items-center">
                  <span className={`relative block h-1 overflow-hidden rounded-full bg-black/10 transition-[width,background-color] duration-500 group-hover/bar:bg-black/20 ${i === open ? "w-12 sm:w-14" : "w-5 sm:w-7"}`}>
                    {i < open && <span className="absolute inset-0 rounded-full bg-[#6719FC]/45" />}
                    {i === open && (
                      <span
                        key={run}
                        className="gallery-progress absolute inset-0 rounded-full bg-[#6719FC]"
                        style={{ animationDuration: `${STAY}ms`, animationPlayState: paused ? "paused" : "running" }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => show(open - 1)}
              aria-label="Previous business"
              className="grid size-11 place-items-center rounded-full border border-black/10 bg-white text-[#111113] transition-[background-color,transform] duration-200 hover:bg-[#f3f4f6] active:scale-95"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => show(open + 1)}
              aria-label="Next business"
              className="grid size-11 place-items-center rounded-full border border-black/10 bg-white text-[#111113] transition-[background-color,transform] duration-200 hover:bg-[#f3f4f6] active:scale-95"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
