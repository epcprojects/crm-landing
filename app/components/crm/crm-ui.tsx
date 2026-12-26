"use client";

// The new Endpoint Leads app, redrawn for the website's screens. Every piece here follows the CRM's own components
// (apps/frontend in the CRM project): the dark sidebar and its glow, the top bar's plan pills and round buttons, the
// AI mascot button with its speech bubble, the dashboard's bar chart, the "people reached" cards, the project cards
// and the coloured pills. The screens that use them hold only sample data.
//
// They sit inside boxes of every size on the page, so they answer to the box they are in, not the window: the frame
// is a container (named "crm") and the sidebar, the plan pills and the chart's layout switch on its width.

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  AddressBook,
  ArrowRight,
  Bell,
  Buildings,
  ChatCircleText,
  ChatsCircle,
  CheckCircle,
  ClipboardText,
  Clock,
  Funnel,
  House,
  Images,
  Kanban,
  Phone,
  Receipt,
  Robot,
  SealCheck,
  ShareNetwork,
  TreeStructure,
  User,
  X,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";

/* ---------------------------------------------------------------- brand marks */

export function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path d="M13.4 24v-8.6h2.9l.5-3.4h-3.4V9.9c0-1 .4-1.7 1.8-1.7h1.7V5.2c-.3 0-1.4-.2-2.6-.2-2.6 0-4.3 1.6-4.3 4.4V12H7v3.4h2.9V24z" fill="#fff" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FEDA75" />
          <stop offset=".3" stopColor="#FA7E1E" />
          <stop offset=".6" stopColor="#D62976" />
          <stop offset=".8" stopColor="#962FBF" />
          <stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill={`url(#${id})`} />
      <rect x="5" y="5" width="14" height="14" rx="4" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.3" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.3" cy="7.7" r="1.1" fill="#fff" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16.004 0H15.996C7.174 0 0 7.176 0 16C0 19.5 1.128 22.744 3.046 25.378L1.052 31.322L7.202 29.356C9.732 31.032 12.75 32 16.004 32C24.826 32 32 24.822 32 16C32 7.178 24.826 0 16.004 0Z" fill="#4CAF50" />
      <path d="M25.314 22.594C24.928 23.684 23.396 24.588 22.174 24.852C21.338 25.03 20.246 25.172 16.57 23.648C11.868 21.7 8.84 16.922 8.604 16.612C8.378 16.302 6.704 14.082 6.704 11.786C6.704 9.49 7.87 8.372 8.34 7.892C8.726 7.498 9.364 7.318 9.976 7.318C10.174 7.318 10.352 7.328 10.512 7.336C10.982 7.356 11.218 7.384 11.528 8.126C11.914 9.056 12.854 11.352 12.966 11.588C13.08 11.824 13.194 12.144 13.034 12.454C12.884 12.774 12.752 12.916 12.516 13.188C12.28 13.46 12.056 13.668 11.82 13.96C11.604 14.214 11.36 14.486 11.632 14.956C11.904 15.416 12.844 16.95 14.228 18.182C16.014 19.772 17.462 20.28 17.98 20.496C18.366 20.656 18.826 20.618 19.108 20.318C19.466 19.932 19.908 19.292 20.358 18.662C20.678 18.21 21.082 18.154 21.506 18.314C21.938 18.464 24.224 19.594 24.694 19.828C25.164 20.064 25.474 20.176 25.588 20.374C25.7 20.572 25.7 21.502 25.314 22.594Z" fill="#FAFAFA" />
    </svg>
  );
}

export type Platform = "fb" | "ig" | "wa";
export const PLATFORMS: { key: Platform; label: string }[] = [
  { key: "fb", label: "Facebook" },
  { key: "ig", label: "Instagram" },
  { key: "wa", label: "WhatsApp" },
];
export function PlatformIcon({ platform, size = 18 }: { platform: Platform; size?: number }) {
  return platform === "fb" ? <FacebookIcon size={size} /> : platform === "ig" ? <InstagramIcon size={size} /> : <WhatsAppIcon size={size} />;
}

/* ---------------------------------------------------------------- the mascot */

