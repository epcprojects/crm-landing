"use client";

// The new dashboard, as the app draws it (apps/frontend .../dashboard): the greeting, the violet hero with the
// AI Agent / Human Agents tabs and the AI's bar chart, the Facebook / Instagram / WhatsApp tabs with the three
// "People reached via" cards and their table, and on a wide box the Projects panel on the right. While it is on
// screen it plays out the AI at work: a buyer messages, the AI sorts them, a lead is qualified, the mascot says so,
// and the view moves on to the next source and platform. Every name and number is sample data.

import { useEffect, useRef, useState } from "react";
import {
  CaretDown,
  ChatCircleDots,
  ChatText,
  CheckCircle,
  Clock,
  DownloadSimple,
  Funnel,
  House,
  ImageSquare,
  Kanban,
  Megaphone,
  Percent,
  Users,
  XCircle,
  CalendarBlank,
} from "@phosphor-icons/react/dist/ssr";
import { prefersStill, useHand, useOnScreen, wait } from "../../(landing)/live-demo";
import { useMascotChat } from "./mascot-chat";
import {
  AgentTabs,
  AiLeadsBadge,
  BeadBoard,
  CountTile,
  CrmFrame,
  HeroBox,
  PLATFORMS,
  PlatformIcon,
  ProjectAvatar,
  STAGE,
  StagePill,
  Ticker,
  aiColumns,
  useLoop,
  type Platform,
  type StageKey,
} from "./crm-ui";

type Source = "dms" | "comments" | "ads";
type Counts = { rec: number; pot: number; r: number; d: number; q: number };

const SOURCE_LABEL: Record<Source, string> = { dms: "People reached via inbox", comments: "People reached via comments", ads: "People reached via ads" };
const SOURCE_ICON = { dms: ChatCircleDots, comments: ChatText, ads: Megaphone };

// what each platform's three sources hold at the start of the loop
const START: Record<Platform, Partial<Record<Source, Counts>>> = {
  fb: { dms: { rec: 14, pot: 5, r: 2, d: 4, q: 3 }, comments: { rec: 9, pot: 3, r: 1, d: 3, q: 2 }, ads: { rec: 21, pot: 8, r: 3, d: 5, q: 5 } },
  ig: { dms: { rec: 11, pot: 4, r: 2, d: 3, q: 2 }, comments: { rec: 7, pot: 2, r: 1, d: 3, q: 1 }, ads: { rec: 12, pot: 5, r: 1, d: 3, q: 3 } },
  wa: { dms: { rec: 18, pot: 7, r: 3, d: 4, q: 4 }, ads: { rec: 6, pot: 2, r: 1, d: 2, q: 1 } },
};

const POSTS = [
  { caption: "New year gym offer, 30% off", n: [4, 2, 0, 1, 1] },
  { caption: "Free skin consultation this week", n: [3, 1, 1, 1, 0] },
  { caption: "Test drive open day this Saturday", n: [2, 0, 0, 1, 1] },
];
const INBOX = [
  { name: "Usman Tariq", line: "Is the 3-month gym plan still on offer?", tag: "Potential lead" },
  { name: "Sara Khan", line: "Can I book a test drive on Sunday?", tag: "Qualified" },
  { name: "Bilal Ahmed", line: "What is the down payment for the sedan?", tag: "Pending review" },
];
const ADS = [
  { name: "Showroom launch", spend: "Rs. 42,500", people: 21, rate: "62%" },
  { name: "Glow Salon offer", spend: "Rs. 18,900", people: 12, rate: "48%" },
];
const TAG_TONE: Record<string, string> = {
  "Potential lead": "border-violet-200 bg-violet-50 text-violet-700",
  Qualified: "border-green-200 bg-green-50 text-green-700",
  "Pending review": "border-amber-200 bg-amber-50 text-amber-700",
};

