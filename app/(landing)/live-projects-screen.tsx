"use client";

// Option 2's projects screen, used by a scripted pointer (an arrow on
// computers, a fingertip on phones): it searches for a project, filters by
// type from a dropdown, and taps a stage so that stage stands out in every
// project. Rows that are filtered out keep their space, so the card never
// changes height. The shared dashboard screen (home page) is left as it is.
// Every name and number is sample data.

import { useEffect, useRef, useState } from "react";
import { Plus } from "@phosphor-icons/react/dist/ssr";
import { ProjectAvatar, STAGE, StagePill, type StageKey as StatusKey } from "../components/crm/crm-ui";
import { prefersStill, useHand, useOnScreen, wait } from "./live-demo";
import { useMascotChat } from "../components/crm/mascot-chat";

import { DemoSelect, SearchBox } from "./live-screen-parts";

type Kind = "All Types" | "Sales" | "Services" | "Events";
const kinds: Kind[] = ["All Types", "Sales", "Services", "Events"];

const projects: { name: string; type: Kind; total: number; breakdown: [StatusKey, number][] }[] = [
  { name: "Fitness Club (Memberships)", type: "Sales", total: 294, breakdown: [["new", 7], ["contacted", 23], ["visit", 17], ["quote", 26], ["hold", 64], ["won", 4], ["lost", 147]] },
  { name: "Auto Showroom (Sales)", type: "Sales", total: 448, breakdown: [["new", 2], ["contacted", 17], ["visit", 49], ["quote", 100], ["token", 3], ["won", 6], ["lost", 178]] },
  { name: "City Clinic", type: "Services", total: 635, breakdown: [["new", 24], ["contacted", 198], ["visit", 11], ["quote", 36], ["nego", 13], ["won", 2]] },
  { name: "Glow Salon", type: "Sales", total: 67, breakdown: [["contacted", 1], ["qualified", 2], ["quote", 14], ["hold", 3], ["lost", 46]] },
  { name: "Corporate Training", type: "Events", total: 10, breakdown: [["contacted", 2], ["visit", 2], ["quote", 3], ["hold", 3]] },
];

const projectColor: Record<string, string> = { "Fitness Club (Memberships)": "#0BA5EC", "Auto Showroom (Sales)": "#6719FC", "City Clinic": "#17B26A", "Glow Salon": "#F79009", "Corporate Training": "#875BF7" };
const cols = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 @min-[700px]/proj:grid-cols-[minmax(0,1.1fr)_80px_minmax(0,2.6fr)]";

const ASK = { ask: "Which project has the most new leads?", reply: "Fitness Club, with 7 new leads this week and 23 being contacted.", action: "Open project", then: [{ ask: "Who is handling most of them?", reply: "Ali Raza has 4 of them, and 2 are still waiting for a first reply.", action: "Assign to Maha" }] };