/** The blinking panther (its still is the poster). Muted, so the browser lets it play by itself. */
export function PantherVideo({ className }: { className?: string }) {
  return (
    <video
      aria-hidden="true"
      src="/option-2/panther-blink.mp4"
      poster="/option-2/panther-mascot.jpg"
      autoPlay
      muted
      loop
      playsInline
      className={className}
    />
  );
}

/** The AI Mascot's place in the sidebar: the panther in a white circle inside a turning rainbow ring with a glow. */
const RING = "conic-gradient(#ff4d8d, #ffb020, #34d399, #22d3ee, #6366f1, #c026d3, #ff4d8d)";
function MascotNavIcon({ size = 26 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="relative my-[5px] inline-block shrink-0" style={{ width: size, height: size }}>
      <span className="absolute -inset-[7px] animate-pulse motion-reduce:animate-none">
        <span className="absolute inset-0 animate-spin rounded-full blur-[6px] [animation-duration:3s] motion-reduce:animate-none" style={{ background: RING }} />
      </span>
      <span className="absolute -inset-[5.5px] animate-spin rounded-full [animation-duration:3s] motion-reduce:animate-none" style={{ background: RING }} />
      <span className="absolute -inset-[3px] flex items-center justify-center rounded-full bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/option-2/panther-mascot.jpg" alt="" className="size-[72%] object-contain mix-blend-multiply" />
      </span>
    </span>
  );
}

/**
 * The floating mascot button at the foot of the screen, with an optional speech bubble above it: the white card with a
 * violet edge and a tail pointing down, as the app shows it. The bubble pops in when it changes.
 */
export function MascotButton({ bubble, count = 3, small = false }: { bubble?: { title: string; text: string; action?: string } | null; count?: number; small?: boolean }) {
  return (
    <div className="pointer-events-none absolute bottom-3 right-3 z-30 flex flex-col items-end">
      {bubble ? (
        <div key={bubble.title} className="buddy-pop relative mb-3 w-[230px] max-w-[calc(100%-1rem)]">
          <div className="relative flex flex-col items-start gap-1 rounded-2xl border border-violet-200/80 bg-white py-3 pl-3.5 pr-8 text-left shadow-[0_12px_32px_rgba(76,29,149,0.18)]">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold leading-4 text-gray-900">
              <span className="size-2 shrink-0 rounded-full bg-red-500" />
              {bubble.title}
            </p>
            <p className="line-clamp-2 text-[11px] leading-4 text-gray-500">{bubble.text}</p>
            {bubble.action ? (
              <span className="mt-0.5 inline-flex h-7 items-center rounded-full bg-[#6719FC]/10 px-3 text-[11px] font-semibold text-[#6719FC]">{bubble.action}</span>
            ) : null}
            <span className="absolute right-2 top-2 grid size-5 place-items-center rounded-full text-gray-500">
              <X size={10} weight="bold" />
            </span>
          </div>
          <span aria-hidden="true" className="absolute -bottom-[7px] right-[22px] size-3.5 rotate-45 rounded-br-[4px] border-b border-r border-violet-200/80 bg-white" />
        </div>
      ) : null}
      <span className={`btn-primary relative flex items-center justify-center rounded-full shadow-lg ${small ? "size-12" : "size-14"} ${bubble ? "buddy-wiggle" : "buddy-float"}`}>
        <span className={`flex items-center justify-center rounded-full bg-white ${small ? "size-[42px]" : "size-[50px]"}`}>
          <span className={`relative inline-flex mix-blend-multiply ${bubble ? "buddy-thinking" : "buddy-breathe"}`}>
            <PantherVideo className={`${small ? "size-7" : "size-[34px]"} translate-y-1 object-contain`} />
          </span>
        </span>
        {count > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[11px] font-bold leading-4 text-white">{count}</span>
        ) : null}
      </span>
    </div>
  );
}

/* ---------------------------------------------------------------- the frame */

