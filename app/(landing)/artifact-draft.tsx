"use client";

// Draft sections with the content from the new landing page brief (the
// "Endpoint Leads" artifact). Each one sits next to the section it would
// replace, so both versions can be compared on the page; the old one is removed
// once a version is chosen. Sections the current page has no match for (the two
// AI assistants, how it works, the comparison) are new. The wording follows the
// brief as given.

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Check, Plus, X, Stack } from "@phosphor-icons/react/dist/ssr";
import { DemoButton } from "./demo-button";
import { ExplainerVideoButton } from "./explainer-video";
import FitScale from "./fit-scale";
import { officeLogos } from "./office-logos";
import { AppFrame, LeadsScreen } from "../components/dashboard-screens";
import { AgentBreakdown, NotesFollowUps, WaitingLeads } from "../components/problem-section";
import Reveal from "../components/reveal";
import { useContact } from "../components/contact";

/** Shows a small "draft" pill on every draft section, so the two versions are easy to tell apart. */
const SHOW_DRAFT_LABELS = true;

function Draft() {
  if (!SHOW_DRAFT_LABELS) return null;
  return (
    <span className="self-center rounded-full border border-dashed border-[#7a5af8] bg-[#f4f1ff] px-3 py-1 text-[12px] font-semibold text-[#5b3fd1]">
      Draft: new content
    </span>
  );
}

/** One word with the green underline that draws itself in. */
function Mark({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg aria-hidden="true" viewBox="0 0 240 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-3 left-0 h-[0.3em] w-full">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#4ade80" />
            <stop offset="1" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <path d="M4 14 C 60 6, 150 4, 236 9" pathLength={1} fill="none" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round" className="underline-draw" />
      </svg>
    </span>
  );
}