export default function LiveProjectsScreen() {
  const root = useRef<HTMLDivElement>(null);
  const running = useOnScreen(root);
  const { make, reset, layer } = useHand();
  // the AI Mascot in the corner: once a round, the pointer opens it and asks a question
  const chat = useMascotChat(ASK);

  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind>("All Types");
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState<Kind | null>(null);
  const [lit, setLit] = useState<StatusKey | null>(null);

  const searchRef = useRef<HTMLSpanElement>(null);
  const clearRef = useRef<HTMLSpanElement>(null);
  const kindRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef<Partial<Record<Kind, HTMLSpanElement | null>>>({});
  const chipRef = useRef<HTMLSpanElement>(null);

  // the script: search, filter by type, light up one stage, repeat
  useEffect(() => {
    const box = root.current;
    if (!box || !running || prefersStill()) return;
    let stop = false;
    const hand = make(box, () => !stop);

    const pick = async (k: Kind) => {
      await hand.go(kindRef.current);
      await hand.click();
      if (stop) return;
      setMenu(true);
      await wait(450);
      await hand.go(optionRefs.current[k], 600);
      setHover(k);
      await hand.click();
      if (stop) return;
      setKind(k);
      setMenu(false);
      setHover(null);
    };

    (async () => {
      hand.start();
      await wait(800);
      while (!stop) {
        // 1. search for a project, letter by letter, then clear it
        await hand.go(searchRef.current);
        await hand.click();
        for (const ch of "City") {
          if (stop) return;
          setQuery((q) => q + ch);
          await wait(180);
        }
        await wait(1500);
        await hand.go(clearRef.current, 700);
        await hand.click();
        setQuery("");
        await wait(900);

        // 2. show only the sales projects, then all types again
        await pick("Sales");
        await wait(1800);
        await pick("All Types");
        await wait(900);

        // 3. tap a stage so it stands out in every project, then tap it off
        await hand.go(chipRef.current);
        await hand.click();
        if (stop) return;
        setLit("contacted");
        await wait(2000);
        await hand.click();
        setLit(null);
        await wait(900);

        // 4. ask the AI Mascot a question
        await chat.play(hand, () => !stop);
        await wait(900);
      }
    })();

    return () => {
      stop = true;
      setQuery("");
      setKind("All Types");
      setMenu(false);
      setHover(null);
      setLit(null);
      reset();
      chat.reset();
    };
  }, [running, make, reset, chat.play, chat.reset]);

  const rows = projects.filter((p) => (!query || p.name.toLowerCase().includes(query.toLowerCase())) && (kind === "All Types" || p.type === kind));
  // every project keeps its row; the hidden ones stay below as blank space
  const ordered = [...rows, ...projects.filter((p) => !rows.includes(p))];

  return (
    <div ref={root} className="@container/proj relative flex min-w-0 flex-1 flex-col gap-2.5 p-2.5">
      {/* the page's totals, as coloured strips (the app's summary banner) */}
      <div className="grid grid-cols-3 gap-1.5 @min-[620px]/proj:grid-cols-5">
        {[
          ["Total Projects", projects.length, "#F04438", "bg-[#FEF3F2]"],
          ["Active Projects", projects.length, "#F79009", "bg-[#FFFAEB]"],
          ["Total Leads", projects.reduce((t, x) => t + x.total, 0), "#17B26A", "bg-[#ECFDF3]"],
          ["Won", 12, "#17B26A", "bg-[#ECFDF3]"],
          ["Lost", 371, "#667085", "bg-gray-100"],
        ].map(([label, count, color, wash], k) => (
          <span key={label as string} className={`flex items-center justify-between gap-2 rounded-lg border border-gray-200 py-1.5 pl-2.5 pr-2 ${wash} ${k > 2 ? "hidden @min-[620px]/proj:flex" : ""}`} style={{ borderLeft: `3px solid ${color}` }}>
            <span className="truncate text-[10.5px] font-medium text-gray-700">{label as string}</span>
            <span className="text-[13px] font-bold text-gray-900">{(count as number).toLocaleString("en-US")}</span>
          </span>
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="relative z-10 flex flex-wrap items-center gap-2 border-b border-gray-200 px-3 py-2.5">
          <SearchBox query={query} boxRef={searchRef} clearRef={clearRef} className="w-full @min-[520px]/proj:w-48" />
          <DemoSelect
            label="All Types"
            options={kinds}
            value={kind}
            open={menu}
            hover={hover}
            buttonRef={kindRef}
            optionRef={(o, el) => {
              optionRefs.current[o] = el;
            }}
            className="w-[104px] flex-none @min-[520px]/proj:ml-auto"
          />
          <span className="btn-primary inline-flex h-8 flex-none items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[11.5px] font-semibold max-[519px]:ml-auto">
            <Plus weight="bold" className="size-3" />
            New Project
          </span>
        </div>
        <div className={`${cols} border-b border-gray-200 bg-gray-100 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-500`}>
          <span>Project</span>
          <span>Total Leads</span>
          <span className="hidden @min-[700px]/proj:block">Status Breakdown</span>
        </div>
        {ordered.map((p, i) => {
          const shown = rows.includes(p);
          return (
            <div
              key={p.name}
              aria-hidden={!shown}
              className={`${cols} border-b border-gray-200 px-3 py-2.5 last:border-0 ${shown ? "animate-[demo-toast_300ms_ease-out]" : "invisible"} ${i >= 3 ? "max-sm:hidden" : ""}`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <ProjectAvatar color={projectColor[p.name] ?? "#6719FC"} size="size-9" />
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-medium text-gray-950">{p.name}</span>
                  <span className="block text-[11px] text-gray-600">{p.type}</span>
                </span>
              </span>
              <span className="flex items-center">
                <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#AAEFC6] px-1.5 text-[10px] font-medium text-black">{p.total}</span>
              </span>
              {/* on a narrow screen only the first stages show, so rows stay short */}
              <span className="col-span-2 flex flex-wrap gap-1.5 max-sm:[&>*:nth-child(n+4)]:hidden @min-[700px]/proj:col-span-1">
                {p.breakdown.map(([status, count]) => (
                  <span
                    key={status}
                    ref={status === "contacted" && shown && i === 0 ? chipRef : undefined}
                    className={`transition-opacity duration-300 ${lit && lit !== status ? "opacity-35" : ""}`}
                  >
                    <StagePill label={STAGE[status].label} color={STAGE[status].color} count={count} lit={lit === status} />
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>

      {/* the arrow on computers, the fingertip on phones */}
      {chat.overlay}
      {layer}
    </div>
  );
}