type NavKey = "Dashboard" | "Organization" | "Billing" | "Projects" | "Leads" | "Contacts" | "Social Media" | "Chat" | "Media Library" | "Approvals" | "Audit";
const NAV: { label: NavKey; Icon: typeof House; badge?: { n: number; tone: string } }[] = [
  { label: "Dashboard", Icon: House },
  { label: "Organization", Icon: TreeStructure },
  { label: "Billing", Icon: Receipt, badge: { n: 1, tone: "bg-[#F79009]" } },
  { label: "Projects", Icon: Kanban },
  { label: "Leads", Icon: Funnel, badge: { n: 9, tone: "bg-red-500" } },
  { label: "Contacts", Icon: AddressBook },
  { label: "Social Media", Icon: ShareNetwork },
  { label: "Chat", Icon: ChatCircleText },
  { label: "Media Library", Icon: Images },
  { label: "Approvals", Icon: SealCheck },
  { label: "Audit", Icon: ClipboardText },
];

function Sidebar({ active, leadsBadge }: { active: NavKey; leadsBadge?: number }) {
  return (
    <aside className="hidden w-[84px] shrink-0 flex-col items-center gap-3 overflow-hidden rounded-[16px] bg-[#0F0A22] px-1.5 pb-2 pt-4 @min-[820px]/crm:flex">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/option-2/endpoint-mark.svg" alt="" className="size-full" />
      </span>
      <nav className="flex min-h-0 w-full flex-1 flex-col items-stretch gap-0.5 overflow-hidden pt-1">
        {NAV.map(({ label, Icon, badge }) => {
          const on = label === active;
          const n = label === "Leads" && leadsBadge !== undefined ? leadsBadge : badge?.n;
          return (
            <span key={label} className={`flex w-full flex-col items-center gap-1 rounded-lg py-2.5 ${on ? "sidebar-active-glow" : "sidebar-hover-glow"}`}>
              <span className={`nav-icon relative flex items-center justify-center ${on ? "text-white" : "text-gray-300"}`}>
                <Icon size={20} weight={on ? "fill" : "regular"} />
                {n ? (
                  <span key={n} className={`absolute -right-2.5 -top-1.5 min-w-4 rounded-full px-1 py-0.5 text-center text-[9px] font-semibold leading-none text-white motion-safe:animate-[pop-in_0.4s_cubic-bezier(0.22,1,0.36,1)_both] ${badge?.tone ?? "bg-red-500"}`}>{n}</span>
                ) : null}
              </span>
              <span className={`text-[9.5px] leading-tight ${on ? "font-semibold text-white" : "text-gray-300"}`}>{label}</span>
            </span>
          );
        })}
      </nav>
      <div className="w-full shrink-0 border-t border-white/10 pt-2">
        <span className="sidebar-hover-glow flex w-full flex-col items-center gap-1 rounded-lg py-2">
          <span className="nav-icon relative flex items-center justify-center">
            <MascotNavIcon size={26} />
          </span>
          <span className="text-[9.5px] leading-tight text-gray-300">AI Mascot</span>
        </span>
      </div>
    </aside>
  );
}

/** The plan notice ("Invoice due · Pay now"), the plan pill, a thin line, then the call, chat, bell and profile buttons. */
function TopCluster() {
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      <span className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-full border border-[#FEDF89] bg-[#FFFAEB] pl-3 pr-1 text-[12px] font-medium text-[#B54708] @min-[980px]/crm:inline-flex">
        <Receipt size={15} weight="duotone" />
        Invoice due
        <span className="inline-flex h-7 items-center rounded-full bg-[#B54708] px-3 text-[11px] font-semibold text-white">Pay now</span>
      </span>
      <span className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 bg-linear-to-r from-violet-50 to-white pl-1 pr-3 shadow-xs @min-[640px]/crm:inline-flex">
        <span className="flex size-7 items-center justify-center rounded-full bg-white shadow-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/crm/plan-diamond.webp" alt="" className="size-5 object-contain" />
        </span>
        <span className="hidden flex-col leading-none @min-[980px]/crm:flex">
          <span className="text-[12px] font-semibold text-gray-950">Premium</span>
          <span className="mt-0.5 text-[10px] tabular-nums text-gray-600">Rs. 4,980 AI credit left</span>
        </span>
      </span>
      <span className="mx-1 hidden h-6 w-px bg-gray-200 @min-[640px]/crm:block" aria-hidden="true" />
      <span className="grid size-9 place-items-center rounded-full border border-green-200 bg-green-50 text-green-600">
        <Phone size={15} weight="duotone" />
      </span>
      <span className="hidden size-9 place-items-center rounded-full border border-violet-200 bg-violet-50 text-[#6719FC] @min-[500px]/crm:grid">
        <ChatsCircle size={15} weight="duotone" />
      </span>
      <span className="relative grid size-9 place-items-center rounded-full border border-gray-200 bg-gray-50 text-gray-600">
        <Bell size={15} />
        <span className="absolute right-0.5 top-0.5 size-2.5 rounded-full bg-red-500 ring-2 ring-white" />
      </span>
      <span className="grid size-9 place-items-center rounded-full bg-teal-100 text-teal-700">
        <User size={15} weight="bold" />
      </span>
    </div>
  );
}