/** The same heading as the other sections: a grey pill, the headline and a line. */
function Head({ eyebrow, title, line, dark = false, draft = true, pillWhite = false }: { eyebrow?: string; title: ReactNode; line?: string; dark?: boolean; draft?: boolean; pillWhite?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center sm:gap-5">
      {draft && <Draft />}
      {eyebrow && (
        <span className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium sm:text-[13px] ${dark ? "bg-white/10 text-white" : pillWhite ? "bg-white text-[#111113] shadow-[0_0_0_1px_rgba(16,24,40,0.06)]" : "bg-[#f3f4f6] text-[#111113]"}`}>{eyebrow}</span>
      )}
      <h2 className="max-w-4xl text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.1rem,4.4vw,3.5rem)]">{title}</h2>
      {line && <p className={`max-w-[38rem] text-[15px] leading-relaxed sm:text-[17px] ${dark ? "text-white/70" : "text-[#5b5b63]"}`}>{line}</p>}
    </div>
  );
}

function Cta({ children = "Book a free demo", light = false }: { children?: ReactNode; light?: boolean }) {
  return (
    <div className="flex justify-center">
      <DemoButton light={light}>{children}</DemoButton>
    </div>
  );
}

/** The comparison section's call to action: a white pill with a purple arrow and a soft glow, made for the dark background. */
function DarkCta() {
  const { openSheet } = useContact();
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => openSheet("", "")}
        className="group relative inline-flex h-14 items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-[16px] font-semibold text-[#111113] shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_18px_50px_-12px_rgba(106,91,230,0.65)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.3),0_24px_60px_-10px_rgba(106,91,230,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Book a free demo
        <span className="grid size-10 place-items-center rounded-full bg-gradient-to-b from-[#6a5be6] to-[#4939d2] text-white transition-transform duration-300 group-hover:translate-x-0.5">
          <ArrowRight weight="bold" className="size-4" />
        </span>
      </button>
      <p className="text-[13.5px] text-white/55">The demo is free and takes about 20 minutes.</p>
    </div>
  );
}

/* --------------------------------- hero --------------------------------- */

export function HeroDraft() {
  return (
    <section className="relative overflow-hidden bg-white px-4 pt-12 sm:px-10 sm:pt-20">
      {/* the same sky photo as the main hero, fading into white at the top */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(180deg,transparent_0%,#000_45%)]">
        <Image src="/option-2/sky-hero.webp" alt="" fill sizes="100vw" className="object-cover object-bottom opacity-80" />
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-4 text-center sm:gap-6">
        <Draft />
        <p className="inline-flex items-center gap-2 rounded-full border border-black/[0.04] bg-white py-1.5 pl-3 pr-3.5 text-[13px] font-medium text-[#111113] shadow-[0_1px_2px_rgba(17,17,19,0.05),0_8px_20px_-12px_rgba(25,55,100,0.3)] sm:text-[14px]">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_2px_rgba(34,197,94,0.6)]" />
          </span>
          The new generation of real estate software
        </p>
        <h1 className="text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.045em] text-balance sm:text-[clamp(2.2rem,4.6vw,3.6rem)]">
          Manage all your leads and agents in one <Mark id="hero-draft-underline">agentic AI</Mark> system
        </h1>
        <p className="max-w-[46rem] text-[16px] leading-relaxed text-[#3d3d44] sm:text-[18px]">
          Endpoint Leads is a complete software for real estate businesses. You manage your leads, agents and projects in one place, while
          built-in AI assistants reply to buyers, add new leads and help your team with daily work.
        </p>
      </div>
      {/* the dashboard, cut off at the bottom like a window rising from the page */}
      <div className="relative mx-auto mt-10 max-w-5xl sm:mt-14">
      {/* a lead that the AI has just added, floating over the window */}
      <div className="pw-float absolute -top-4 right-3 z-10 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white px-3 py-2 text-left shadow-[0_18px_36px_-18px_rgba(25,55,100,0.55)] sm:-right-6 sm:top-16 sm:px-4 sm:py-3">
        <span className="grid size-8 place-items-center rounded-xl bg-[#f4f1ff] sm:size-9">
          <Image src="/option-2/feat-ai.webp" alt="" width={64} height={64} className="size-5 sm:size-6" />
        </span>
        <span className="text-[12.5px] leading-tight sm:text-[13.5px]">
          <b className="block font-semibold text-[#111113]">Sara Khan, 3-bed</b>
          <span className="text-[#5b3fd1]">Added by AI just now</span>
        </span>
      </div>
      <div className="overflow-hidden rounded-t-[22px] border border-b-0 border-white/70 bg-white/60 p-2 pb-0 shadow-[0_40px_80px_-40px_rgba(30,40,70,0.45)] backdrop-blur sm:rounded-t-[28px] sm:p-3 sm:pb-0">
        <div className="max-h-[420px] overflow-hidden rounded-t-[16px] border border-b-0 border-black/[0.05] bg-white sm:rounded-t-[20px]">
          <FitScale width={1000}>
            <AppFrame active="Dashboard" logo={<img src="/option-2/endpoint-mark.svg" alt="" className="size-7" />}>
              <LeadsScreen />
            </AppFrame>
          </FitScale>
        </div>
      </div>
      </div>
    </section>
  );
}

/** The hero's two buttons: book a demo, and jump to how it works. */
export function HeroCtas() {
  return (
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <DemoButton>Book a free demo</DemoButton>
            {/* opens the explainer video in a popup, as the header's button did */}
            <ExplainerVideoButton light />
          </div>
  );
}

/* --------------------------------- logos -------------------------------- */

export function OfficesDraft() {
  return (
    <div className="flex flex-col items-center gap-6 px-4 py-6 sm:py-12">
      <p className="text-[14px] font-medium text-[#6b6b72] sm:text-[15px]">Trusted by growing businesses</p>
      <div className="w-full max-w-5xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="ticker-track flex w-max items-center gap-10 text-[#8e8e97] max-sm:origin-left max-sm:scale-[0.85] sm:gap-16">
          {[...officeLogos, ...officeLogos, ...officeLogos, ...officeLogos].map((OfficeLogo, i) => (
            <span key={i} aria-hidden={i >= officeLogos.length}>
              <OfficeLogo />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- problem ------------------------------- */

export function ProblemDraft() {
  const cards = [
    { title: "Buyers leave because nobody replied to them on time.", picture: <WaitingLeads /> },
    { title: "You cannot easily see which agent is handling which lead.", picture: <AgentBreakdown /> },
    { title: "Your team spends hours on messages, data entry and updates.", picture: <NotesFollowUps /> },
  ];
  return (
    <section className="px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-12">
        <Head
          draft={false}
          eyebrow="The problem"
          title={<>Your business is growing, but your team can only do <Mark id="problem-draft-underline">so much</Mark></>}
          line="Leads come from walk-ins, social media and paid ads, and your team has to handle all of them by hand. Ordinary software only stores this information. Your team still has to do all the work."
        />
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 [&>li:last-child]:sm:col-span-2 [&>li:last-child]:lg:col-span-1">
          {cards.map((c) => (
            <li key={c.title} className="flex min-w-0 flex-col gap-3 overflow-hidden rounded-[20px] bg-[#f3f0eb] p-5 sm:gap-4 sm:rounded-[24px] sm:p-7">
              <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] sm:text-[19px]">{c.title}</h3>
              <Reveal className="mt-auto pt-2 sm:pt-4">
                <div aria-hidden="true">{c.picture}</div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Cta />
      </div>
    </section>
  );
}

/* -------------------------------- product ------------------------------- */

const product = [
  {
    lab: "Leads",
    title: "Manage every lead from the first contact to the final deal",
    line: "See where each lead came from, which agent is handling it and what happens next. Leads from social media are added for you by AI.",
    icon: "/option-2/feat-soft-1.webp",
    tint: "#8b6fe0",
  },
  {
    lab: "Organization and agents",
    title: "Design the complete structure of your business",
    line: "Set up your teams, roles and hierarchy, so everyone knows who is responsible for what. Ask the AI who has time for a new lead.",
    icon: "/option-2/feat-soft-3.webp",
    tint: "#4a8ee8",
  },
  {
    lab: "Projects",
    title: "Run all your projects from one place",
    line: "Give every project its own leads, team and progress. Ask the AI for an update whenever you need one.",
    icon: "/option-2/feat-soft-8.webp",
    tint: "#5b6ee1",
  },
  {
    lab: "Internal chat",
    title: "Keep your whole team connected",
    line: "Chat, make voice or video calls and create groups for any task. Agents can ask their manager about the next step on a lead and get the answer right there.",
    icon: "/option-2/feat-soft-6.webp",
    tint: "#e06a8c",
  },
  {
    lab: "Social media",
    title: "Connect and manage your social media accounts",
    line: "Follow your comments and messages in one place while the AI replies, and see which posts bring you leads.",
    icon: "/option-2/feat-ai.webp",
    tint: "#7c5ce0",
  },
  {
    lab: "Media library",
    title: "Keep all your posts and content ready",
    line: "Store your images and videos, prepare your posts and manage your social media content in one library.",
    icon: "/option-2/feat-soft-5.webp",
    tint: "#e9b03a",
  },
  {
    lab: "Approval engine",
    title: "Create approval steps that fit your company",
    line: "Build a custom workflow for any task. You decide who does it, who approves it and what happens next.",
    icon: "/option-2/feat-soft-9.webp",
    tint: "#22a69a",
  },
];

export function ProductDraft() {
  return (
    <section id="product-draft" className="scroll-mt-28 px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-14">
        <Head
          eyebrow="Product"
          title={<>One system that manages your business and works <Mark id="product-draft-underline">alongside</Mark> your team</>}
          line="Endpoint Leads brings your whole business together. Its agentic AI understands what needs to be done and helps you do it."
        />
        {/* four per row on laptops, two on tablets, one on phones; the short last row sits in the centre */}
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5">
          {product.map((f) => (
            <li
              key={f.lab}
              style={{ background: `radial-gradient(120% 70% at 0% 0%, ${f.tint}1f 0%, transparent 60%), #f6f7f9` }}
              className="group flex w-full flex-col rounded-[20px] border border-[#eceef2] p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#d9dce3] hover:shadow-[0_24px_40px_-28px_rgba(30,40,70,0.45)] sm:w-[calc((100%-1rem)/2)] sm:rounded-[24px] sm:p-6 lg:w-[calc((100%-3.75rem)/4)] lg:p-5"
            >
              <span className="grid size-12 flex-none place-items-center rounded-2xl border border-[#e6e8ec] bg-white transition-transform duration-300 group-hover:scale-105 sm:size-14">
                <Image src={f.icon} alt="" width={96} height={96} className="size-7 drop-shadow-[0_4px_6px_rgba(17,17,19,0.12)] sm:size-9" />
              </span>
              <p className="mt-5 w-fit rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold shadow-[0_0_0_1px_rgba(16,24,40,0.06)] sm:mt-6" style={{ color: f.tint }}>{f.lab}</p>
              <h3 className="pt-3 text-[17px] font-medium leading-snug tracking-[-0.02em] text-[#111113] sm:text-[19px]">{f.title}</h3>
              <p className="pt-2 text-[14px] leading-relaxed text-[#5b5b63] sm:text-[15px]">{f.line}</p>
            </li>
          ))}
        </ul>
        <p className="text-center text-[18px] font-medium tracking-[-0.015em] text-balance sm:text-[22px]">
          This is only a small preview. See the complete system in your free demo.
        </p>
        <Cta />
      </div>
    </section>
  );
}

