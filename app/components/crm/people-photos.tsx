"use client";

// The page's human side: real-looking photos (made in Higgsfield) of the kinds of business Endpoint Leads works for,
// from a gym to a clinic, a salon or a car showroom. One wide photo sits above the problem section; further down, a
// bento grid shows a different business in every tile. Each photo carries a small floating card from the app, so the picture and the product meet.
// Every name and number is sample data.

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import {
  Buildings,
  CalendarCheck,
  Phone,
  Sparkle,
  Trophy,
  UserCirclePlus,
} from "@phosphor-icons/react/dist/ssr";
import Reveal from "../reveal";
import { WhatsAppIcon } from "./crm-ui";

/** A small white card from the app, floating on a photo: an icon on its tone, a title and a line. */
function Chip({ icon, tone, title, line, className = "", i = 0 }: { icon: ReactNode; tone: string; title: string; line: string; className?: string; i?: number }) {
  return (
    <div className={`pw-in absolute z-10 ${className}`} style={{ "--i": i } as CSSProperties}>
      <div className="pw-float flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 py-2 pl-2 pr-3.5 shadow-[0_18px_40px_-16px_rgba(17,17,19,0.55)] backdrop-blur transition-transform duration-500 group-hover:-translate-y-1" style={{ "--f": `${-i * 1.3}s` } as CSSProperties}>
        <span className="grid size-8 shrink-0 place-items-center rounded-xl" style={{ backgroundColor: `${tone}1a`, color: tone }}>
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block whitespace-nowrap text-[12.5px] font-semibold leading-tight text-gray-900">{title}</span>
          <span className="block whitespace-nowrap text-[11px] leading-tight text-gray-500">{line}</span>
        </span>
      </div>
    </div>
  );
}

/** The short version for the business grid: one pill with the icon and the title only, so it covers little of the photo. */
function Pill({ icon, tone, title, className = "", i = 0 }: { icon: ReactNode; tone: string; title: string; className?: string; i?: number }) {
  return (
    <div className={`pw-in absolute z-10 ${className}`} style={{ "--i": i } as CSSProperties}>
      <div className="pw-float flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 py-1 pl-1 pr-3 shadow-[0_12px_28px_-14px_rgba(17,17,19,0.55)] backdrop-blur transition-transform duration-500 group-hover:-translate-y-1" style={{ "--f": `${-i * 1.3}s` } as CSSProperties}>
        <span className="grid size-6 shrink-0 place-items-center rounded-full" style={{ backgroundColor: `${tone}1a`, color: tone }}>
          {icon}
        </span>
        <span className="whitespace-nowrap text-[12px] font-semibold leading-none text-gray-900">{title}</span>
      </div>
    </div>
  );
}

/** One step of the flow on the big photo: the app's card, with a dot on the line that joins the steps. */
function Step({ icon, tone, title, line, i, last = false }: { icon: ReactNode; tone: string; title: string; line: string; i: number; last?: boolean }) {
  return (
    <li className="pw-in relative flex items-center gap-3 pl-6" style={{ "--i": i } as CSSProperties}>
      {/* the line down to the next step, and this step's dot on it */}
      {last ? null : <span aria-hidden="true" className="absolute left-[7px] top-1/2 h-[calc(100%+12px)] w-0.5 bg-white/70" />}
      <span aria-hidden="true" className="absolute left-0 top-1/2 size-4 -translate-y-1/2 rounded-full border-[3px] border-white shadow-sm" style={{ backgroundColor: tone }} />
      <div className="flex w-full items-center gap-3 rounded-2xl border border-white/70 bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-16px_rgba(17,17,19,0.55)] backdrop-blur transition-transform duration-500 group-hover:translate-x-1">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl" style={{ backgroundColor: `${tone}1a`, color: tone }}>
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-[13.5px] font-semibold leading-tight text-gray-900">{title}</span>
          <span className="block truncate text-[11.5px] leading-tight text-gray-500">{line}</span>
        </span>
      </div>
    </li>
  );
}

/**
 * The section above the problems: a short heading, then a tall photo of a fitness studio owner at her front desk. On
 * the photo, the three steps the app took for her today, in one tidy column joined by a line.
 */