/**
 * One screen of the app: the dark sidebar (from 820px of box width), and a light grey shell holding the page's title row
 * and its white card. `active` lights the menu item; `title` and `icon` make the page's heading.
 */
export function CrmFrame({
  active,
  title,
  icon,
  children,
  leadsBadge,
  overlay,
  className = "",
}: {
  active: NavKey;
  title: ReactNode;
  icon: ReactNode;
  children: ReactNode;
  leadsBadge?: number;
  /** drawn over the screen: the mascot button and its bubble */
  overlay?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`@container/crm relative flex min-w-0 gap-2 bg-[#f1f2f6] p-2 text-gray-900 ${className}`}>
      <Sidebar active={active} leadsBadge={leadsBadge} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[12px] border border-gray-200 bg-white shadow-[0_1px_3px_0_rgb(16_24_40/0.1)]">
        <div className="flex items-center justify-between gap-3 border-b border-gray-200 bg-white px-3 py-2.5 @min-[640px]/crm:px-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-violet-100 bg-violet-50 text-[#6719FC] @min-[640px]/crm:size-10">{icon}</span>
            <p className="min-w-0 truncate text-[17px] text-gray-900 @min-[640px]/crm:text-[20px]">{title}</p>
          </div>
          <TopCluster />
        </div>
        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
      </div>
      {overlay}
    </div>
  );
}

/* ---------------------------------------------------------------- numbers that change */

