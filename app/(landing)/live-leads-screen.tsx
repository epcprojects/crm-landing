"use client";

// The CRM's Leads page, drawn small and "used" by a scripted cursor, laid out as the live app shows it now
// (beta.endpointleads.com/leads): the summary strips (Total, Active, Closed, Won, Lost and Leads By Status),
// the toolbar (Search, table and board views, Filters, Export Leads, New Lead), the leads table (Title,
// Contact, Agent, Status Updated, Priority, Follow-up, Created by) and the paging row. The cursor searches
// for a client, filters by a stage, adds a follow-up, flips to the board view and back, then asks the AI
// Mascot a question. Notifications arrive on their own timer. Every name and number is sample data.

import { useEffect, useRef, useState } from "react";
import {
  Archive,
  CalendarBlank,
  CalendarCheck,
  CaretDown,
  CaretLeft,
  CaretRight,
  ChartBar,
  Check,
  DotsThreeVertical,
  DownloadSimple,
  Funnel,
  Kanban,
  MagnifyingGlass,
  PaperPlaneTilt,
  Phone,
  Plus,
  Pulse,
  Rows,
  Trophy,
  User,
  UsersThree,
  XCircle,
} from "@phosphor-icons/react/dist/ssr";
import { LeadPill, LEAD_STAGE } from "../components/crm/crm-ui";
import WhatsappIcon from "../components/whatsapp-icon";
import { DemoCursor, TimedToasts, TouchDot, fingertip, pointOn, prefersStill, useOnScreen, useSmallScreen, wait, type DemoToast, type Point, type Touch } from "./live-demo";
import { useMascotChat } from "../components/crm/mascot-chat";

type Stage = keyof typeof LEAD_STAGE;
type Priority = "Hot" | "Warm" | "Cold";

type Lead = {
  ref: string;
  title: string;
  project: string;
  contact: string;
  phone: string;
  agent: string | null;
  updated: string;
  by: string;
  status: Stage;
  priority: Priority;
  createdBy: string;
  created: string;
};

const leads: Lead[] = [
  { ref: "CSE-1047", title: "Asked about the 3-month gym plan", project: "Fitness Club (Memberships)", contact: "Usman Tariq", phone: "0300 ••• 4521", agent: null, updated: "Dec 28, 2026, 11:10 AM", by: "AI Agent", status: "new", priority: "Warm", createdBy: "AI Agent", created: "Dec 28, 2026, 11:08 AM" },
  { ref: "CSE-1046", title: "Skin treatment, 6 sessions", project: "City Clinic", contact: "Sara Khan", phone: "0321 ••• 8830", agent: "Maha Khan", updated: "Dec 27, 2026, 4:20 PM", by: "Maha Khan", status: "contacted", priority: "Hot", createdBy: "Ali Raza", created: "Dec 27, 2026, 2:05 PM" },
  { ref: "CSE-1045", title: "Sedan on easy instalments", project: "Auto Showroom (Sales)", contact: "Bilal Ahmed", phone: "0333 ••• 1975", agent: "Zoya Ahmed", updated: "Dec 27, 2026, 1:42 PM", by: "Zoya Ahmed", status: "visit", priority: "Hot", createdBy: "Zoya Ahmed", created: "Dec 26, 2026, 6:30 PM" },
  { ref: "CSE-1044", title: "Dental check-up for two", project: "City Clinic", contact: "Hina Raza", phone: "0345 ••• 6602", agent: "Hamza Sheikh", updated: "Dec 26, 2026, 10:15 AM", by: "Hamza Sheikh", status: "visit", priority: "Warm", createdBy: "AI Agent", created: "Dec 25, 2026, 9:12 PM" },
  { ref: "CSE-1043", title: "Bridal makeup package", project: "Glow Salon", contact: "Ayesha Malik", phone: "0312 ••• 2748", agent: "Ali Raza", updated: "Dec 25, 2026, 3:00 PM", by: "Ali Raza", status: "quote", priority: "Warm", createdBy: "Ali Raza", created: "Dec 24, 2026, 11:40 AM" },
];