/* ----------------------------- AI assistants ---------------------------- */

const answers = [
  {
    q: "Which leads are ready to visit?",
    head: "Three leads are ready to visit.",
    rows: [
      ["Sara Khan", "3-bed, in 3 months"],
      ["Usman Tariq", "2-bed, this month"],
      ["Emma Clarke", "Villa, this month"],
    ],
  },
  {
    q: "Who has time for a new lead?",
    head: "Daniel Reyes has the fewest open leads.",
    rows: [
      ["Daniel Reyes", "9 open leads"],
      ["Maha Khan", "17 open leads"],
      ["Hamza Shah", "21 open leads"],
    ],
  },
  { q: "I want to add a new lead", head: "Here is the form, ready for you.", fields: ["Full name", "Phone number", "Looking for"] },
];

const assistants = [
  {
    name: "Social Media Assistant",
    sub: "Brings you new leads",
    icon: "/option-2/feat-ai.webp",
    picture: "/option-2/ai-social-photo.webp",
    alt: "A customer smiling at her phone while she messages a business",
    chipTitle: "Saved as a new lead",
    chipLine: "Premium plan · 25,000 · this month",
    line: "It replies when someone comments on your post or sends a message. It asks what they need, what their budget is and when they plan to buy. Then it saves them in your system as a new lead, ready for your team.",
  },
  {
    name: "CRM Assistant",
    sub: "Helps you run your business",
    icon: "/option-2/feat-soft-4.webp",
    picture: "/option-2/ai-crm-photo.webp",
    alt: "A manager checking his phone at his desk",
    chipTitle: "Who has time for a new lead?",
    chipLine: "Daniel Reyes has the fewest open leads.",
    line: "Ask it anything about your leads, team or projects by typing or sending a voice note. It answers from your own data and takes you to the right page. Say “I want to add a new lead” and the form opens for you.",
  },
];

