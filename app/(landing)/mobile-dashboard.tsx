"use client";

// The Endpoint Leads dashboard as it looks on a phone, inside a phone frame:
// greeting banner, status counts two by two, recent leads as cards and the
// bottom tab bar. While it is shown, a fingertip uses it the way a person
// would: swipes the list up and down, searches for a client, and filters by
// stage from a bottom sheet. Notifications drop in from the top on their own
// timer. The phone never changes size. Every name and number is sample data.

import { useEffect, useRef, useState } from "react";
import {
  BatteryFull,
  Bell,
  CalendarCheck,
  CellSignalFull,
  ChatCircleDots,
  CheckCircle,
  DotsThree,
  Funnel,
  House,
  MagnifyingGlass,
  Phone,
  Plus,
  Robot,
  ShareNetwork,
  SlidersHorizontal,
  User,
  UsersThree,
  WifiHigh,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { type StatusKey } from "../components/dashboard-parts";
import { LEAD_STAGE, LeadPill } from "../components/crm/crm-ui";
import WhatsappIcon from "../components/whatsapp-icon";
import { TimedToasts, TouchDot, fingertip, prefersStill, useOnScreen, wait, type DemoToast, type Touch } from "./live-demo";
import { useMascotChat } from "../components/crm/mascot-chat";

// short labels so they fit two to a row on a phone
const stats: [StatusKey, number, string][] = [
  ["new", 36, "New"],
  ["contacted", 368, "Contacted"],
  ["visit", 91, "Visits"],
  ["quote", 202, "Quotes"],
  ["won", 12, "Won"],
  ["hold", 289, "On hold"],
];

type Lead = { title: string; project: string; contact: string; agent: string; status: StatusKey; short?: string };
const leads: Lead[] = [
  { title: "3-month gym plan", project: "Fitness Club (Memberships)", contact: "Usman Tariq", agent: "AR", status: "new" },
  { title: "Skin treatment, 6 sessions", project: "City Clinic", contact: "Sara Khan", agent: "MK", status: "new" },
  { title: "Sedan on easy instalments", project: "Auto Showroom (Sales)", contact: "Bilal Ahmed", agent: "ZA", status: "contacted" },
  { title: "Dental check-up", project: "City Clinic", contact: "Hina Raza", agent: "HS", status: "visit", short: "Visit Scheduled" },
  { title: "Bridal makeup package", project: "Glow Salon", contact: "Ayesha Malik", agent: "AR", status: "quote", short: "Quotation Sent" },
  { title: "Family gym plan", project: "Fitness Club (Memberships)", contact: "Faisal Iqbal", agent: "MK", status: "visit", short: "Visit Scheduled" },
];

// the stages in the filter sheet
const sheetOptions: [StatusKey, string][] = [
  ["new", "New Lead"],
  ["contacted", "Contacted"],
  ["visit", "Visit Scheduled"],
  ["quote", "Quotation Sent"],
];

const toasts: DemoToast[] = [
  { icon: <WhatsappIcon className="size-3.5" />, tone: "#12b76a", title: "New enquiry", line: "Usman Tariq · just now" },
  { icon: <ChatCircleDots weight="fill" className="size-3.5" />, tone: "#2e90fa", title: "Client replied", line: "Sara Khan · skin treatment" },
  { icon: <CalendarCheck weight="fill" className="size-3.5" />, tone: "#7a5af8", title: "Appointment booked", line: "Bilal Ahmed · Sun, 11 am" },
  { icon: <CheckCircle weight="fill" className="size-3.5" />, tone: "#f79009", title: "Follow-up done", line: "Hina Raza · on time" },
];


export default function MobileDashboard({ active = true }: { active?: boolean }) {
  const screen = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLSpanElement>(null);
  const clearRef = useRef<HTMLSpanElement>(null);
  const filterRef = useRef<HTMLSpanElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef<Partial<Record<StatusKey, HTMLSpanElement | null>>>({});

  const onScreen = useOnScreen(screen);
  const running = active && onScreen;

  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [stage, setStage] = useState<StatusKey | null>(null);
  const [sheet, setSheet] = useState(false);
  const [picked, setPicked] = useState<StatusKey | null>(null);
  const [touch, setTouch] = useState<Touch | null>(null);
  // the AI Mascot above the tab bar: once a round, the fingertip opens it and asks a question
  const chat = useMascotChat({ ask: "Any new leads?", reply: "Yes, 3 new leads from WhatsApp in the last hour.", action: "Open leads", then: [{ ask: "Reply to them for me", reply: "Sent a welcome message to all 3 and asked what they need.", action: "See chats" }] }, { compact: true });

  // the script: swipe through the list, search, filter, and start again
  useEffect(() => {
    const root = screen.current;
    const sc = scroller.current;
    if (!root || !sc || !running || prefersStill()) return;
    let stop = false;
    const finger = fingertip(root, setTouch, () => !stop);

    (async () => {
      await wait(900);
      while (!stop) {
        // 1. swipe up to read the leads, then back down
        await finger.swipe(sc, 0.78, 0.4, sc.scrollHeight - sc.clientHeight);
        await wait(1100);
        await finger.swipe(sc, 0.4, 0.78, 0);
        await wait(700);

        // 2. search for a client, letter by letter, then clear it
        await finger.tap(searchRef.current);
        if (stop) return;
        setSearching(true);
        for (const ch of "Sara") {
          await wait(190);
          if (stop) return;
          setQuery((q) => q + ch);
        }
        await wait(1700);
        await finger.tap(clearRef.current);
        if (stop) return;
        setQuery("");
        setSearching(false);
        await wait(900);

        // 3. filter by a stage from the bottom sheet, then remove the filter
        await finger.tap(filterRef.current);
        if (stop) return;
        setSheet(true);
        await wait(700);
        setPicked("visit");
        await finger.tap(optionRefs.current.visit ?? null);
        if (stop) return;
        setStage("visit");
        await wait(250);
        setSheet(false);
        setPicked(null);
        await wait(1900);
        await finger.tap(chipRef.current);
        if (stop) return;
        setStage(null);
        await wait(1200);

        // 4. ask the AI Mascot a question
        let target: HTMLElement | null = null;
        await chat.play(
          {
            go: async (el) => {
              target = el ?? null;
              await wait(350);
            },
            click: () => finger.tap(target),
          },
          () => !stop,
        );
        await wait(900);
      }
    })();

    return () => {
      stop = true;
      chat.reset();
      setTouch(null);
      setQuery("");
      setSearching(false);
      setStage(null);
      setSheet(false);
      setPicked(null);
      sc.scrollTo({ top: 0 });
    };
  }, [running, chat.play, chat.reset]);

  const shown = leads.filter((l) => (!query || l.contact.toLowerCase().includes(query.toLowerCase())) && (!stage || l.status === stage));

  return (
    // phone frame: drawn at full size, and on phones scaled down evenly (width
    // and height together) inside a box of the scaled size, so it keeps a real
    // phone's proportions
    <div className="mx-auto h-[541px] w-[260px] sm:h-auto sm:w-auto">
    <div className="relative mx-auto w-[300px] origin-top-left max-sm:scale-[0.8667] sm:max-w-[calc(100%-6px)]">
      <span aria-hidden="true" className="absolute -left-[3px] top-[110px] h-7 w-[3px] rounded-l-sm bg-[#2b2b31]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[160px] h-12 w-[3px] rounded-l-sm bg-[#2b2b31]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[180px] h-16 w-[3px] rounded-r-sm bg-[#2b2b31]" />
      <div className="rounded-[50px] bg-gradient-to-b from-[#3a3a42] via-[#1c1c21] to-[#2c2c33] p-[3px] shadow-[0_50px_100px_-40px_rgba(25,40,80,0.6)]">
        <div className="rounded-[47px] bg-[#0b0b0e] p-[9px]">
          <div ref={screen} className="relative flex h-[600px] flex-col overflow-hidden rounded-[38px] bg-[#f2f4f7] text-[#101828]">
            {/* status bar */}
            <div className="relative flex h-11 flex-none items-center justify-between bg-white px-7 text-[12px] font-semibold">
              <span>9:41</span>
              <span className="absolute left-1/2 top-2 h-[24px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-1">
                <CellSignalFull weight="fill" className="size-3.5" />
                <WifiHigh weight="bold" className="size-3.5" />
                <BatteryFull weight="fill" className="size-4" />
              </span>
            </div>

            {/* the app's phone header: the word mark, then the plan, call, bell and profile buttons */}
            <div className="flex flex-none items-center justify-between bg-white px-3.5 pb-2.5 pt-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/option-2/endpoint-leads-purple.svg" alt="Endpoint Leads" className="-my-1.5 h-9 w-auto" />
              <span className="flex items-center gap-1.5">
                <span className="grid size-7 place-items-center rounded-full border border-gray-200 bg-linear-to-r from-violet-50 to-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/crm/plan-diamond.webp" alt="" className="size-4 object-contain" />
                </span>
                <span className="grid size-7 place-items-center rounded-full border border-green-200 bg-green-50 text-green-600">
                  <Phone weight="duotone" className="size-3.5" />
                </span>
                <span className="relative grid size-7 place-items-center rounded-full bg-gray-100 text-gray-600">
                  <Bell className="size-3.5" />
                  <span className="absolute right-0 top-0 size-2 rounded-full bg-red-500 ring-2 ring-white" />
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-teal-100 text-teal-700">
                  <User weight="bold" className="size-3.5" />
                </span>
              </span>
            </div>

            {/* the scrolling page */}
            <div ref={scroller} className="no-scrollbar flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-2.5">
              {/* the greeting, then the violet hero: the Human Agents tab and the leads by stage, as sideways bars */}
              <p className="flex flex-none items-center gap-2 px-0.5 text-[15px] text-gray-900">
                <span className="grid size-7 place-items-center rounded-full bg-[#F3EDFF] text-[#6719FC]">
                  <House weight="duotone" className="size-3.5" />
                </span>
                Good Day, Ali <span aria-hidden="true">{"\u{1F44B}"}</span>
              </p>
              <div className="relative isolate flex flex-none flex-col gap-2 overflow-hidden rounded-2xl bg-violet-100 p-2 before:absolute before:inset-0 before:-z-10 before:bg-black/[0.06] after:absolute after:-inset-6 after:-z-20 after:bg-[url('/crm/DashboardHeroBgV2.webp')] after:bg-cover after:bg-center after:blur-md">
                <span className="flex gap-1 rounded-xl border border-gray-200 bg-gray-100 p-1">
                  <span className="flex h-7 flex-1 items-center justify-center gap-1 rounded-lg text-[10.5px] font-medium text-gray-500">
                    <Robot className="size-3" /> AI Agent <span className="rounded bg-white px-1 text-[9px] font-semibold text-gray-600 shadow-sm">3</span>
                  </span>
                  <span className="flex h-7 flex-1 items-center justify-center gap-1 rounded-lg bg-white text-[10.5px] font-semibold text-gray-950 shadow-[0_1px_2px_rgba(16,24,40,0.08)]">
                    <UsersThree weight="fill" className="size-3 text-[#6719FC]" /> Human Agents <span className="rounded bg-violet-100 px-1 text-[9px] font-semibold text-[#6719FC]">24</span>
                  </span>
                </span>
                <ul className="flex flex-col rounded-xl border border-white/70 bg-white/90 px-1 py-1">
                  {stats.map(([status, count, label]) => {
                    const color = LEAD_STAGE[status].color;
                    const share = Math.max(6, (count / 368) * 100);
                    return (
                      <li key={status} className={`flex items-center gap-2 rounded-lg px-1.5 py-1 transition-opacity duration-300 ${stage && stage !== status ? "opacity-40" : ""}`}>
                        <span className="flex min-w-0 flex-1 flex-col gap-1">
                          <span className="truncate text-[10.5px] font-semibold text-gray-800">{label}</span>
                          <span className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                            <span className="block h-full rounded-full" style={{ width: `${share}%`, backgroundColor: color }} />
                          </span>
                        </span>
                        <span className="min-w-7 rounded-full bg-gray-900 px-1.5 py-0.5 text-center text-[9.5px] font-bold leading-none text-white">{count}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* recent leads, with search and filter */}
              <div className="flex flex-none items-center gap-1.5 px-0.5">
                <p className="mr-auto text-[12px] font-semibold">Recent Leads</p>
                {/* the search keeps one width, typed into or not */}
                <span
                  ref={searchRef}
                  className={`inline-flex h-6 w-[92px] items-center gap-1 rounded-lg border bg-white px-2 text-[10px] transition-[border-color,box-shadow] ${
                    searching ? "border-[#7a5af8] text-[#101828] shadow-[0_0_0_3px_rgba(122,90,248,0.15)]" : "border-[#eaecf0] text-[#98a2b3]"
                  }`}
                >
                  <MagnifyingGlass className="size-3 flex-none" />
                  <span className="min-w-0 flex-1 truncate">
                    {searching ? (
                      <>
                        {query}
                        <span className="ml-px inline-block h-2.5 w-px animate-pulse bg-[#101828] align-middle" />
                      </>
                    ) : (
                      "Search"
                    )}
                  </span>
                  <span ref={clearRef} className={`grid size-3.5 flex-none place-items-center rounded-full bg-[#eaecf0] text-[#475467] ${query ? "" : "invisible"}`}>
                    <X weight="bold" className="size-2" />
                  </span>
                </span>
                <span
                  ref={filterRef}
                  className={`grid size-6 flex-none place-items-center rounded-lg border bg-white transition-colors ${
                    sheet || stage ? "border-[#7a5af8] text-[#5925dc]" : "border-[#eaecf0] text-[#475467]"
                  }`}
                >
                  <SlidersHorizontal className="size-3" />
                </span>
              </div>

              {/* the chosen stage, tapped to remove it */}
              {stage && (
                <div className="flex flex-none items-center gap-1.5 px-0.5 text-[10px] text-[#475467] animate-[demo-toast_300ms_ease-out]">
                  Showing
                  <span ref={chipRef} className="inline-flex items-center gap-1 rounded-full border border-[#d9d6fe] bg-[#f4f3ff] py-0.5 pl-2 pr-1 font-medium text-[#5925dc]">
                    {sheetOptions.find(([k]) => k === stage)?.[1]}
                    <X weight="bold" className="size-2.5" />
                  </span>
                </div>
              )}

              <ul className="flex flex-col gap-1.5">
                {shown.map((l) => (
                  <li key={l.title} className="flex flex-none flex-col gap-1.5 rounded-xl border border-[#eaecf0] bg-white p-2.5 animate-[demo-toast_300ms_ease-out]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold">{l.title}</p>
                        <p className="truncate text-[9.5px] text-[#667085]">{l.project}</p>
                      </div>
                      <LeadPill status={l.status} label={l.short} />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-[#475467]">
                      <span className="flex items-center gap-1.5">
                        <span className="grid size-5 place-items-center rounded-full bg-[#f2f4f7] text-[8px] font-semibold">{l.agent}</span>
                        {l.contact}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Phone className="size-3" />
                        <WhatsappIcon className="size-3" />
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* the app's phone bar: Dashboard, Leads, the round add button, Social Media and More */}
            <div className="relative z-10 flex-none border-t border-gray-200 bg-white px-2 pt-1">
              <div className="grid grid-cols-5 items-center">
                {[
                  { label: "Dashboard", Icon: House, on: true },
                  { label: "Leads", Icon: Funnel, badge: 9 },
                  null,
                  { label: "Social Media", Icon: ShareNetwork },
                  { label: "More", Icon: DotsThree, dot: true },
                ].map((t, i) =>
                  t ? (
                    <span key={t.label} className={`relative flex flex-col items-center gap-0.5 py-1 text-[9px] ${t.on ? "font-semibold text-[#673DE6]" : "text-gray-700"}`}>
                      <span className="relative">
                        <t.Icon weight={t.on ? "fill" : "regular"} className="size-[18px]" />
                        {t.badge ? <span className="absolute -right-2 -top-1.5 rounded-full bg-red-500 px-1 text-[7.5px] font-semibold leading-[12px] text-white">{t.badge}</span> : null}
                        {t.dot ? <span className="absolute -right-0.5 top-0 size-1.5 rounded-full bg-red-500" /> : null}
                      </span>
                      {t.label}
                    </span>
                  ) : (
                    <span key={i} className="fab-orbit -mt-5 grid size-11 place-items-center justify-self-center rounded-full border-[3px] border-white">
                      <Plus weight="bold" className="size-5" />
                    </span>
                  ),
                )}
              </div>
              <div className="flex h-4 items-center justify-center">
                <span className="h-1 w-24 rounded-full bg-[#101828]" />
              </div>
            </div>

            {/* the filter sheet, sliding up from the bottom */}
            <div aria-hidden="true" className={`absolute inset-0 z-20 bg-[#101828]/25 transition-opacity duration-300 ${sheet ? "opacity-100" : "pointer-events-none opacity-0"}`} />
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1 rounded-t-[22px] bg-white px-3 pb-7 pt-2 shadow-[0_-12px_30px_-12px_rgba(16,24,40,0.3)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                sheet ? "translate-y-0" : "translate-y-full"
              }`}
            >
              <span className="mx-auto mb-1.5 h-1 w-9 rounded-full bg-[#d0d5dd]" />
              <p className="px-1 pb-1 text-[12px] font-semibold">Filter by stage</p>
              {sheetOptions.map(([k, label]) => (
                <span
                  key={k}
                  ref={(el) => {
                    optionRefs.current[k] = el;
                  }}
                  className={`flex items-center justify-between rounded-xl px-2 py-2 transition-colors ${picked === k ? "bg-[#f4f3ff]" : ""}`}
                >
                  <LeadPill status={k} label={label} />
                  <span className={`grid size-4 place-items-center rounded-full border-2 ${picked === k ? "border-[#7a5af8]" : "border-[#d0d5dd]"}`}>
                    {picked === k && <span className="size-1.5 rounded-full bg-[#7a5af8]" />}
                  </span>
                </span>
              ))}
            </div>

            {/* notifications drop in from the top, one at a time, like on a phone */}
            <TimedToasts running={running} items={toasts} compact max={1} every={4200} className="left-1/2 top-[50px] -translate-x-1/2" />

            {chat.overlay}

            {/* the fingertip */}
            <TouchDot t={touch} />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