// the summary strips at the top: label, count, colour, wash, icon
const summary = [
  { label: "Total Leads", n: 248, color: "#17B26A", wash: "#ECFDF3", Icon: UsersThree },
  { label: "Active Leads", n: 193, color: "#F79009", wash: "#FFFAEB", Icon: Pulse },
  { label: "Closed Leads", n: 55, color: "#667085", wash: "#F2F4F7", Icon: Archive },
  { label: "Won", n: 34, color: "#17B26A", wash: "#ECFDF3", Icon: Trophy },
  { label: "Lost", n: 21, color: "#667085", wash: "#F2F4F7", Icon: XCircle },
];

// the stages offered in the Filters dropdown, and the board's columns
const filterOptions: Stage[] = ["new", "contacted", "visit", "quote"];

const priorityTone: Record<Priority, string> = { Hot: "#F04438", Warm: "#F79009", Cold: "#0BA5EC" };

const toasts: DemoToast[] = [
  { icon: <WhatsappIcon className="size-4" />, tone: "#12b76a", title: "New enquiry from WhatsApp", line: "Usman Tariq · 3-month gym plan" },
  { icon: <CalendarCheck weight="fill" className="size-4" />, tone: "#7a5af8", title: "Appointment booked", line: "Hina Raza · Sat, 4:00 pm" },
  { icon: <PaperPlaneTilt weight="fill" className="size-4" />, tone: "#ee46bc", title: "Quotation opened", line: "Ayesha Malik · bridal package" },
  { icon: <Trophy weight="fill" className="size-4" />, tone: "#f79009", title: "Deal closed, well done!", line: "Ali Raza · sedan" },
];

const selectBox = "flex h-7 min-w-0 items-center justify-between gap-1.5 rounded-lg border border-[#d0d5dd] bg-white px-2 text-[10.5px] text-[#344054] transition-[border-color,box-shadow]";
const ghostBtn = "inline-flex h-7 items-center gap-1.5 rounded-lg border border-[#d0d5dd] bg-white px-2.5 text-[11px] font-medium text-[#344054] transition-colors";
// fixed columns, so every row lines up with the header; the narrower the screen, the fewer columns
const cols =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 @min-[560px]/leads:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.15fr)_70px] @min-[860px]/leads:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,1.15fr)_70px_minmax(0,0.95fr)_minmax(0,0.95fr)_20px]";

const ASK = {
  ask: "Which leads need a follow-up today?",
  reply: "4 leads need a follow-up today. Hina Raza asked for a call at 4 pm.",
  action: "Open leads",
  then: [{ ask: "Remind me to call Hina at 4 pm", reply: "Done. I will remind you at 3:55 pm and add a note to her lead.", action: "View reminder" }],
};

function ProjectChip({ name }: { name: string }) {
  return (
    <span className="mt-1 inline-flex max-w-full items-center gap-1 rounded-md border border-[#eaecf0] bg-white px-1.5 py-0.5 text-[9.5px] text-[#475467]">
      <Funnel className="size-2.5 flex-none text-[#98a2b3]" />
      <span className="truncate">{name}</span>
    </span>
  );
}

function PriorityPill({ p }: { p: Priority }) {
  const c = priorityTone[p];
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-semibold" style={{ color: c, borderColor: `${c}47`, backgroundColor: `${c}14` }}>
      <span className="size-1.5 rounded-full" style={{ backgroundColor: c }} />
      {p}
      <CaretDown className="size-2.5" />
    </span>
  );
}