export function AssistantsDraft() {
  const [tab, setTab] = useState(0);
  return (
    <section id="ai-draft" className="scroll-mt-28 px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-14">
        <Head
          draft={false}
          eyebrow="AI Assistants"
          title={<>Two AI assistants that help your business <Mark id="ai-draft-underline">grow</Mark></>}
          line="Agentic AI does more than answer questions. It can take action and complete tasks for you."
        />
        {/* one stage for both assistants: pick one with the tabs, and it shows its words and its window */}
        <div className="flex flex-col items-center gap-5 sm:gap-7">
          <div role="tablist" aria-label="AI assistants" className="grid w-full max-w-xl grid-cols-2 gap-1 rounded-[22px] bg-[#f1effd] p-1.5">
            {assistants.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`flex items-center gap-2.5 rounded-[17px] px-2.5 py-2 text-left transition-[background-color,box-shadow] duration-300 sm:gap-3 sm:px-3.5 sm:py-2.5 ${
                  tab === i ? "bg-white shadow-[0_10px_24px_-14px_rgba(73,57,210,0.55)]" : "hover:bg-white/50"
                }`}
              >
                <Image src={x.icon} alt="" width={64} height={64} className="size-8 flex-none drop-shadow-[0_3px_5px_rgba(17,17,19,0.14)] sm:size-10" />
                <span className="min-w-0">
                  <b className={`block text-[13.5px] font-semibold leading-tight sm:text-[15.5px] ${tab === i ? "text-[#111113]" : "text-[#5b5b63]"}`}>{x.name}</b>
                  <span className="hidden text-[13px] text-[#8e8e97] sm:block">{x.sub}</span>
                </span>
              </button>
            ))}
          </div>
          <div className="relative w-full overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#1c1450_0%,#2e2392_45%,#4939d2_100%)] text-white shadow-[0_40px_80px_-40px_rgba(73,57,210,0.8)] sm:rounded-[34px]">
            {/* soft light and a faint grid behind the stage */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-[#8f7dff] opacity-40 blur-[110px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 size-[360px] rounded-full bg-[#ff9d7a] opacity-20 blur-[120px]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
            <div key={tab} role="tabpanel" className="relative grid items-center gap-6 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
              <div className="flex flex-col gap-3 motion-safe:animate-[pop-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both]">
                <span className="text-[12.5px] font-semibold tracking-[0.12em] text-white/55">ASSISTANT 0{tab + 1}</span>
                <h3 className="text-[28px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[44px]">{assistants[tab].name}</h3>
                <p className="w-fit rounded-full bg-white/12 px-3 py-1 text-[14px] font-semibold text-white ring-1 ring-white/20 backdrop-blur">
                  {assistants[tab].sub}
                </p>
                <p className="max-w-[30rem] pt-2 text-[15px] leading-relaxed text-white/75 sm:text-[17px]">{assistants[tab].line}</p>
              </div>
              {/* a 3D picture of the assistant at work, on a soft card that floats on the stage */}
              <div className="motion-safe:animate-[pop-in_0.5s_cubic-bezier(0.22,1,0.36,1)_0.08s_both]">
                <div className="relative rounded-[22px] bg-white/10 p-1.5 ring-1 ring-white/20 backdrop-blur sm:rounded-[28px] sm:p-2">
                  {/* a small card from the assistant, floating on the photo */}
                  <div className="absolute bottom-4 left-4 z-10 flex max-w-[85%] items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-1.5 pr-5 text-[#111113] shadow-[0_18px_40px_-16px_rgba(17,17,19,0.55)] backdrop-blur sm:bottom-6 sm:left-6 motion-safe:animate-[pop-in_0.5s_cubic-bezier(0.22,1,0.36,1)_0.5s_both]">
                    <span className="grid size-9 flex-none place-items-center overflow-hidden rounded-full bg-white shadow-[0_0_0_1.5px_#c9c1f5]">
                      <Image src="/option-2/panther-mascot.jpg" alt="" width={64} height={64} className="size-7 translate-y-px" />
                    </span>
                    <span className="min-w-0 text-[13px] leading-snug sm:text-[14px]">
                      <b className="block font-semibold">{assistants[tab].chipTitle}</b>
                      <span className="text-[#5b5b63]">{assistants[tab].chipLine}</span>
                    </span>
                  </div>
                  <Image
                    src={assistants[tab].picture}
                    alt={assistants[tab].alt}
                    width={1400}
                    height={1050}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="aspect-[4/3] w-full rounded-[17px] object-cover sm:rounded-[22px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Cta />
      </div>
    </section>
  );
}