export function StoryPhoto() {
  return (
    <section className="px-4 py-10 sm:px-10 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-10">
        <div className="flex flex-col items-center gap-3 text-center sm:gap-4">
          <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-[12.5px] font-medium text-[#111113] sm:text-[13px]">A day with Endpoint Leads</span>
          <h2 className="max-w-3xl text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.1rem,4.2vw,3.25rem)]">
            You serve your customers. The AI handles the leads.
          </h2>
        </div>
        <Reveal className="group relative h-[460px] overflow-hidden rounded-[26px] sm:h-[560px] sm:rounded-[34px] lg:h-[620px]">
          <Image
            src="/people/biz-big.webp"
            alt="A fitness studio owner checking her phone at the front desk while a client waits"
            fill
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="object-cover object-[62%_center] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.03]"
          />
          {/* a soft shade under the steps, so they read on the photo */}
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,19,0.38)_0%,rgba(17,17,19,0.12)_40%,transparent_65%)] max-sm:bg-[linear-gradient(180deg,transparent_35%,rgba(17,17,19,0.5)_100%)]" />
          <ol className="absolute bottom-5 left-4 right-4 flex flex-col gap-3 sm:bottom-auto sm:left-10 sm:right-auto sm:top-1/2 sm:w-[320px] sm:-translate-y-1/2 sm:gap-4">
            <Step i={0} tone="#25D366" icon={<WhatsAppIcon size={18} />} title="New enquiry" line="Ayesha Malik · membership plans" />
            <Step i={1} tone="#6719FC" icon={<Sparkle weight="fill" className="size-[18px]" />} title="Lead qualified by AI" line="Wants a 3-month plan" />
            <Step i={2} tone="#17B26A" icon={<CalendarCheck weight="fill" className="size-[18px]" />} title="Trial session booked" line="Today, 6:00 pm" last />
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

const tiles: {
  src: string;
  alt: string;
  caption: string;
  /** the kind of business, shown on the photo */
  kind: string;
  area: string;
  chip: { icon: ReactNode; tone: string; title: string; line: string };
  /** put the pill at the top right instead of the top left */
  chipRight?: boolean;
  /** where the photo is anchored when it fills its tile, so no head is cut off */
  focus?: string;
}[] = [
  {
    src: "/people/world-buyer.webp",
    alt: "A businesswoman in an office lobby smiling as she reads a message on her phone",
    caption: "A customer asks a question",
    kind: "Your customers",
    area: "col-span-2 row-span-2 lg:col-span-1 lg:col-start-1 lg:row-start-1",
    chip: { icon: <WhatsAppIcon size={16} />, tone: "#25D366", title: "New enquiry", line: "Amara Okafor" },
  },
  {
    src: "/people/world-gym.webp",
    alt: "A gym trainer shaking hands with a new member",
    caption: "A gym signs up a new member",
    kind: "Gyms",
    area: "col-span-2 lg:col-start-2 lg:row-start-1",
    chip: { icon: <UserCirclePlus weight="fill" className="size-4" />, tone: "#6719FC", title: "Lead assigned", line: "To Hamza" },
    chipRight: true,
    focus: "object-top",
  },
  {
    src: "/people/mix-clinic.webp",
    alt: "A clinic receptionist on a headset call at the front desk",
    caption: "A clinic books an appointment",
    kind: "Clinics",
    area: "lg:col-start-4 lg:row-start-1",
    chip: { icon: <Phone weight="fill" className="size-4" />, tone: "#0BA5EC", title: "Appointment booked", line: "Thu, 11:00 am" },
  },
  {
    src: "/people/mix-cars.webp",
    alt: "A car salesman in a suit handing keys to a happy customer",
    caption: "A showroom closes a sale",
    kind: "Car showrooms",
    area: "lg:col-start-2 lg:row-start-2",
    chip: { icon: <Trophy weight="fill" className="size-4" />, tone: "#F79009", title: "Deal closed", line: "Car sold today" },
  },
  {
    src: "/people/world-salon3.webp",
    alt: "A salon owner at her reception checking bookings on a tablet",
    caption: "A salon fills its week",
    kind: "Salons",
    chipRight: true,
    focus: "object-[70%_top]",
    area: "col-span-2 lg:col-start-3 lg:row-start-2",
    chip: { icon: <Buildings weight="fill" className="size-4" />, tone: "#17B26A", title: "18 bookings", line: "This week" },
  },
];

/**
 * The bento grid: five businesses that live on their leads, each with a floating card from the app. Pointing at a photo
 * brings it in a little closer and lifts its card. Two columns on phones, four on laptops.
 */
export function PeopleBento() {
  return (
    <section className="px-4 py-8 sm:px-10 sm:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-10">
        <div className="flex flex-col items-center gap-3 text-center sm:gap-4">
          <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-[12.5px] font-medium text-[#111113] sm:text-[13px]">For every business</span>
          <h2 className="max-w-3xl text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.1rem,4.2vw,3.25rem)]">
            Built for every business that gets leads
          </h2>
        </div>
        <Reveal className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:grid-cols-4 lg:grid-rows-[300px_300px] lg:gap-4">
          {tiles.map((t, i) => (
            <figure key={t.src} className={`group relative overflow-hidden rounded-[22px] bg-gray-100 sm:rounded-[26px] ${t.area}`}>
              <Image src={t.src} alt={t.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${t.focus ?? ""}`} />
              <Pill i={i} className={t.chipRight ? "right-3 top-3 sm:right-4 sm:top-4" : "left-3 top-3 sm:left-4 sm:top-4"} icon={t.chip.icon} tone={t.chip.tone} title={t.chip.title} />
              {/* the kind of business, as one short frosted label at the foot of the photo */}
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(180deg,transparent,rgba(17,17,19,0.35))]" />
              <figcaption className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
                <span className="sr-only">{t.caption}. </span>
                <span aria-hidden="true" className="inline-flex items-center rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur-md sm:text-[13px]">
                  {t.kind}
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