export default function LiveLeadsScreen({ active }: { active: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(root);
  const running = active && onScreen;

  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<Stage | null>(null);
  const [panel, setPanel] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hoverOption, setHoverOption] = useState<Stage | null>(null);
  const [view, setView] = useState<"table" | "board">("table");
  const [followUp, setFollowUp] = useState(false);
  const [at, setAt] = useState<Point | null>(null);
  const [clicks, setClicks] = useState(0);
  const [touch, setTouch] = useState<Touch | null>(null);
  // on phones a fingertip taps the buttons instead of an arrow clicking them
  const small = useSmallScreen();
  // the AI Mascot in the corner: once a round, the pointer opens it and asks a question
  const chat = useMascotChat(ASK, { bottom: "bottom-[52px]", right: "right-5" });

  const searchRef = useRef<HTMLSpanElement>(null);
  const filterRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const clearRef = useRef<HTMLSpanElement>(null);
  const followRef = useRef<HTMLSpanElement>(null);
  const boardRef = useRef<HTMLSpanElement>(null);
  const tableRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef<Partial<Record<Stage, HTMLSpanElement | null>>>({});

  // the script: search, filter, add a follow-up, flip to the board and back, ask the mascot, repeat
  useEffect(() => {
    const box = root.current;
    if (!box || !running || prefersStill()) return;
    let stop = false;
    const finger = fingertip(box, setTouch, () => !stop);
    let target: HTMLElement | null = null;
    const go = async (el: HTMLElement | null | undefined, pause = 900) => {
      if (stop) return;
      target = el ?? null;
      if (small) {
        await wait(pause * 0.5);
        return;
      }
      const p = pointOn(box, target);
      if (p) setAt(p);
      await wait(pause);
    };
    const click = async () => {
      if (stop) return;
      if (small) return finger.tap(target);
      setClicks((c) => c + 1);
      await wait(250);
    };

    (async () => {
      if (!small) setAt({ x: box.clientWidth * 0.55, y: box.clientHeight * 0.55 });
      await wait(700);
      while (!stop) {
        // 1. search for a client, letter by letter, then clear it the same way
        await go(searchRef.current);
        await click();
        for (const ch of "Sara") {
          if (stop) return;
          setQuery((q) => q + ch);
          await wait(170);
        }
        await wait(1600);
        for (let i = 0; i < 4; i++) {
          if (stop) return;
          setQuery((q) => q.slice(0, -1));
          await wait(110);
        }
        await wait(700);

        // 2. open Filters, pick a status from its dropdown, then Clear Filters and close the bar
        await go(filterRef.current);
        await click();
        setPanel(true);
        await wait(600);
        await go(statusRef.current, 800);
        await click();
        setMenu(true);
        await wait(450);
        for (const s of ["contacted", "visit"] as Stage[]) {
          await go(optionRefs.current[s], 550);
          setHoverOption(s);
        }
        await click();
        setStage("visit");
        setMenu(false);
        setHoverOption(null);
        await wait(2000);
        await go(clearRef.current, 800);
        await click();
        setStage(null);
        await wait(700);
        await go(filterRef.current, 700);
        await click();
        setPanel(false);
        await wait(800);

        // 3. add a follow-up to the first lead
        await go(followRef.current);
        await click();
        setFollowUp(true);
        await wait(1500);

        // 4. flip to the board view, then back to the table
        await go(boardRef.current);
        await click();
        setView("board");
        await wait(3200);
        await go(tableRef.current, 700);
        await click();
        setView("table");
        await wait(900);

        // 5. ask the AI Mascot a question
        await chat.play({ go, click }, () => !stop);
        await wait(900);
        setFollowUp(false);
      }
    })();

    return () => {
      stop = true;
      chat.reset();
      setQuery("");
      setStage(null);
      setPanel(false);
      setMenu(false);
      setHoverOption(null);
      setView("table");
      setFollowUp(false);
      setAt(null);
      setTouch(null);
    };
  }, [running, small, chat.play, chat.reset]);

  const rows = leads.filter((l) => (!query || l.contact.toLowerCase().includes(query.toLowerCase())) && (!stage || l.status === stage));

  return (
    <div ref={root} className="@container/leads relative flex min-w-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* the summary strips, then the Leads By Status picker */}
      <div className="grid grid-cols-2 gap-1.5 @min-[520px]/leads:grid-cols-3 @min-[820px]/leads:grid-cols-6">
        {summary.map((s, i) => (
          <span
            key={s.label}
            className={`flex items-center justify-between gap-2 rounded-lg border border-gray-200 py-1.5 pl-2 pr-2.5 ${i > 3 ? "hidden @min-[520px]/leads:flex" : ""}`}
            style={{ borderLeft: `3px solid ${s.color}`, backgroundColor: s.wash }}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              <s.Icon className="size-3.5 flex-none" style={{ color: s.color }} />
              <span className="truncate text-[10.5px] font-medium text-gray-700">{s.label}</span>
            </span>
            <span className="text-[12.5px] font-bold text-gray-900">{s.n}</span>
          </span>
        ))}
        <span className="hidden items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white py-1.5 pl-2 pr-2 @min-[820px]/leads:flex" style={{ borderLeft: "3px solid #667085" }}>
          <span className="flex min-w-0 items-center gap-1.5 text-[10.5px] font-medium text-gray-700">
            <ChartBar className="size-3.5 flex-none text-gray-500" />
            <span className="truncate">Leads By Status</span>
          </span>
          <CaretDown className="size-3 flex-none text-gray-500" />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#eaecf0] bg-white">
        {/* the toolbar: Search on the left; views, Filters, Export Leads and New Lead on the right */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 border-b border-[#eaecf0] px-2.5 py-2">
          <span
            ref={searchRef}
            className={`inline-flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-lg border bg-white px-2.5 text-[11px] transition-colors @min-[560px]/leads:max-w-56 ${
              query ? "border-[#7a5af8] text-[#101828] shadow-[0_0_0_3px_rgba(122,90,248,0.15)]" : "border-[#eaecf0] text-[#98a2b3]"
            }`}
          >
            <MagnifyingGlass className="size-3.5 flex-none" />
            {query ? (
              <>
                {query}
                <span className="-ml-1 h-3.5 w-px animate-pulse bg-[#101828]" />
              </>
            ) : (
              "Search"
            )}
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            {/* table and board views */}
            <span className="hidden items-center gap-0.5 rounded-lg border border-[#eaecf0] p-0.5 @min-[560px]/leads:flex">
              <span ref={tableRef} className={`grid size-6 place-items-center rounded-md transition-colors ${view === "table" ? "btn-primary text-white" : "text-gray-500"}`}>
                <Rows weight="fill" className="size-3.5" />
              </span>
              <span ref={boardRef} className={`grid size-6 place-items-center rounded-md transition-colors ${view === "board" ? "btn-primary text-white" : "text-gray-500"}`}>
                <Kanban weight="fill" className="size-3.5" />
              </span>
            </span>
            <span
              ref={filterRef}
              className={`${ghostBtn} ${panel ? "!border-[#d9d6fe] !bg-[#f4f3ff] !text-[#5925dc]" : ""}`}
            >
              <Funnel className="size-3.5" /> Filters <CaretDown className={`size-2.5 transition-transform ${panel ? "rotate-180" : ""}`} />
            </span>
            <span className={`${ghostBtn} hidden @min-[700px]/leads:inline-flex`}>
              <DownloadSimple className="size-3.5" /> Export Leads
            </span>
            <span className="btn-primary inline-flex h-7 flex-none items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-[11px] font-semibold text-white">
              <Plus weight="bold" className="size-3" /> New Lead
            </span>
          </span>
        </div>

        {panel && view === "table" ? (
          <div className="relative z-20 grid grid-cols-2 gap-1.5 border-b border-[#eaecf0] px-2.5 py-2 motion-safe:animate-[demo-toast_250ms_ease-out] @min-[560px]/leads:grid-cols-3 @min-[860px]/leads:grid-cols-5">
            {["All Projects", "status", "All Priority", "All Follow-ups", "All Contacts", "All Creators", "All Agents", "AI & Human", "All Sources", "date"].map((f, i) =>
              f === "status" ? (
                <span key={f} className="relative">
                  <span
                    ref={statusRef}
                    className={`${selectBox} ${menu || stage ? "!border-[#7a5af8] shadow-[0_0_0_3px_rgba(122,90,248,0.12)]" : ""}`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5 truncate">
                      {stage ? <span className="size-1.5 flex-none rounded-full" style={{ backgroundColor: LEAD_STAGE[stage].color }} /> : null}
                      {stage ? LEAD_STAGE[stage].label : "Open Leads (Not Closed)"}
                    </span>
                    <CaretDown className="size-2.5 flex-none text-[#667085]" />
                  </span>
                  {/* the status list, with its search box */}
                  <span
                    className={`absolute left-0 top-full z-30 mt-1 flex w-48 origin-top-left flex-col rounded-xl border border-[#eaecf0] bg-white p-1 shadow-[0_16px_32px_-12px_rgba(16,24,40,0.3)] transition-[opacity,scale] duration-200 ${
                      menu ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
                    }`}
                  >
                    <span className="mb-1 flex h-6 items-center rounded-md border border-[#eaecf0] px-2 text-[10px] text-[#98a2b3]">Search...</span>
                    <span className="rounded-md px-2 py-1 text-[10.5px] text-[#344054]">All Statuses</span>
                    <span className="rounded-md bg-[#f2f4f7] px-2 py-1 text-[10.5px] text-[#344054]">Open Leads (Not Closed)</span>
                    {filterOptions.map((s) => (
                      <span
                        key={s}
                        ref={(el) => {
                          optionRefs.current[s] = el;
                        }}
                        className={`flex items-center justify-between rounded-md px-2 py-1 text-[10.5px] text-[#344054] transition-colors ${hoverOption === s ? "bg-[#f4f3ff] text-[#5925dc]" : ""}`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="size-1.5 rounded-full" style={{ backgroundColor: LEAD_STAGE[s].color }} />
                          {LEAD_STAGE[s].label}
                        </span>
                        {stage === s && <Check weight="bold" className="size-3" />}
                      </span>
                    ))}
                  </span>
                </span>
              ) : f === "date" ? (
                <span key={f} className={`${selectBox} hidden @min-[860px]/leads:flex`}>
                  <span className="flex items-center gap-1.5 text-[#98a2b3]">
                    <CalendarBlank className="size-3" /> Select date range
                  </span>
                </span>
              ) : (
                <span key={f} className={`${selectBox} ${i > 3 ? "hidden @min-[560px]/leads:flex" : ""} ${i > 5 ? "@min-[560px]/leads:hidden @min-[860px]/leads:flex" : ""}`}>
                  <span className="flex min-w-0 items-center gap-1.5 truncate">
                    {f === "All Contacts" ? (
                      <span className="grid size-4 flex-none place-items-center rounded-full bg-[#ecfdf3] text-[#17B26A]">
                        <User weight="bold" className="size-2.5" />
                      </span>
                    ) : null}
                    {f}
                  </span>
                  <CaretDown className="size-2.5 flex-none text-[#667085]" />
                </span>
              ),
            )}
            <span ref={clearRef} className="col-span-2 flex h-7 items-center justify-center rounded-lg border border-[#eaecf0] text-[10.5px] font-medium text-[#667085] @min-[560px]/leads:col-span-1">
              Clear Filters
            </span>
          </div>
        ) : null}

        {view === "table" ? (
          <>
            <div className={`${cols} border-b border-[#eaecf0] bg-[#f9fafb] px-3 py-2 text-[9.5px] font-semibold text-[#475467]`}>
              <span>Title</span>
              <span className="hidden @min-[560px]/leads:block">Contact</span>
              <span className="hidden @min-[860px]/leads:block">Agent</span>
              <span className="hidden @min-[560px]/leads:block">Status Updated</span>
              <span className="text-right @min-[560px]/leads:text-left">Priority</span>
              <span className="hidden @min-[860px]/leads:block">Follow-up</span>
              <span className="hidden @min-[860px]/leads:block">Created by</span>
              <span className="hidden @min-[860px]/leads:block" />
            </div>
            {/* every lead keeps its row: the ones hidden by the search or filter stay below as blank space,
                so the card never changes height */}
            <div className="flex min-h-0 flex-1 flex-col">
              {[...rows, ...leads.filter((l) => !rows.includes(l))].map((l, i) => (
                <div
                  key={l.ref}
                  aria-hidden={!rows.includes(l)}
                  className={`${cols} border-b border-[#f2f4f7] px-3 py-2 text-[10.5px] text-[#344054] last:border-0 ${rows.includes(l) ? "animate-[demo-toast_300ms_ease-out]" : "invisible"} ${i >= 4 ? "max-sm:hidden" : ""}`}
                >
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-bold text-[#101828]">{l.ref}</span>
                    <span className="block truncate text-[#344054]">{l.title}</span>
                    <ProjectChip name={l.project} />
                  </span>
                  <span className="hidden min-w-0 @min-[560px]/leads:block">
                    <span className="block truncate text-[#101828]">{l.contact}</span>
                    <span className="block text-[9.5px] text-[#667085]">{l.phone}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-[#667085]">
                      <Phone className="size-3" />
                      <WhatsappIcon className="size-3" />
                    </span>
                  </span>
                  <span className="hidden min-w-0 items-center gap-1.5 @min-[860px]/leads:flex">
                    <span className={`grid size-6 flex-none place-items-center rounded-full ${l.agent ? "bg-[#e0f2fe] text-[#026aa2]" : "bg-[#ecfdf3] text-[#17B26A]"}`}>
                      <User weight="bold" className="size-3" />
                    </span>
                    <span className="truncate">{l.agent ?? "Unassigned"}</span>
                    <CaretDown className="size-2.5 flex-none text-[#98a2b3]" />
                  </span>
                  <span className="hidden min-w-0 @min-[560px]/leads:block">
                    <span className="block truncate text-[9.5px] text-[#344054]">{l.updated}</span>
                    <span className="block truncate text-[9px] text-[#667085]">By {l.by}</span>
                    <span className="mt-0.5 inline-flex">
                      <LeadPill status={l.status} />
                    </span>
                  </span>
                  <span className="flex justify-end @min-[560px]/leads:justify-start">
                    <PriorityPill p={l.priority} />
                  </span>
                  <span className="hidden @min-[860px]/leads:block">
                    {i === 0 && followUp ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#f4f3ff] px-1.5 py-0.5 text-[9.5px] font-medium text-[#5925dc] motion-safe:animate-[pop-in_0.3s_ease-out]">
                        <CalendarCheck weight="fill" className="size-3" /> Tomorrow, 10 am
                      </span>
                    ) : (
                      <span ref={i === 0 ? followRef : undefined} className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6719FC]">
                        <Plus weight="bold" className="size-2.5" /> Add follow-up
                      </span>
                    )}
                  </span>
                  <span className="hidden min-w-0 @min-[860px]/leads:block">
                    <span className="block truncate text-[#101828]">{l.createdBy}</span>
                    <span className="block truncate text-[9px] text-[#667085]">{l.created}</span>
                  </span>
                  <span className="hidden size-5 place-items-center rounded-md border border-[#eaecf0] text-[#667085] @min-[860px]/leads:grid">
                    <DotsThreeVertical weight="bold" className="size-3" />
                  </span>
                </div>
              ))}
            </div>
            {/* paging */}
            <div className="flex items-center justify-between gap-2 border-t border-[#eaecf0] px-3 py-2 text-[10px] text-[#475467]">
              <span className="flex items-center gap-1.5">
                Showing per page
                <span className="inline-flex items-center gap-1 rounded-md border border-[#d0d5dd] px-1.5 py-0.5 text-[#101828]">
                  10 <CaretDown className="size-2.5" />
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="hidden @min-[560px]/leads:inline">1–10 of 248</span>
                <CaretLeft className="size-3 text-[#98a2b3]" />
                {["1", "2", "3", "…", "25"].map((n) => (
                  <span key={n} className={`grid h-5 min-w-5 place-items-center rounded px-1 ${n === "1" ? "bg-[#f2f4f7] font-semibold text-[#101828]" : ""}`}>
                    {n}
                  </span>
                ))}
                <CaretRight className="size-3 text-[#475467]" />
              </span>
            </div>
          </>
        ) : (
          // the board view: one column per stage, each lead as a card
          <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 bg-[#f9fafb] p-2.5 motion-safe:animate-[demo-toast_300ms_ease-out] @min-[700px]/leads:grid-cols-4">
            {filterOptions.map((s) => {
              const inStage = leads.filter((l) => l.status === s);
              return (
                <div key={s} className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-[#eaecf0] bg-white p-2">
                  <span className="flex items-center justify-between gap-2">
                    <LeadPill status={s} />
                    <span className="text-[10px] font-semibold text-[#667085]">{inStage.length}</span>
                  </span>
                  {inStage.map((l) => (
                    <span key={l.ref} className="flex flex-col gap-0.5 rounded-lg border border-[#f2f4f7] bg-white p-2 shadow-[0_1px_2px_rgba(16,24,40,0.05)]">
                      <span className="text-[9.5px] font-bold text-[#101828]">{l.ref}</span>
                      <span className="truncate text-[10px] text-[#344054]">{l.title}</span>
                      <span className="mt-1 flex items-center justify-between gap-1">
                        <span className="truncate text-[9.5px] text-[#667085]">{l.contact}</span>
                        <PriorityPill p={l.priority} />
                      </span>
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {chat.overlay}

      {/* the cursor, and notifications that arrive on their own */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        <DemoCursor at={at} clicks={clicks} />
        <TouchDot t={touch} />
      </div>
      {/* notifications stack above the mascot, and go away while its chat is open */}
      <TimedToasts
        running={running && !chat.open}
        items={toasts}
        max={2}
        className="bottom-[122px] right-5 max-sm:origin-bottom-right max-sm:scale-[0.8] max-sm:[&>*:nth-last-child(n+2)]:hidden"
      />
    </div>
  );
}