const PROJECTS: { name: string; color: string; ai?: boolean; stages: [StageKey, number][] }[] = [
  { name: "Unclassified Leads", color: "#667085", ai: true, stages: [] },
  { name: "Auto Showroom", color: "#6719FC", stages: [["new", 3], ["contacted", 4], ["qualified", 2], ["nego", 1]] },
  { name: "Fitness Club", color: "#0BA5EC", stages: [["new", 2], ["contacted", 3], ["quote", 2], ["won", 1]] },
  { name: "Glow Salon", color: "#17B26A", stages: [["contacted", 2], ["visit", 1], ["quote", 1]] },
];

const add = (a: Counts, b: Partial<Counts>): Counts => ({
  rec: a.rec + (b.rec ?? 0),
  pot: a.pot + (b.pot ?? 0),
  r: a.r + (b.r ?? 0),
  d: a.d + (b.d ?? 0),
  q: a.q + (b.q ?? 0),
});
const sum = (list: (Counts | undefined)[]) => list.reduce<Counts>((t, c) => (c ? add(t, c) : t), { rec: 0, pot: 0, r: 0, d: 0, q: 0 });

function SourceCards({ platform, source, counts }: { platform: Platform; source: Source; counts: Partial<Record<Source, Counts>> }) {
  const order: Source[] = platform === "wa" ? ["dms", "ads"] : ["dms", "comments", "ads"];
  return (
    <div className={`grid grid-cols-1 gap-2.5 ${order.length === 2 ? "@min-[560px]/dash:grid-cols-2" : "@min-[560px]/dash:grid-cols-3"}`}>
      {order.map((item) => {
        const c = counts[item] ?? { rec: 0, pot: 0, r: 0, d: 0, q: 0 };
        const on = item === source;
        const Icon = SOURCE_ICON[item];
        const segments = [
          { label: "Potential", v: c.pot, Icon: Funnel, cls: "text-green-700" },
          { label: "Pending", v: c.r, Icon: Clock, cls: "text-amber-700" },
          { label: "Rejected", v: c.d, Icon: XCircle, cls: "text-red-700" },
          { label: "Qualified", v: c.q, Icon: CheckCircle, cls: "text-teal-700" },
        ];
        return (
          <div key={item} className="relative flex min-w-0">
            <div
              className={`flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border text-left transition-[border-color,box-shadow] duration-500 ${
                on ? "border-[#6719FC]/50 bg-white shadow-[0_0_0_3px_rgba(103,25,252,0.08)]" : "border-gray-200 bg-white"
              }`}
            >
              <span className={`flex w-full items-center gap-2 px-3 py-2.5 transition-colors duration-500 ${on ? "bg-linear-to-r from-[#6719FC] to-[#8B4DFF] text-white" : "bg-gray-50 text-gray-900"}`}>
                <Icon size={16} weight={on ? "fill" : "duotone"} className="shrink-0" />
                <span className="min-w-0 flex-1 text-[12.5px] font-semibold leading-snug">{SOURCE_LABEL[item]}</span>
                <span className={`inline-flex shrink-0 items-baseline gap-1 rounded-full px-2 py-0.5 ${on ? "bg-white/20 text-white" : "bg-white text-gray-900 ring-1 ring-gray-200"}`}>
                  <span className="text-[12.5px] font-bold">
                    <Ticker value={c.rec} />
                  </span>
                  <span className="text-[10px] font-medium opacity-80">People</span>
                </span>
              </span>
              <span className="grid w-full grid-cols-4 divide-x divide-gray-100 py-2">
                {segments.map((s) => (
                  <span key={s.label} className="flex min-w-0 flex-col items-center gap-0.5 px-1 py-0.5">
                    <span className={`text-[17px] font-bold ${s.cls}`}>
                      <Ticker value={s.v} />
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-gray-500">
                      <s.Icon size={11} weight="duotone" className={s.cls} />
                      {s.label}
                    </span>
                  </span>
                ))}
              </span>
            </div>
            {on ? (
              <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-full z-10 hidden h-0 w-0 -translate-x-1/2 border-x-[10px] border-t-[11px] border-x-transparent border-t-[#8B4DFF] @min-[560px]/dash:block" />
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

const TH = "whitespace-nowrap px-3 py-2 text-left text-[11px] font-semibold text-gray-600";
const TD = "whitespace-nowrap px-3 py-2 text-[12px] text-gray-800";

function SourceTable({ source, fresh }: { source: Source; fresh: number }) {
  const panel = "overflow-hidden rounded-xl border border-[#6719FC]/50 bg-white shadow-[0_0_0_3px_rgba(103,25,252,0.08)]";
  const title = source === "comments" ? "Posts with comments" : source === "dms" ? "Inbox conversations" : "Ad campaigns";
  const count = source === "comments" ? POSTS.length : source === "dms" ? INBOX.length : ADS.length;
  return (
    <div key={source} className={`${panel} motion-safe:animate-[pop-in_0.4s_cubic-bezier(0.22,1,0.36,1)_both]`}>
      <div className="border-b border-gray-200 px-3 py-2.5">
        <h3 className="inline-flex items-center gap-2 text-[13px] font-semibold text-gray-900">
          {title}
          <span className="rounded-md bg-gray-200 px-1.5 text-[10.5px] font-semibold text-gray-600">{count}</span>
        </h3>
      </div>
      <div className="overflow-hidden">
        {source === "comments" ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-100">
                {[
                  ["Post", ImageSquare],
                  ["People", Users],
                  ["Potential", Funnel],
                  ["Pending", Clock],
                  ["Rejected", XCircle],
                  ["Qualified", CheckCircle],
                  ["Lead rate", Percent],
                ].map(([h, I], i) => {
                  const Icon = I as typeof Users;
                  return (
                    <th key={h as string} className={`${TH} ${i > 1 && i < 6 ? "hidden @min-[620px]/dash:table-cell" : ""}`}>
                      <span className="inline-flex items-center gap-1">
                        <Icon size={12} weight="bold" className="text-gray-400" />
                        {h as string}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {POSTS.map((p, i) => {
                const n = i === 0 ? [p.n[0] + fresh, p.n[1] + fresh, p.n[2], p.n[3], p.n[4]] : p.n;
                return (
                  <tr key={p.caption} className="border-b border-gray-100 last:border-b-0">
                    <td className={`${TD} max-w-[220px]`}>
                      <span className="block truncate font-semibold text-gray-900">{p.caption}</span>
                    </td>
                    <td className={TD}>
                      <Ticker value={n[0]} />
                    </td>
                    <td className={`${TD} hidden text-green-700 @min-[620px]/dash:table-cell`}>
                      <Ticker value={n[1]} />
                    </td>
                    <td className={`${TD} hidden text-amber-700 @min-[620px]/dash:table-cell`}>{n[2]}</td>
                    <td className={`${TD} hidden text-red-700 @min-[620px]/dash:table-cell`}>{n[3]}</td>
                    <td className={`${TD} hidden text-teal-700 @min-[620px]/dash:table-cell`}>{n[4]}</td>
                    <td className={TD}>{Math.round(((n[1] + n[4]) / Math.max(1, n[0])) * 100)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : source === "dms" ? (
          <ul>
            {INBOX.map((m, i) => (
              <li key={m.name} className={`flex items-center gap-2.5 border-b border-gray-100 px-3 py-2 last:border-b-0 ${i === 0 && fresh ? "motion-safe:animate-[crm-row-in_0.6s_ease-out]" : ""}`}>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-100 text-[10px] font-semibold text-blue-500">
                  {m.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-semibold text-gray-900">{m.name}</span>
                  <span className="block truncate text-[11px] text-gray-500">{m.line}</span>
                </span>
                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${TAG_TONE[m.tag]}`}>{m.tag}</span>
              </li>
            ))}
          </ul>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-100">
                {["Campaign", "Spend", "People", "Lead rate"].map((h) => (
                  <th key={h} className={TH}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADS.map((a, i) => (
                <tr key={a.name} className="border-b border-gray-100 last:border-b-0">
                  <td className={`${TD} font-semibold text-gray-900`}>{a.name}</td>
                  <td className={TD}>{a.spend}</td>
                  <td className={TD}>
                    <Ticker value={a.people + (i === 0 ? fresh : 0)} />
                  </td>
                  <td className={`${TD} text-green-700`}>{a.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function ProjectsPanel({ bump }: { bump: number }) {
  return (
    <div className="hidden w-[248px] shrink-0 flex-col gap-2.5 border-l border-gray-200 px-3 pb-3 pt-3 @min-[1060px]/dash:flex">
      <div className="relative flex w-full gap-1 rounded-full border border-gray-200 bg-gray-50 p-1 shadow-[inset_0_1px_3px_rgba(15,23,42,0.06)]">
        {["Projects", "Activity", "AI captured"].map((t, i) => (
          <span key={t} className={`relative flex-auto whitespace-nowrap rounded-full px-1.5 py-1 text-center text-[11.5px] font-medium ${i === 0 ? "bg-white text-gray-950 shadow-[0_0_25px_0_rgb(27_28_29/0.12)]" : "text-gray-500"}`}>
            {t}
          </span>
        ))}
      </div>
      {PROJECTS.map((p, i) => {
        const stages = p.stages.map(([k, n], j) => [k, n + (i === 1 && j === 0 ? bump : 0)] as const);
        const total = stages.reduce((t, [, n]) => t + n, 0) + (p.ai ? bump : 0);
        return (
          <article key={p.name} className="overflow-hidden rounded-2xl border border-gray-200 shadow-xs">
            <div className="flex items-center justify-between gap-2 px-2.5 py-2.5" style={{ backgroundColor: `${p.color}10` }}>
              <div className="flex min-w-0 items-center gap-2">
                <ProjectAvatar color={p.color} size="size-8" />
                <div className="min-w-0">
                  <h4 className="truncate text-[12.5px] font-medium text-gray-950">{p.name}</h4>
                  {p.ai ? <AiLeadsBadge /> : null}
                </div>
              </div>
              <CountTile value={total} label="Leads" />
            </div>
            {stages.length ? (
              <div className="flex flex-wrap gap-1.5 bg-white p-2.5">
                {stages.map(([k, n], j) => (
                  <StagePill key={k} label={STAGE[k].label} color={STAGE[k].color} count={n} lit={i === 1 && j === 0 && bump > 0} />
                ))}
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

export default function CrmDashboard({ frameClass = "", mascotRight, mascot = true }: { frameClass?: string; mascotRight?: string; mascot?: boolean } = {}) {
  const root = useRef<HTMLDivElement>(null);
  const on = useOnScreen(root);
  const [platform, setPlatform] = useState<Platform>("fb");
  const [picked, setSource] = useState<Source>("comments");
  const [extra, setExtra] = useState<Counts>({ rec: 0, pot: 0, r: 0, d: 0, q: 0 });
  const [bubble, setBubble] = useState<{ title: string; text: string; action?: string } | null>(null);

  // the AI Mascot in the corner: every round, the pointer opens it, asks a question and closes it again
  const screen = useRef<HTMLDivElement>(null);
  const { make, reset, layer } = useHand();
  const chat = useMascotChat(
    { ask: "How many leads came in today?", reply: "12 new leads today. 5 are already qualified and 3 are waiting for a reply.", action: "Show me" },
    { bubble, right: mascotRight },
  );
  useEffect(() => {
    const box = screen.current;
    if (!box || !on || !mascot || prefersStill()) return;
    let stop = false;
    const hand = make(box, () => !stop);
    (async () => {
      hand.start();
      await wait(5200);
      while (!stop) {
        await chat.play(hand, () => !stop);
        await wait(9000);
      }
    })();
    return () => {
      stop = true;
      reset();
      chat.reset();
    };
  }, [on, mascot, make, reset, chat.play, chat.reset]);

  // the story, step by step: a message comes in, the AI sorts it, a lead is qualified, then the view moves on
  useLoop(on, [
    { wait: 1400, run: () => setExtra((e) => add(e, { rec: 1, r: 1 })) },
    { wait: 1500, run: () => setExtra((e) => add(e, { r: -1, pot: 1 })) },
    { wait: 1300, run: () => setBubble({ title: "1 new lead qualified", text: "Sara Khan wants a test drive on Sunday.", action: "Show me" }) },
    { wait: 900, run: () => setExtra((e) => add(e, { pot: -1, q: 1 })) },
    { wait: 2200, run: () => setBubble(null) },
    { wait: 600, run: () => setSource((s) => (s === "comments" ? "dms" : s === "dms" ? "ads" : "comments")) },
    { wait: 1800, run: () => setExtra((e) => add(e, { rec: 1, d: 1 })) },
    {
      wait: 1600,
      run: () => {
        setPlatform((p) => (p === "fb" ? "ig" : p === "ig" ? "wa" : "fb"));
        setSource((s) => (s === "comments" ? "dms" : s));
      },
    },
    { wait: 2400, run: () => setExtra({ rec: 0, pot: 0, r: 0, d: 0, q: 0 }) },
  ]);

  // WhatsApp has no comments: there the inbox stands in for them
  const source: Source = platform === "wa" && picked === "comments" ? "dms" : picked;
  const counts: Partial<Record<Source, Counts>> = Object.fromEntries(
    Object.entries(START[platform]).map(([k, c]) => [k, k === source && c ? add(c, extra) : c]),
  );
  const total = sum(Object.values(counts));
  const all = PLATFORMS.map((p) => (p.key === platform ? total.rec : sum(Object.values(START[p.key])).rec));
  const fresh = extra.rec;

  return (
    <div ref={root} className="min-w-0">
      <CrmFrame
        className={frameClass}
        active="Dashboard"
        icon={<House size={20} weight="duotone" />}
        title={
          <>
            Good Day, Ali <span aria-hidden="true">{"\u{1F44B}"}</span>
          </>
        }
      >
        <div ref={screen} className="@container/dash relative flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
            <HeroBox>
              <div className="flex flex-wrap items-center justify-between gap-2 p-3">
                <AgentTabs tab="ai" ai={all.reduce((a, b) => a + b, 0)} human={24} />
                <span className="hidden h-9 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 text-[12.5px] font-medium text-gray-800 shadow-xs @min-[520px]/dash:inline-flex">
                  <Kanban size={15} />
                  By Project
                  <CaretDown size={12} className="text-gray-500" />
                </span>
              </div>
              <div className="mx-3 mb-3 overflow-hidden rounded-xl border border-white/70 bg-white/85 shadow-sm backdrop-blur">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 p-2.5">
                  <span className="inline-flex h-8 min-w-[130px] items-center justify-between gap-2 rounded-lg border border-[#6719FC]/40 bg-white px-2.5 text-[12px] font-medium text-[#6719FC]">
                    All Projects
                    <CaretDown size={11} />
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="hidden h-8 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 text-[11.5px] text-gray-500 @min-[560px]/dash:inline-flex">
                      <CalendarBlank size={13} />
                      Last 30 days
                    </span>
                    <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 text-[11.5px] font-medium text-gray-800">
                      <DownloadSimple size={13} />
                      Export
                    </span>
                  </span>
                </div>
                <BeadBoard columns={aiColumns(total)} />
              </div>
            </HeroBox>

            <div role="tablist" className="flex gap-5 border-b border-gray-200 px-1">
              {PLATFORMS.map((p, i) => {
                const sel = p.key === platform;
                return (
                  <span key={p.key} className={`-mb-px flex shrink-0 items-center gap-1.5 border-b-2 px-0.5 pb-2 pt-1 text-[12.5px] transition-colors duration-300 ${sel ? "border-[#6719FC] font-semibold text-gray-950" : "border-transparent font-medium text-gray-500"}`}>
                    <PlatformIcon platform={p.key} size={16} />
                    {p.label}
                    <span className={`rounded-full px-1.5 text-[10.5px] font-semibold ${sel ? "bg-[#F3EDFF] text-[#6719FC]" : "bg-gray-100 text-gray-500"}`}>
                      <Ticker value={all[i]} />
                    </span>
                  </span>
                );
              })}
            </div>

            <div className="flex min-w-0 flex-col gap-3 rounded-xl bg-gray-100 p-2.5">
              <SourceCards platform={platform} source={source} counts={counts} />
              <SourceTable source={source} fresh={fresh} />
            </div>
          </div>
          <ProjectsPanel bump={extra.q} />
          {mascot ? chat.overlay : null}
          {mascot ? layer : null}
        </div>
      </CrmFrame>
    </div>
  );
}
