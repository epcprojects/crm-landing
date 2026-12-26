"use client";

// The problem cards' pictures: small widgets that float over each other and drift, as the page had them, now drawn with
// the new CRM's own pieces (its avatars, platform marks, stage pills, bars and the AI mascot). Each set shows the
// problem first, live: a buyer waiting with the clock running, leads nobody owns, a form typed by hand, agents nobody
// measures, a pipeline counted on paper. Point at it (or tap it on a phone) and the same widgets show Endpoint Leads
// fixing it. Every name and number is sample data.

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  CheckCircle,
  Clock,
  Crown,
  Lightning,
  Question,
  Sparkle,
  UserCircleDashed,
  UserCirclePlus,
  Warning,
} from "@phosphor-icons/react/dist/ssr";
import { InitialsAvatar, LEAD_STAGE, PlatformIcon, Ticker, type Platform } from "./crm-ui";

const widget =
  "rounded-2xl border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.05),0_18px_36px_-18px_rgba(16,24,40,0.32)] transition-[border-color,box-shadow] duration-300";
const fixedRing = "border-[#6719FC]/25 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_18px_36px_-18px_rgba(16,24,40,0.32)]";

const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Seconds since the widget appeared, ticking once a second (frozen for people who ask for less motion). */
function useClock(start = 0) {
  const [t, setT] = useState(start);
  useEffect(() => {
    if (still()) return;
    const id = setInterval(() => setT((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}
const hms = (s: number) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");

/** One floating widget: pops in (order i), then drifts (offset f seconds). */
function Float({ i, f = 0, className, children }: { i: number; f?: number; className: string; children: ReactNode }) {
  return (
    <div className={`pw-in absolute ${className}`} style={{ "--i": i } as CSSProperties}>
      <div className="pw-float" style={{ "--f": `${-f}s` } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}

// real-looking portraits (made in Higgsfield) for the sample people; anyone else gets initials
const FACES: Record<string, string> = {
  "Usman Tariq": "usman",
  "Sara Khan": "sara",
  "Ali Raza": "ali",
  "Maha Khan": "maha",
  "Zoya Ahmed": "zoya",
};
/** A person's round photo with a white ring, or their initials when there is no photo. */
function Face({ name, size = "size-8" }: { name: string; size?: string }) {
  const file = FACES[name];
  if (!file) return <InitialsAvatar name={name} size={size} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/avatars/crm-${file}.webp`} alt={name} className={`shrink-0 rounded-full object-cover ring-2 ring-white shadow-[0_2px_6px_rgba(16,24,40,0.18)] ${size}`} />
  );
}

/** The panther in a small white circle: the AI's face on the fixed side. */
function Mascot({ size = "size-8" }: { size?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-[0_0_0_1.5px_#c9c1f5] ${size}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/option-2/panther-mascot.jpg" alt="" className="size-[78%] translate-y-px object-contain mix-blend-multiply" />
    </span>
  );
}

/**
 * The stage the widgets float on. It shows the problem for a few seconds, then turns into Endpoint Leads at work and
 * stays that way. Pointing at it (or tapping it) shows the fix at once. Each card turns at its own moment (`delay`).
 */
function Stage({ children, wide = false, delay = 0 }: { children: (fixed: boolean) => ReactNode; wide?: boolean; delay?: number }) {
  const [fixed, setFixed] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setFixed(true), still() ? 0 : 3200 + delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return (
    <div
      onMouseEnter={() => setFixed(true)}
      onClick={() => setFixed(true)}
      className={`relative mx-auto w-full ${wide ? "max-w-[400px]" : "max-w-[300px]"}`}
    >
      <div className="relative h-[232px] w-full">
        {/* a soft grey shadow behind the widgets, in tone with the card's beige */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-6 rounded-full blur-2xl transition-[background-color,opacity] duration-700 bg-black/[0.07]`}
        />
        <span
          key={String(fixed)}
          className={`absolute right-0 top-0 z-20 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold shadow-sm motion-safe:animate-[pop-in_0.35s_ease-out] ${
            fixed ? "bg-linear-to-r from-[#6719FC] to-[#8B4DFF] text-white" : "bg-white text-red-600 ring-1 ring-red-200"
          }`}
        >
          {fixed ? <Sparkle weight="fill" className="size-3" /> : <Warning weight="fill" className="size-3" />}
          {fixed ? "With Endpoint AI" : "Today"}
        </span>
        {children(fixed)}
      </div>
    </div>
  );
}

/** A buyer's message as a floating row: avatar with the platform mark, the message, and what happened to it. */
function MessageRow({ name, text, p, right }: { name: string; text: string; p: Platform; right: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2.5">
      <span className="relative">
        <Face name={name} size="size-9" />
        <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-white p-px">
          <PlatformIcon platform={p} size={13} />
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12.5px] font-semibold text-gray-900">{name}</span>
        <span className="block truncate text-[11.5px] text-gray-500">{text}</span>
      </span>
      {right}
    </div>
  );
}

/* 1. Buyers leave because nobody replied to them on time. */
export function UnansweredInbox() {
  const t = useClock(7836);
  return (
    <Stage delay={0}>
      {(fixed) => (
        <>
          <Float i={0} f={0} className="left-0 top-1 w-[86%]">
            <div className={`${widget} ${fixed ? fixedRing : ""}`}>
              <MessageRow
                name="Usman Tariq"
                text="Is the 3-month gym plan still on offer?"
                p="wa"
                right={
                  fixed ? (
                    <span key="ok" className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-green-200 bg-green-50 px-1.5 text-[9.5px] font-semibold text-green-700 motion-safe:animate-[pop-in_0.4s_ease-out]">
                      <Lightning weight="fill" className="size-2.5" />
                      3s
                    </span>
                  ) : (
                    <span className="pw-ping grid size-5 shrink-0 place-items-center rounded-full bg-[#25d366] text-[10px] font-bold text-white">3</span>
                  )
                }
              />
            </div>
          </Float>
          <Float i={1} f={2} className="right-0 top-[76px] w-[80%]">
            <div className={`${widget} ${fixed ? fixedRing : ""}`}>
              <MessageRow
                name="Sara Khan"
                text={fixed ? "Thank you! Sunday works." : "Hello? Anyone there?"}
                p="ig"
                right={
                  fixed ? (
                    <CheckCircle key="ok" weight="fill" className="size-4 shrink-0 text-green-600 motion-safe:animate-[pop-in_0.4s_ease-out]" />
                  ) : (
                    <span className="pw-ping grid size-5 shrink-0 place-items-center rounded-full bg-[#25d366] text-[10px] font-bold text-white">2</span>
                  )
                }
              />
            </div>
          </Float>
          <Float i={2} f={4} className="bottom-0 left-1 w-[88%]">
            {fixed ? (
              <div key="fix" className={`${widget} ${fixedRing} flex items-center gap-2.5 px-3 py-2.5 motion-safe:animate-[pop-in_0.4s_ease-out]`}>
                <Mascot />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-[#6719FC]">Replied by AI</span>
                  <span className="block w-fit max-w-full truncate rounded-xl rounded-tl-sm bg-[#111113] px-2 py-1 text-[11.5px] text-white">Yes! When can you visit?</span>
                </span>
              </div>
            ) : (
              <div className={`${widget} flex items-center gap-2.5 border-[#fecdca] px-3 py-2.5`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-red-50 text-red-600">
                  <Clock weight="bold" className="size-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block whitespace-nowrap text-[10.5px] font-medium uppercase tracking-wide text-red-700">No reply yet</span>
                  <span className="block font-mono text-[19px] font-bold leading-tight tabular-nums text-gray-900">{hms(t)}</span>
                </span>
                <span className="flex shrink-0 flex-col items-center gap-0.5 text-[10px] text-gray-400">
                  <UserCircleDashed className="pw-blink size-7" />
                  nobody
                </span>
              </div>
            )}
          </Float>
        </>
      )}
    </Stage>
  );
}

/** A lead as a floating card: title, its stage pill, and who has it. */
function LeadCard({ title, stage, owner }: { title: string; stage: keyof typeof LEAD_STAGE; owner: ReactNode }) {
  const c = LEAD_STAGE[stage].color;
  return (
    <div className="flex items-center justify-between gap-2 px-3 py-2.5">
      <span className="min-w-0">
        <span className="block truncate text-[12.5px] font-semibold text-gray-900">{title}</span>
        <span className="mt-1 inline-flex rounded-full border px-1.5 text-[9.5px] font-semibold" style={{ color: c, borderColor: `${c}47`, backgroundColor: `${c}1f` }}>
          {LEAD_STAGE[stage].label}
        </span>
      </span>
      {owner}
    </div>
  );
}
const nobody = (label: string, amber = false) => (
  <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-dashed px-2 py-0.5 text-[10px] font-medium ${amber ? "border-amber-300 text-amber-700" : "border-gray-300 text-gray-500"}`}>
    <Question weight="bold" className="size-3" />
    {label}
  </span>
);
const owner = (name: string) => (
  <span key={name} className="flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-white py-0.5 pl-0.5 pr-2 motion-safe:animate-[pop-in_0.4s_ease-out]">
    <Face name={name} size="size-5" />
    <span className="text-[10.5px] font-medium text-gray-700">{name.split(" ")[0]}</span>
  </span>
);

/* 2. You cannot easily see which agent is handling which lead. */
export function UnownedLeads() {
  return (
    <Stage delay={900}>
      {(fixed) => (
        <>
          <Float i={0} f={1} className="left-0 top-1 w-[86%]">
            <div className={`${widget} ${fixed ? fixedRing : ""}`}>
              <LeadCard title="3-month gym plan" stage="new" owner={fixed ? owner("Ali Raza") : nobody("Unassigned")} />
            </div>
          </Float>
          <Float i={1} f={3} className="right-0 top-[80px] w-[80%]">
            <div className={`${widget} ${fixed ? fixedRing : ""}`}>
              <LeadCard title="Skin treatment, 6 sessions" stage="contacted" owner={fixed ? owner("Maha Khan") : nobody("Who?", true)} />
            </div>
          </Float>
          <Float i={2} f={5} className="bottom-0 left-2 w-[82%]">
            {fixed ? (
              <div key="fix" className={`${widget} ${fixedRing} flex items-center gap-2.5 px-3 py-2.5 motion-safe:animate-[pop-in_0.4s_ease-out]`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#F3EDFF] text-[#6719FC]">
                  <UserCirclePlus weight="fill" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-gray-900">Every lead has one owner</span>
                  <span className="block text-[11px] text-gray-500">Assigned by your rules, at once</span>
                </span>
              </div>
            ) : (
              <div className={`${widget} flex items-center gap-2.5 border-amber-200 px-3 py-2.5`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600">
                  <Warning weight="fill" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-semibold text-gray-900">14 leads with no owner</span>
                  <span className="block text-[11px] text-gray-500">Two agents called the same buyer</span>
                </span>
              </div>
            )}
          </Float>
        </>
      )}
    </Stage>
  );
}

/* 3. Your team spends hours on messages, data entry and updates. */
export function ManualEntry() {
  const t = useClock(0);
  const fields: [string, string][] = [
    ["Full name", "Hina Raza"],
    ["Looking for", "Dental check-up"],
    ["Budget", "Rs. 8,000"],
  ];
  // by hand the form fills a letter at a time, over and over; the clock shows the minutes it takes
  const length = fields.reduce((n, [, v]) => n + v.length + 1, 0);
  const typed = (t * 3) % (length + 12);
  return (
    <Stage delay={1800}>
      {(fixed) => {
        let left = typed;
        return (
          <>
            <Float i={0} f={1} className="left-0 top-1 w-[90%]">
              <div className={`${widget} ${fixed ? fixedRing : ""} flex flex-col gap-1.5 p-3`}>
                <p className="flex items-center gap-1.5 text-[12px] font-semibold text-gray-900">
                  <span className="grid size-5 place-items-center rounded-full bg-[#F3EDFF] text-[#6719FC]">
                    <UserCirclePlus weight="fill" className="size-3.5" />
                  </span>
                  Add lead
                </p>
                {fields.map(([label, value], i) => {
                  const shown = fixed ? value : value.slice(0, Math.max(0, left));
                  left -= value.length + 1;
                  const typing = !fixed && shown.length > 0 && shown.length < value.length;
                  return (
                    <span key={label} className="flex flex-col gap-0.5">
                      <span className="text-[9.5px] font-medium text-gray-500">{label}</span>
                      <span
                        className={`flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] transition-colors duration-300 ${
                          fixed ? "border-[#6719FC]/30 bg-[#F9F5FF] text-gray-900" : typing ? "border-[#6719FC] text-gray-900" : "border-gray-200 text-gray-800"
                        }`}
                      >
                        <span className={`truncate ${fixed ? "motion-safe:animate-[pop-in_0.35s_ease-out_both]" : ""}`} style={fixed ? { animationDelay: `${i * 0.08}s` } : undefined}>
                          {shown}
                        </span>
                        {typing ? <span className="h-3 w-px animate-pulse bg-gray-900" /> : null}
                        {fixed ? <Sparkle weight="fill" className="ml-auto size-3 shrink-0 text-[#8B4DFF]" /> : null}
                      </span>
                    </span>
                  );
                })}
              </div>
            </Float>
            <Float i={1} f={3} className="bottom-0 right-0 w-[74%]">
              {fixed ? (
                <div key="fix" className={`${widget} ${fixedRing} flex items-center gap-2 px-3 py-2.5 motion-safe:animate-[pop-in_0.4s_ease-out]`}>
                  <Mascot size="size-7" />
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold text-gray-900">Filled by AI in 2s</span>
                    <span className="block text-[10.5px] text-gray-500">From the WhatsApp chat</span>
                  </span>
                </div>
              ) : (
                <div className={`${widget} flex items-center gap-2 border-[#fecdca] px-3 py-2.5`}>
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600">
                    <Clock weight="bold" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold tabular-nums text-gray-900">{Math.floor(t / 60) + 47} min today</span>
                    <span className="block text-[10.5px] text-gray-500">Typed by hand, lead after lead</span>
                  </span>
                </div>
              )}
            </Float>
          </>
        );
      }}
    </Stage>
  );
}

