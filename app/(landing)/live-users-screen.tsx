"use client";

// Option 2's users screen, used by a scripted pointer (an arrow on computers,
// a fingertip on phones): it searches for an agent, filters by role from a
// dropdown, and invites a new user, after which Pending Invites goes up by
// one. Rows that are filtered out keep their space, so the card never changes
// height. The shared dashboard screen (home page) is left as it is. Every
// name and email is sample data.

import { useEffect, useRef, useState } from "react";
import { ChatCircleDots, DotsThreeVertical, EnvelopeSimple, FunnelSimple, PaperPlaneTilt, Plus, TreeStructure, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { Badge, InitialsAvatar } from "../components/crm/crm-ui";
import { prefersStill, useHand, useOnScreen, wait } from "./live-demo";
import { useMascotChat } from "../components/crm/mascot-chat";

import { DemoSelect, SearchBox } from "./live-screen-parts";

type Role = "All Roles" | "Agents" | "Viewer";
const roles: Role[] = ["All Roles", "Agents", "Viewer"];

const users: { name: string; email: string; dept: string; role: Exclude<Role, "All Roles"> }[] = [
  { name: "Ali Raza", email: "ali.raza@example.com", dept: "Sales", role: "Agents" },
  { name: "Maha Khan", email: "maha.khan@example.com", dept: "Sales", role: "Agents" },
  { name: "Zoya Ahmed", email: "zoya.ahmed@example.com", dept: "Marketing", role: "Agents" },
  { name: "Hamza Sheikh", email: "hamza.sheikh@example.com", dept: "Sales", role: "Agents" },
  { name: "Sana Iqbal", email: "sana.iqbal@example.com", dept: "Operations", role: "Viewer" },
  { name: "Omar Farooq", email: "omar.farooq@example.com", dept: "Marketing", role: "Agents" },
];

const cols =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 @min-[480px]/org:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto] @min-[560px]/org:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto] @min-[760px]/org:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]";
const newEmail = "bilal.ahmed@example.com";

const ASK = { ask: "Who replied fastest today?", reply: "Ali Raza, in 4 minutes on average. Maha Khan is next with 6 minutes.", action: "View team", then: [{ ask: "Who needs help this week?", reply: "Hamza Sheikh has 6 leads with no reply for over a day.", action: "Open his leads" }] };