/** A number that eases to its new value whenever it changes, with a short lift. */
export function Ticker({ value, className = "" }: { value: number; className?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current;
    if (start === value) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 500);
      setShown(Math.round(start + (value - start) * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(step);
      else from.current = value;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <span key={value} className={`inline-block tabular-nums motion-safe:animate-[crm-tick_0.45s_ease-out] ${className}`}>
      {shown.toLocaleString("en-US")}
    </span>
  );
}

/* ---------------------------------------------------------------- the bar chart */

export type BeadColumn = { key: string; label: string; count: number; color: string; icon: ReactNode; link?: string };

/**
 * The dashboard's bar chart: dashed guide lines, one bar per number with its count on a black pill, the icon and label
 * under it. In a narrow box the same numbers become rows with sideways bars, as the app does on a phone.
 */
export function BeadBoard({ columns, height = 116 }: { columns: BeadColumn[]; height?: number }) {
  const biggest = Math.max(3, ...columns.map((c) => c.count));
  return (
    <section className="@container/bead">
      <ul className="flex flex-col py-1 @min-[460px]/bead:grid @min-[460px]/bead:grid-cols-2 @min-[460px]/bead:gap-x-2 @min-[620px]/bead:hidden">
        {columns.map((c) => {
          const share = c.count > 0 ? Math.max(4, (c.count / biggest) * 100) : 0;
          return (
            <li key={c.key} className="flex min-h-11 items-center gap-2.5 rounded-xl px-2 py-1">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm" style={{ color: c.color }}>
                {c.icon}
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] font-semibold text-gray-800">{c.label}</span>
                  {c.link ? (
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-[#673de6]">
                      {c.link}
                      <ArrowRight size={11} weight="bold" />
                    </span>
                  ) : null}
                </span>
                <span className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <span className="block h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${share}%`, backgroundColor: c.color }} />
                </span>
              </span>
              <span className="min-w-8 shrink-0 rounded-full bg-gray-900 px-2 py-1 text-center text-[11px] font-bold leading-none text-white">
                <Ticker value={c.count} />
              </span>
            </li>
          );
        })}
      </ul>
      <div
        className="relative hidden p-3 pb-1 pl-7 pt-4 @min-[620px]/bead:grid"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` } as CSSProperties}
      >
        {[1, 0.5, 0].map((step) => (
          <span
            key={step}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 z-0 flex -translate-y-1/2 items-center gap-2"
            style={{ top: `calc(1rem + 28px + (${height}px - 28px) * ${1 - step})` }}
          >
            <span className="w-4 shrink-0 text-right text-[10px] font-medium tabular-nums text-gray-500">{Math.round(biggest * step)}</span>
            <span className="h-0 flex-1 border-t border-dashed border-gray-300" />
          </span>
        ))}
        {columns.map((c) => {
          const h = c.count > 0 ? Math.max(4, (c.count / biggest) * 100) : 0;
          return (
            <div key={c.key} className="relative flex flex-col items-center px-1 pb-2">
              <span className="flex w-full items-end justify-center" style={{ height }}>
                <span className="flex h-full w-full max-w-[44px] flex-col items-center justify-end gap-1.5">
                  <span className="relative z-10 rounded-full bg-gray-900 px-2 py-0.5 text-[11px] font-bold leading-none text-white">
                    <Ticker value={c.count} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 w-1/2 rounded-full transition-[height] duration-700 ease-out motion-safe:animate-[v3-bead-in_480ms_cubic-bezier(0.23,1,0.32,1)_both]"
                    style={{
                      height: `calc((100% - 28px) * ${h / 100})`,
                      minHeight: c.count > 0 ? 6 : 4,
                      background:
                        c.count > 0
                          ? `linear-gradient(180deg, ${c.color} 0%, ${c.color} 55%, color-mix(in srgb, ${c.color} 50%, transparent) 100%)`
                          : `color-mix(in srgb, ${c.color} 55%, white)`,
                    }}
                  />
                </span>
              </span>
              <span className="mt-3 flex flex-col items-center gap-1.5">
                <span style={{ color: c.color }}>{c.icon}</span>
                <span className="max-w-full truncate text-center text-[11.5px] font-semibold leading-tight text-gray-800">{c.label}</span>
                {c.link ? (
                  <span className="inline-flex items-center gap-0.5 whitespace-nowrap text-[10.5px] font-semibold leading-tight text-[#673de6]">
                    {c.link}
                    <ArrowRight size={10} weight="bold" />
                  </span>
                ) : null}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** The AI Agent tab's five numbers, in the app's colours and icons. */
export function aiColumns(n: { rec: number; pot: number; r: number; d: number; q: number }): BeadColumn[] {
  return [
    { key: "rec", label: "Got in touch", count: n.rec, color: "#2563EB", icon: <ChatsCircle size={17} weight="duotone" /> },
    { key: "pot", label: "Potential leads", count: n.pot, color: "#6D28D9", icon: <Funnel size={17} weight="duotone" />, link: "View Leads" },
    { key: "r", label: "Pending review", count: n.r, color: "#D97706", icon: <Clock size={17} weight="duotone" />, link: "Review" },
    { key: "d", label: "Rejected", count: n.d, color: "#DC2626", icon: <XCircle size={17} weight="duotone" /> },
    { key: "q", label: "Qualified leads", count: n.q, color: "#16A34A", icon: <CheckCircle size={17} weight="duotone" />, link: "View Leads" },
  ];
}

/* ---------------------------------------------------------------- pills, tiles, avatars */

/** A lead stage as the app shows it: a white pill with the stage's dot, its name and its count. */
export function StagePill({ label, color, count, lit = false }: { label: string; color: string; count: number; lit?: boolean }) {
  return (
    <span
      className={`flex min-w-0 shrink-0 items-center gap-1.5 rounded-md border bg-white px-2 py-1 transition-[border-color,box-shadow] duration-500 ${
        lit ? "border-[#6719FC]/50 shadow-[0_0_0_3px_rgba(103,25,252,0.1)]" : "border-gray-200"
      }`}
    >
      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      <span className="max-w-32 truncate text-[11px] text-gray-600">{label}</span>
      <span className="text-[11px] font-semibold text-gray-900">
        <Ticker value={count} />
      </span>
    </span>
  );
}

/** The app's default stage colours. */
export const STAGE = {
  new: { label: "New Lead", color: "#F04438" },
  contacted: { label: "Contacted", color: "#F79009" },
  qualified: { label: "Qualified", color: "#D444F1" },
  visit: { label: "Appointment Booked", color: "#17B26A" },
  quote: { label: "Quotation Sent", color: "#875BF7" },
  nego: { label: "Negotiation", color: "#F04438" },
  hold: { label: "On-Hold", color: "#17B26A" },
  token: { label: "Token Received", color: "#0BA5EC" },
  won: { label: "Won", color: "#17B26A" },
  lost: { label: "Lost", color: "#667085" },
} as const;
export type StageKey = keyof typeof STAGE;

/** A square count badge: the number big on a soft wash, what it counts under it. */
export function CountTile({ value, label, tone = "gray" }: { value: number; label: string; tone?: "gray" | "purple" | "green" }) {
  const t = {
    gray: ["border-gray-200", "from-gray-50 to-gray-100 text-gray-700", "border-gray-200"],
    purple: ["border-[#6719FC]/25", "from-[#F4EEFF] to-[#E3D5FF] text-[#5A12E0]", "border-[#6719FC]/20"],
    green: ["border-[#17B26A]/30", "from-[#ECFDF3] to-[#D1FADF] text-[#067647]", "border-[#17B26A]/25"],
  }[tone];
  return (
    <span className={`flex h-11 min-w-11 shrink-0 flex-col overflow-hidden rounded-md border bg-white ${t[0]}`}>
      <span className={`flex flex-1 items-center justify-center bg-gradient-to-b px-1.5 text-[16px] font-bold leading-none ${t[1]}`}>
        <Ticker value={value} />
      </span>
      <span className={`flex items-center justify-center border-t bg-white px-1 py-0.5 text-[10px] font-semibold capitalize leading-none text-gray-600 ${t[2]}`}>{label}</span>
    </span>
  );
}

/** A project's round badge: a building on the project's colour. */
export function ProjectAvatar({ color, size = "size-9" }: { color: string; size?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full text-white shadow-[0_0_35px_0_rgb(0_0_0/0.06)] ${size}`} style={{ backgroundColor: color }}>
      <Buildings weight="light" className="size-[58%]" />
    </span>
  );
}