/* 4. You cannot see which agents are closing deals and which ones need help. */
export function AgentScores() {
  const agents = [
    { name: "Ali Raza", deals: 9, share: 92 },
    { name: "Maha Khan", deals: 6, share: 64 },
    { name: "Zoya Ahmed", deals: 1, share: 12, help: true },
  ];
  return (
    <Stage wide delay={600}>
      {(fixed) => (
        <>
          <Float i={0} f={1} className="left-0 top-1 w-[76%]">
            <div className={`${widget} ${fixed ? fixedRing : ""} flex flex-col gap-1.5 p-3`}>
              <p className="text-[12px] font-semibold text-gray-900">Team performance</p>
              {agents.map((a, i) => (
                <div key={a.name} className="flex items-center gap-2">
                  <Face name={a.name} size="size-7" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1 truncate text-[11.5px] font-semibold text-gray-900">
                        {a.name}
                        {fixed && i === 0 ? <Crown weight="fill" className="size-3.5 text-amber-500" /> : null}
                      </span>
                      <span className={`text-[10.5px] font-semibold ${fixed ? "text-gray-700" : "text-gray-400"}`}>
                        {fixed ? (
                          <>
                            <Ticker value={a.deals} /> deals
                          </>
                        ) : (
                          "? deals"
                        )}
                      </span>
                    </span>
                    <span className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <span
                        className="block h-full rounded-full transition-[width,background-color] duration-700 ease-out"
                        style={{ width: fixed ? `${a.share}%` : `${[70, 45, 85][i]}%`, background: fixed ? (a.help ? "#F04438" : "#6719FC") : "repeating-linear-gradient(135deg,#E4E7EC 0 4px,#F2F4F7 4px 8px)", transitionDelay: `${i * 80}ms` }}
                      />
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Float>
          <Float i={1} f={3} className="bottom-0 right-0 w-[56%]">
            {fixed ? (
              <div key="fix" className={`${widget} flex items-center gap-2 border-red-200 px-3 py-2.5 motion-safe:animate-[pop-in_0.4s_ease-out]`}>
                <Face name="Zoya Ahmed" size="size-8" />
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold text-gray-900">Zoya needs help</span>
                  <span className="block text-[10.5px] text-red-600">1 deal this month</span>
                </span>
              </div>
            ) : (
              <div className={`${widget} flex items-center gap-2 px-3 py-2.5`}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-600">
                  <Question weight="bold" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold text-gray-900">Who replied today?</span>
                  <span className="block text-[10.5px] text-gray-500">Not tracked anywhere</span>
                </span>
              </div>
            )}
          </Float>
        </>
      )}
    </Stage>
  );
}

/* 5. You cannot tell how many leads are at each stage of your sales. */
export function PipelineCounts() {
  const stages: [keyof typeof LEAD_STAGE, number][] = [
    ["new", 36],
    ["contacted", 128],
    ["visit", 74],
    ["quote", 51],
    ["won", 12],
  ];
  return (
    <Stage wide delay={1500}>
      {(fixed) => (
        <>
          <Float i={0} f={1} className="left-0 top-1 w-[74%]">
            <div className={`${widget} ${fixed ? fixedRing : ""} p-3`}>
              <p className="text-[12px] font-semibold text-gray-900">Lead pipeline</p>
              <div className="mt-2 flex h-[84px] items-end gap-2 border-b border-dashed border-gray-300 px-1">
                {stages.map(([k, n], i) => (
                  <span key={k} className="flex flex-1 flex-col items-center justify-end gap-1">
                    <span className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${fixed ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-500"}`}>
                      {fixed ? <Ticker value={n} /> : "?"}
                    </span>
                    <span
                      className="w-1/2 max-w-5 rounded-full transition-[height,background-color] duration-700 ease-out"
                      style={{
                        height: fixed ? `${Math.max(6, (n / 128) * 52)}px` : `${[30, 18, 40, 24, 12][i]}px`,
                        background: fixed ? `linear-gradient(180deg, ${LEAD_STAGE[k].color}, color-mix(in srgb, ${LEAD_STAGE[k].color} 50%, transparent))` : "repeating-linear-gradient(135deg,#E4E7EC 0 4px,#F2F4F7 4px 8px)",
                        transitionDelay: `${i * 70}ms`,
                      }}
                    />
                  </span>
                ))}
              </div>
              <div className="mt-1 flex gap-2 px-1">
                {stages.map(([k]) => (
                  <span key={k} className="flex-1 truncate text-center text-[9px] font-medium text-gray-600">
                    {LEAD_STAGE[k].label.split(" ")[0]}
                  </span>
                ))}
              </div>
            </div>
          </Float>
          <Float i={1} f={3} className="bottom-0 right-0 w-[56%]">
            {fixed ? (
              <div key="fix" className={`${widget} ${fixedRing} flex items-center gap-2 px-3 py-2.5 motion-safe:animate-[pop-in_0.4s_ease-out]`}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-green-50 text-green-600">
                  <CheckCircle weight="fill" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold text-gray-900">Counted live</span>
                  <span className="block text-[10.5px] text-gray-500">As leads move stage</span>
                </span>
              </div>
            ) : (
              <div className={`${widget} flex items-center gap-2 border-amber-200 px-3 py-2.5`}>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-amber-50 text-amber-600">
                  <Warning weight="fill" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-semibold text-gray-900">Counted by hand</span>
                  <span className="block text-[10.5px] text-gray-500">Last count 3 weeks ago</span>
                </span>
              </div>
            )}
          </Float>
        </>
      )}
    </Stage>
  );
}