export default function LiveUsersScreen() {
  const root = useRef<HTMLDivElement>(null);
  const running = useOnScreen(root);
  const { make, reset, layer } = useHand();
  // the AI Mascot in the corner: once a round, the pointer opens it and asks a question
  const chat = useMascotChat(ASK);

  const [query, setQuery] = useState("");
  const [role, setRole] = useState<Role>("All Roles");
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState<Role | null>(null);
  const [invite, setInvite] = useState(false);
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(1);

  const searchRef = useRef<HTMLSpanElement>(null);
  const clearRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const optionRefs = useRef<Partial<Record<Role, HTMLSpanElement | null>>>({});
  const addRef = useRef<HTMLSpanElement>(null);
  const emailRef = useRef<HTMLSpanElement>(null);
  const sendRef = useRef<HTMLSpanElement>(null);

  // the script: search, filter by role, invite someone, repeat
  useEffect(() => {
    const box = root.current;
    if (!box || !running || prefersStill()) return;
    let stop = false;
    const hand = make(box, () => !stop);

    const pick = async (r: Role) => {
      await hand.go(roleRef.current);
      await hand.click();
      if (stop) return;
      setMenu(true);
      await wait(450);
      await hand.go(optionRefs.current[r], 600);
      setHover(r);
      await hand.click();
      if (stop) return;
      setRole(r);
      setMenu(false);
      setHover(null);
    };

    (async () => {
      hand.start();
      await wait(800);
      while (!stop) {
        setPending(1);
        // 1. search for an agent, letter by letter, then clear it
        await hand.go(searchRef.current);
        await hand.click();
        for (const ch of "Maha") {
          if (stop) return;
          setQuery((q) => q + ch);
          await wait(180);
        }
        await wait(1500);
        await hand.go(clearRef.current, 700);
        await hand.click();
        setQuery("");
        await wait(900);

        // 2. show only the viewers, then every role again
        await pick("Viewer");
        await wait(1800);
        await pick("All Roles");
        await wait(900);

        // 3. invite a new agent: type the email and send it
        await hand.go(addRef.current);
        await hand.click();
        if (stop) return;
        setInvite(true);
        await wait(500);
        await hand.go(emailRef.current, 600);
        await hand.click();
        for (let i = 1; i <= newEmail.length; i += 2) {
          if (stop) return;
          setEmail(newEmail.slice(0, i));
          await wait(70);
        }
        setEmail(newEmail);
        await wait(600);
        await hand.go(sendRef.current, 700);
        await hand.click();
        if (stop) return;
        setInvite(false);
        setEmail("");
        setPending(2);
        await wait(2600);

        // 4. ask the AI Mascot a question
        await chat.play(hand, () => !stop);
        await wait(900);
      }
    })();

    return () => {
      stop = true;
      setQuery("");
      setRole("All Roles");
      setMenu(false);
      setHover(null);
      setInvite(false);
      setEmail("");
      setPending(1);
      reset();
      chat.reset();
    };
  }, [running, make, reset, chat.play, chat.reset]);

  const rows = users.filter((u) => (!query || u.name.toLowerCase().includes(query.toLowerCase())) && (role === "All Roles" || u.role === role));
  // every user keeps a row; the hidden ones stay below as blank space
  const ordered = [...rows, ...users.filter((u) => !rows.includes(u))];

  return (
    <div ref={root} className="@container/org relative flex min-w-0 flex-1 flex-col">
      {/* the Organization page's line tabs, Members chosen */}
      <div className="flex gap-4 overflow-hidden border-b border-gray-200 px-3 pt-2">
        {["Departments", "Members", "Roles", "Teams", "Organogram", "Reports", "Lead pipeline"].map((t, k) => (
          <span key={t} className={`-mb-px flex shrink-0 items-center gap-1.5 border-b-2 pb-2 text-[11.5px] ${t === "Members" ? "border-[#6719FC] font-semibold text-gray-950" : "border-transparent text-gray-500"} ${k > 3 ? "hidden @min-[620px]/org:flex" : ""}`}>
            {t === "Members" ? <UsersThree weight="fill" className="size-3.5 text-[#6719FC]" /> : null}
            {t}
            {t === "Members" ? (
              <span key={pending} className="rounded-full bg-[#F3EDFF] px-1.5 text-[10px] font-semibold text-[#6719FC] motion-safe:animate-[pop-in_0.4s_ease-out]">{users.length + pending - 1}</span>
            ) : null}
          </span>
        ))}
      </div>

      <div className="relative z-10 flex flex-wrap items-center gap-2 px-3 py-2.5">
        <SearchBox query={query} boxRef={searchRef} clearRef={clearRef} className="w-full @min-[520px]/org:w-48" />
        <span className="ml-auto hidden h-7 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 text-[11px] font-medium text-gray-700 @min-[700px]/org:inline-flex">
          <FunnelSimple className="size-3.5" /> Filters
        </span>
        <DemoSelect
          label="All Roles"
          options={roles}
          value={role}
          open={menu}
          hover={hover}
          buttonRef={roleRef}
          optionRef={(o, el) => {
            optionRefs.current[o] = el;
          }}
          className="w-[96px] flex-none max-[699px]:ml-auto"
        />
        <span ref={addRef} className="btn-primary inline-flex h-8 flex-none items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[11.5px] font-semibold">
          <Plus weight="bold" className="size-3" />
          Add Member
        </span>
      </div>

      <div className="mx-3 mb-3 flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className={`${cols} border-b border-gray-200 bg-gray-50 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-gray-600`}>
          <span>Person</span>
          <span className="hidden @min-[560px]/org:block">Department</span>
          <span className="hidden @min-[760px]/org:block">Teams</span>
          <span className="hidden @min-[480px]/org:block">Role</span>
          <span className="text-right">Actions</span>
        </div>
        {ordered.map((u, i) => {
          const shown = rows.includes(u);
          return (
            <div
              key={u.email}
              aria-hidden={!shown}
              className={`${cols} border-b border-gray-100 px-3 py-2.5 last:border-0 ${shown ? "animate-[demo-toast_300ms_ease-out]" : "invisible"} ${i >= 4 ? "max-sm:hidden" : ""}`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <InitialsAvatar name={u.name} size="size-8" />
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-medium text-gray-900">{u.name}</span>
                  <span className="block truncate text-[10.5px] text-gray-500">{u.email}</span>
                </span>
              </span>
              <span className="hidden @min-[560px]/org:block">
                <Badge tone="purple">{u.dept}</Badge>
              </span>
              <span className="hidden @min-[760px]/org:block">
                <Badge tone="blue">{u.dept} Team</Badge>
              </span>
              <span className="hidden @min-[480px]/org:block">
                <Badge tone={u.role === "Viewer" ? "gray" : "teal"}>{u.role === "Viewer" ? "Viewer" : "Sales Agent"}</Badge>
              </span>
              <span className="flex items-center justify-end gap-1.5">
                <span className="grid size-7 place-items-center rounded-lg border border-gray-200 bg-white text-[#6719FC]">
                  <ChatCircleDots weight="fill" className="size-3.5" />
                </span>
                <span className="hidden size-7 place-items-center rounded-lg border border-gray-200 bg-white text-gray-600 @min-[480px]/org:grid">
                  <TreeStructure className="size-3.5" />
                </span>
                <DotsThreeVertical weight="bold" className="size-3.5 text-gray-400" />
              </span>
            </div>
          );
        })}
      </div>

      {/* the invite form, over a soft backdrop */}
      <div aria-hidden="true" className={`absolute inset-0 z-20 grid place-items-center rounded-xl bg-[#101828]/20 p-3 transition-opacity duration-300 ${invite ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <div className={`flex w-full max-w-[300px] flex-col gap-2.5 rounded-2xl bg-white p-4 shadow-[0_24px_48px_-16px_rgba(16,24,40,0.45)] transition-[scale,translate] duration-300 ${invite ? "translate-y-0 scale-100" : "translate-y-2 scale-95"}`}>
          <p className="text-[14px] font-semibold text-[#101828]">Add a member</p>
          <span className="text-[10px] font-medium text-[#344054]">Email</span>
          <span
            ref={emailRef}
            className={`-mt-1.5 flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] ${email ? "border-[#7a5af8] text-[#101828] shadow-[0_0_0_3px_rgba(122,90,248,0.15)]" : "border-[#d0d5dd] text-[#98a2b3]"}`}
          >
            <EnvelopeSimple className="size-3.5 flex-none" />
            <span className="truncate">{email || "name@office.com"}</span>
            {email && <span className="-ml-1 h-3 w-px animate-pulse bg-[#101828]" />}
          </span>
          <span className="flex items-center justify-between text-[11px] text-[#475467]">
            Role <Badge tone="teal">Sales Agent</Badge>
          </span>
          <span ref={sendRef} className={"btn-primary inline-flex h-8 items-center justify-center gap-1.5 rounded-lg px-3 text-[11.5px] font-semibold"}>
            <PaperPlaneTilt weight="fill" className="size-3" /> Send invite
          </span>
        </div>
      </div>

      {/* the arrow on computers, the fingertip on phones */}
      {chat.overlay}
      {layer}
    </div>
  );
}