/* ------------------------------ how it works ---------------------------- */

const steps = [
  ["A customer contacts you", "The AI replies on social media, and your team can add walk-ins in a few clicks."],
  ["The lead is ready in your system", "You can see what the customer wants, along with their budget and timing."],
  ["You assign the right person", "The CRM Assistant can tell you who is available."],
  ["Your team closes the deal", "You follow every step, and the AI gives you an update whenever you ask."],
];

export function HowDraft() {
  return (
    <section id="how-draft" className="scroll-mt-28 bg-[#f6f7f9] px-4 py-12 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:gap-14">
        <Head
          draft={false} pillWhite eyebrow="How it works" title={<>From the first message to the final deal, with AI helping <Mark id="how-draft-underline">along the way</Mark></>} />
        {/* the progress rail above the cards on laptops: numbered dots joined by a purple line */}
        <Reveal className="flex flex-col gap-3 lg:gap-5">
          <ol aria-hidden="true" className="hidden grid-cols-4 gap-5 lg:grid">
            {steps.map(([t], i) => (
              <li key={t} className="relative flex items-center justify-center" style={{ "--i": i } as CSSProperties}>
                <span
                  className={`how-dot relative z-10 grid size-10 place-items-center rounded-full text-[15px] font-semibold ${
                    i === steps.length - 1
                      ? "bg-gradient-to-b from-[#6a5be6] to-[#4939d2] text-white shadow-[0_8px_20px_-8px_rgba(73,57,210,0.8)]"
                      : "bg-white text-[#4939d2] shadow-[0_0_0_1.5px_#c9c1f5]"
                  }`}
                >
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  // from just past this number to just before the next one, across the gap between the cards
                  <span className="how-line absolute left-[calc(50%+32px)] top-1/2 h-0.5 w-[calc(100%-44px)] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,#c9c1f5,#8f84ee)]" />
                )}
              </li>
            ))}
          </ol>
          <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {steps.map(([t, d], i) => {
              const icon = ["/option-2/feat-ai.webp", "/option-2/feat-soft-1.webp", "/option-2/feat-soft-3.webp", "/option-2/feat-soft-7.webp"][i];
              const last = i === steps.length - 1;
              return (
                <li
                  key={t}
                  style={{ "--i": i } as CSSProperties}
                  className={`how-card group flex flex-col gap-3 rounded-[24px] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 ${
                    last
                      ? "bg-[#111113] text-white shadow-[0_30px_60px_-30px_rgba(73,57,210,0.7)]"
                      : "bg-white shadow-[0_0_0_1px_rgba(16,24,40,0.05),0_20px_40px_-34px_rgba(30,40,70,0.5)] hover:shadow-[0_0_0_1px_rgba(73,57,210,0.18),0_28px_50px_-30px_rgba(73,57,210,0.45)]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`grid size-14 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                        last ? "border-white/10 bg-white/10" : "border-[#e6e8ec] bg-white"
                      }`}
                    >
                      <Image src={icon} alt="" width={96} height={96} className="size-9 drop-shadow-[0_4px_6px_rgba(17,17,19,0.12)]" />
                    </span>
                    <span className={`text-[12.5px] font-semibold tracking-[0.04em] ${last ? "text-white/50" : "text-[#8e8e97]"}`}>
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.015em] sm:text-[19px]">{t}</h3>
                  <p className={`text-[15px] leading-relaxed ${last ? "text-white/65" : "text-[#5b5b63]"}`}>{d}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
        <Cta />
      </div>
    </section>
  );
}

/* ------------------------------- comparison ----------------------------- */

const compare = [
  ["Your team replies to every message", "AI replies to customers on your social media"],
  ["Your team types in every lead", "AI adds social media leads for you"],
  ["You search through pages and reports", "You ask by typing or speaking"],
  ["You use separate apps for chat, calls and approvals", "Everything is in one system"],
];

export function CompareDraft() {
  return (
    <section className="relative overflow-hidden bg-[#0f0f12] px-4 py-12 text-white sm:px-10 sm:py-24">
      {/* soft lights behind the table, so the glass on the left has something to blur */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[8%] top-1/2 size-[380px] -translate-y-1/2 rounded-full bg-[#6719FC] opacity-[0.18] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[10%] top-1/3 size-[320px] rounded-full bg-[#22c55e] opacity-[0.08] blur-[120px]" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-10 sm:gap-14">
        <Head draft={false} dark title={<>More advanced than an ordinary <Mark id="compare-draft-underline">CRM</Mark></>} />
        {/* the whole table in one frosted glass frame: the glass is the border around the white column */}
        {/* a slow light runs round the frame's edge */}
        <Reveal className="relative overflow-hidden rounded-[26px] p-px sm:rounded-[30px]">
        <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_7s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(139,77,255,0.95)_50deg,rgba(255,255,255,0.7)_80deg,transparent_130deg,transparent_360deg)] motion-reduce:animate-none" />
        <div className="relative rounded-[25px] bg-[#16161c]/95 p-2 backdrop-blur-xl sm:rounded-[29px] sm:p-3">
        <div className="relative grid grid-cols-[1fr_1.12fr] text-[15px] sm:text-[18px]">
          {/* "VS" on the seam between the two sides */}
          <span aria-hidden="true" className="absolute left-[47.17%] top-[30px] z-10 hidden size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-linear-to-b from-[#8B4DFF] to-[#6719FC] text-[12px] font-bold tracking-wide text-white shadow-[0_6px_20px_-4px_rgba(103,25,252,0.9)] ring-4 ring-[#16161c] sm:grid">
            VS
          </span>
          <p className="flex items-center gap-2.5 px-3 pb-4 pt-4 text-[16px] font-semibold text-white/70 sm:px-7 sm:text-[20px]">
            <span className="grid size-7 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15 max-sm:hidden">
              <Stack weight="duotone" className="size-4 text-white/70" />
            </span>
            Ordinary CRM
          </p>
          <p className="relative flex items-center gap-2.5 rounded-t-[20px] bg-white px-3 pb-4 pt-4 text-[17px] font-semibold text-[#111113] shadow-[0_-30px_80px_-20px_rgba(103,25,252,0.35)] sm:px-7 sm:pl-10 sm:text-[22px]">
            <img src="/option-2/endpoint-mark.svg" alt="" className="size-6 max-sm:hidden" />
            Endpoint Leads
          </p>
          {compare.map(([o, u], i) => (
            <div key={o} className="contents">
              <p
                className="pw-in flex items-center gap-3 border-t border-white/10 px-3 py-4 text-white/70 sm:px-7 sm:py-5"
                style={{ "--i": i } as CSSProperties}
              >
                <span className="grid size-6 flex-none place-items-center rounded-full bg-gradient-to-b from-[#ff6b7f] to-[#e5384f] text-white shadow-[0_4px_14px_-4px_rgba(240,70,90,0.8)] max-sm:hidden">
                  <X weight="bold" className="size-3.5" />
                </span>
                {o}
              </p>
              <p
                style={{ "--i": i + 0.5 } as CSSProperties}
                className={`pw-in flex items-center gap-3 border-t border-black/[0.06] bg-white px-3 py-4 font-semibold text-[#111113] sm:px-7 sm:py-5 ${
                  i === compare.length - 1 ? "rounded-b-[20px]" : ""
                }`}
              >
                <span className="grid size-6 flex-none place-items-center rounded-full bg-gradient-to-b from-[#6a5be6] to-[#4939d2] text-white max-sm:hidden">
                  <Check weight="bold" className="size-3.5" />
                </span>
                {u}
              </p>
            </div>
          ))}
        </div>
        </div>
        </Reveal>
        <DarkCta />
      </div>
    </section>
  );
}

/* --------------------------------- plans -------------------------------- */

const plans: { name: string; f: string; d: string; featured?: boolean }[] = [
  { name: "Starter", f: "For small teams with up to 5 agents.", d: "AI assistants give you extra help without hiring more people." },
  { name: "Office", f: "For growing teams with 6 to 15 agents.", d: "Handle more leads, agents and projects without the confusion.", featured: true },
  { name: "Group", f: "For large companies with several branches.", d: "See all your branches and teams in one place, and get answers from AI in seconds." },
];

export function PlansDraft() {
  return (
    <section id="plans-draft" className="scroll-mt-28 px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-12">
        <Head eyebrow="Plans" title={<>Choose the right plan for your <Mark id="plans-draft-underline">team</Mark></>} line="Advanced AI for real estate businesses of every size." />
        <ul className="mx-auto grid w-full max-w-xl gap-3 sm:gap-4 lg:max-w-none lg:grid-cols-3">
          {plans.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col gap-3 rounded-[22px] p-6 sm:rounded-[26px] sm:p-8 ${
                p.featured
                  ? "border border-[#9cc3ec] bg-[linear-gradient(180deg,#b9d6f2_0%,#e7f0f9_55%,#f6f1ea_100%)] shadow-[0_30px_60px_-36px_rgba(30,60,110,0.45)]"
                  : "border border-black/[0.06] bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[26px] font-semibold tracking-[-0.03em] sm:text-[30px]">{p.name}</h3>
              </div>
              <p className="font-semibold">{p.f}</p>
              <p className="pb-4 text-[15px] leading-relaxed text-[#5b5b63] sm:text-[16px]">{p.d}</p>
              <div className="mt-auto">
                <DemoButton full light={!p.featured}>
                  Ask for a price
                </DemoButton>
              </div>
            </li>
          ))}
        </ul>
        <Cta />
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ --------------------------------- */

const faqs = [
  ["What is Endpoint Leads?", "It is an agentic AI system that helps real estate businesses manage their leads, agents and projects in one place."],
  ["What does agentic AI mean?", "It means the AI can do tasks for you, such as replying to a buyer or adding a lead. It does not only give information."],
  ["Do I need technical knowledge?", "No. You can type or speak to the CRM Assistant in simple words."],
  ["Will the AI replace my agents?", "No. It handles routine work, so your agents have more time for buyers and deals."],
  ["Do I stay in control?", "Yes. You decide who can approve content and tasks, and what happens next."],
  ["Can I use it on my phone?", "Yes. You can use the mobile app or your browser."],
];

export function FaqDraft() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq-draft" className="scroll-mt-28 bg-[#f6f7f9] px-4 py-12 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-3xl flex-col gap-8 sm:gap-12">
        <Head eyebrow="FAQ" title={<>Common <Mark id="faq-draft-underline">questions</Mark></>} />
        <ul className="divide-y divide-black/[0.08] rounded-[22px] bg-white px-5 shadow-[0_0_0_1px_rgba(16,24,40,0.05),0_24px_48px_-40px_rgba(30,40,70,0.5)] sm:rounded-[26px] sm:px-8">
          {faqs.map(([q, a], i) => (
            <li key={q}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-5 py-5 text-left text-[17px] font-semibold tracking-[-0.012em] sm:text-[20px]"
              >
                {q}
                <Plus weight="bold" className={`size-5 flex-none text-[#5b5b63] transition-transform duration-200 ${open === i ? "rotate-45" : ""}`} />
              </button>
              {open === i && <p className="pb-6 pr-10 text-[15px] leading-relaxed text-[#5b5b63] sm:text-[17px]">{a}</p>}
            </li>
          ))}
        </ul>
        <Cta />
      </div>
    </section>
  );
}

/* ---------------------------- closing call to action -------------------- */

export function ClosingDraft() {
  return (
    <section className="relative px-4 py-8 text-center sm:px-10 sm:pb-20 sm:pt-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-[26px] border border-white/80 bg-white/60 px-5 py-8 shadow-[0_30px_60px_-40px_rgba(30,60,110,0.5)] backdrop-blur-md sm:gap-5 sm:rounded-[32px] sm:px-12 sm:py-14">
        <Draft />
        <h2 className="text-[2rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.2rem,4.6vw,3.6rem)]">
          See how agentic AI can help you manage your real estate <Mark id="closing-draft-underline">business</Mark>
        </h2>
        <p className="max-w-[38rem] text-[15px] text-[#3d3d44] sm:text-[17px]">
          Book a free demo and watch the AI reply to a buyer, add the lead and help you assign it to an agent.
        </p>
        <DemoButton>Book my free demo</DemoButton>
        <p className="text-[14px] text-[#5b5b63]">The demo is free and takes about 20 minutes.</p>
      </div>
    </section>
  );
}