/** The built-in project's note: it holds the leads the AI could not place yet. */
export function AiLeadsBadge() {
  return (
    <span className="mt-1 inline-flex max-w-full items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#5925DC] shadow-sm">
      <Robot size={11} weight="fill" className="shrink-0" />
      <span className="truncate">For unclassified AI leads</span>
    </span>
  );
}

const PALETTE = [
  "bg-blue-100 text-blue-500",
  "bg-purple-100 text-purple-500",
  "bg-orange-100 text-orange-700",
  "bg-teal-100 text-teal-700",
  "bg-pink-100 text-pink-500",
  "bg-green-100 text-green-700",
  "bg-indigo-100 text-indigo-500",
  "bg-rose-100 text-rose-500",
  "bg-amber-100 text-amber-700",
  "bg-cyan-100 text-cyan-700",
];
/** A person's initials on one of the app's soft colours, picked from the name so it never changes. */
export function InitialsAvatar({ name, size = "size-8" }: { name: string; size?: string }) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return <span className={`grid shrink-0 place-items-center rounded-full text-[11px] font-semibold ${size} ${PALETTE[h % PALETTE.length]}`}>{initials}</span>;
}

type Tone = "green" | "amber" | "blue" | "red" | "purple" | "teal" | "gray";
const TONES: Record<Tone, string> = {
  green: "border-green-200 bg-green-50 text-green-700",
  amber: "border-[#FEC84B] bg-[#FFFAEB] text-[#B54708]",
  blue: "border-[#B2DDFF] bg-[#F0F9FF] text-[#0BA5EC]",
  red: "border-red-200 bg-red-50 text-red-700",
  purple: "border-[#E9D7FE] bg-[#F9F5FF] text-[#875BF7]",
  teal: "border-[#99F6E4] bg-[#ECFDF3] text-[#0F766E]",
  gray: "border-gray-200 bg-gray-100 text-gray-600",
};
/** The Organization table's bordered pill. */
export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-flex max-w-40 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium ${TONES[tone]}`}><span className="truncate">{children}</span></span>;
}

/** The pill-shaped AI Agent / Human Agents switch, with the white highlight on the chosen tab. */
export function AgentTabs({ tab, ai, human }: { tab: "ai" | "human"; ai: number; human: number }) {
  return (
    <div className="relative flex gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1">
      {([
        ["ai", "AI Agent", ai, Robot],
        ["human", "Human Agents", human, User],
      ] as const).map(([key, label, count, Icon]) => {
        const on = tab === key;
        return (
          <span
            key={key}
            className={`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[12.5px] font-medium transition-colors duration-300 ${
              on ? "bg-white font-semibold text-gray-950 shadow-[0_1px_2px_rgba(16,24,40,0.08)]" : "text-gray-500"
            }`}
          >
            <Icon size={14} weight={on ? "fill" : "regular"} className={on ? "text-[#6719FC]" : undefined} />
            {label}
            <span className={`rounded-md px-1.5 text-[10.5px] font-semibold ${on ? "bg-violet-100 text-[#6719FC]" : "bg-white text-gray-600 shadow-sm"}`}>
              <Ticker value={count} />
            </span>
          </span>
        );
      })}
    </div>
  );
}

/** The violet hero box behind the dashboard's tabs and chart (the app's blurred hero picture under a light wash). */
export function HeroBox({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex flex-col overflow-hidden bg-violet-100 before:absolute before:inset-0 before:-z-10 before:bg-black/[0.08] after:absolute after:-inset-6 after:-z-20 after:bg-[url('/crm/DashboardHeroBgV2.webp')] after:bg-cover after:bg-center after:blur-md">
      {children}
    </div>
  );
}

/** Runs a scripted loop while `on` is true: each step waits its time, then runs. Stops cleanly when switched off. */
export function useLoop(on: boolean, steps: { wait: number; run: () => void }[], deps: unknown[] = []) {
  useEffect(() => {
    if (!on || typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      const s = steps[i % steps.length];
      timer = setTimeout(() => {
        s.run();
        i += 1;
        next();
      }, s.wait);
    };
    next();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, ...deps]);
}

/* ---------------------------------------------------------------- a lead's stage */

/** The stages of a lead on the website's screens, in the app's default colours and names. */
export const LEAD_STAGE = {
  new: { label: "New Lead", color: "#F04438" },
  contacted: { label: "Contacted", color: "#F79009" },
  qualified: { label: "Qualified", color: "#D444F1" },
  visit: { label: "Appointment Booked", color: "#17B26A" },
  quote: { label: "Quotation Sent", color: "#875BF7" },
  nego: { label: "Negotiation", color: "#F04438" },
  hold: { label: "On-Hold", color: "#17B26A" },
  token: { label: "Token Received", color: "#0BA5EC" },
  won: { label: "Won", color: "#17B26A" },
  lost: { label: "Lost", color: "#667085" },
} as const;

/** A lead's stage as the app tints it: the stage colour for the words, a light wash and a soft border of it. */
export function LeadPill({ status, label }: { status: keyof typeof LEAD_STAGE; label?: string }) {
  const c = LEAD_STAGE[status].color;
  return (
    <span className="inline-flex flex-none items-center whitespace-nowrap rounded-full border px-2 py-0.5 text-[9.5px] font-semibold" style={{ color: c, borderColor: `${c}47`, backgroundColor: `${c}1f` }}>
      {label ?? LEAD_STAGE[status].label}
    </span>
  );
}
