"use client";

// The AI Mascot in the corner of every app screen, and the little chat a visitor watches happen: the screen's own
// pointer (an arrow on computers, a fingertip on phones) clicks the mascot, the chat opens, a question is typed and
// sent, the mascot shows that it is typing, then answers with a short reply and a button, and the chat closes again.
// `useMascotChat(script)` gives the corner piece (`overlay`, drawn inside the screen's `relative` root) and `play(hand)`,
// which a screen's script awaits as one more step of its loop. Every name and number is sample data.

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { ArrowRight, ArrowsOutSimple, Ear, Lightning, Microphone, PaperPlaneRight, Question, SpeakerHigh, X } from "@phosphor-icons/react/dist/ssr";
import { PantherVideo } from "./crm-ui";
import { wait } from "../../(landing)/live-demo";

export type ChatScript = { ask: string; reply: string; action?: string; then?: { ask: string; reply: string; action?: string }[] };
export type Hand = { go: (el: HTMLElement | null | undefined, pause?: number) => Promise<void>; click: () => Promise<void> };
type Msg = { from: "me" | "ai"; text: string; action?: string };

const greet = "Good afternoon, Ali";

/** The mascot as the CRM draws it while thinking, with its glow (components/buddy/Mascot.tsx). */
function ThinkingMascot({ size }: { size: number }) {
  return (
    <span className="buddy-thinking relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <span aria-hidden="true" className="buddy-glow absolute inset-[12%] rounded-full bg-[#7C3AED]/40 blur-md" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/crm/buddy-mascot.webp" alt="" width={size} height={Math.round(size * 0.94)} className="relative" />
    </span>
  );
}

/** The cloud over its head, with three bouncing dots. */
function ThoughtCloud({ compact }: { compact: boolean }) {
  return (
    <span className="buddy-pop relative inline-block">
      <span className={`buddy-cloud relative flex items-center gap-1.5 bg-white font-medium text-gray-700 ${compact ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-[11px]"}`}>
        Analyzing your query
        <span aria-hidden="true" className="flex gap-0.5">
          {[0, 150, 300].map((d) => (
            <span key={d} className="size-1 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: `${d}ms` }} />
          ))}
        </span>
      </span>
    </span>
  );
}

/**
 * The corner piece, copied from the CRM's AI Companion (components/buddy/BuddyWidget.tsx and BuddyLauncher.tsx) and
 * drawn smaller: the floating mascot button at the bottom right, and the chat that opens in its place. On the phone the
 * chat fills the screen, as the CRM does on mobile.
 */
function Overlay({
  open,
  typed,
  msgs,
  typing,
  compact,
  bubble,
  btnRef,
  inputRef,
  sendRef,
  closeRef,
  right,
  bottom,
}: {
  right: string;
  bottom: string;
  open: boolean;
  typed: string;
  msgs: Msg[];
  typing: boolean;
  compact: boolean;
  bubble?: { title: string; text: string; action?: string } | null;
  btnRef: RefObject<HTMLSpanElement | null>;
  inputRef: RefObject<HTMLSpanElement | null>;
  sendRef: RefObject<HTMLSpanElement | null>;
  closeRef: RefObject<HTMLSpanElement | null>;
}) {
  const icon = compact ? 12 : 14;
  return (
    <div aria-hidden="true" className="pointer-events-none">
      {/* the chat window */}
      <section
        className={`absolute z-[26] flex flex-col overflow-hidden border border-gray-200 bg-white transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          compact ? "inset-0" : `${bottom} ${right} h-[min(530px,calc(100%-1.5rem))] w-[340px] rounded-2xl shadow-2xl`
        } ${open ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-95 opacity-0"}`}
        style={{ transformOrigin: "bottom right" }}
      >
        <header className={`btn-primary flex shrink-0 items-center text-white ${compact ? "gap-2 px-2.5 pb-2 pt-9" : "gap-2.5 px-3 py-2.5"}`}>
          <span className={`relative flex shrink-0 items-center justify-center rounded-full bg-white shadow-md ring-2 ring-white/40 ${compact ? "size-7" : "size-9"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/option-2/panther-mascot.jpg" alt="" className={`translate-y-0.5 object-contain mix-blend-multiply ${compact ? "size-5" : "size-6"} ${typing ? "animate-pulse" : ""}`} />
            <span className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-[#3920A0] ${typing ? "animate-pulse bg-amber-300" : "bg-emerald-400"}`} />
          </span>
          <div className="min-w-0 flex-1">
            <p className={`font-semibold leading-tight tracking-[-0.01em] ${compact ? "text-[11px]" : "text-[13px]"}`}>Your AI Companion</p>
            <p className={`mt-0.5 truncate text-white/75 ${compact ? "text-[8.5px]" : "text-[10px]"}`}>{typing ? "Looking it up..." : "Online · answers from your own records"}</p>
          </div>
          <div className="flex shrink-0 items-center gap-0.5">
            {!compact ? (
              <>
                <span className="grid size-6 place-items-center rounded-lg text-white/90"><Ear size={icon} weight="bold" /></span>
                <span className="grid size-6 place-items-center rounded-lg text-white/90"><SpeakerHigh size={icon} weight="bold" /></span>
                <span className="grid size-6 place-items-center rounded-lg text-white/90"><ArrowsOutSimple size={icon} weight="bold" /></span>
              </>
            ) : null}
            <span ref={closeRef} className="grid size-6 place-items-center rounded-lg text-white/90">
              <X size={icon} weight="bold" />
            </span>
          </div>
        </header>

        <div className={`flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-gray-50 ${compact ? "p-2.5" : "p-3"}`}>
          {!msgs.length && !typing ? (
            // the greeting with the blinking panther, as in an empty chat
            <div className="m-auto flex max-w-[15rem] flex-col items-center gap-1 text-center">
              <PantherVideo className={`object-contain mix-blend-multiply ${compact ? "size-[64px]" : "size-[84px]"}`} />
              <p className={`font-semibold tracking-[-0.01em] text-gray-900 ${compact ? "text-[13px]" : "text-[15px]"}`}>{greet} 👋</p>
              <p className={`leading-snug text-gray-600 ${compact ? "text-[10px]" : "text-[11px]"}`}>What would you like to know? Type it, or press the microphone and just say it.</p>
            </div>
          ) : null}
          {msgs.map((m, i) =>
            m.from === "me" ? (
              <p key={i} className={`btn-primary max-w-[85%] self-end rounded-2xl rounded-tr-sm text-white motion-safe:animate-[pop-in_0.3s_ease-out] ${compact ? "px-2.5 py-1.5 text-[10px]" : "px-3 py-2 text-[11.5px] leading-4"}`}>
                {m.text}
              </p>
            ) : (
              <div key={i} className="flex min-w-0 max-w-full items-start gap-1.5 self-start motion-safe:animate-[pop-in_0.3s_ease-out]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/option-2/panther-mascot.jpg" alt="" className={`mt-0.5 shrink-0 object-contain mix-blend-multiply ${compact ? "size-5" : "size-6"}`} />
                <article className={`flex min-w-0 flex-col gap-1.5 rounded-2xl rounded-tl-sm border border-gray-200 bg-white shadow-xs ${compact ? "p-2" : "p-2.5"}`}>
                  <p className={`text-gray-600 ${compact ? "text-[10px] leading-4" : "text-[11.5px] leading-[1.45]"}`}>{m.text}</p>
                  {m.action ? (
                    <span className={`inline-flex w-fit items-center gap-1 rounded-full bg-violet-50 font-semibold text-[#6719FC] ${compact ? "h-5 px-2 text-[9px]" : "h-6 px-2.5 text-[10.5px]"}`}>
                      {m.action}
                      <ArrowRight size={compact ? 9 : 10} weight="bold" />
                    </span>
                  ) : null}
                </article>
              </div>
            ),
          )}
          {typing ? (
            <div className="mt-2 flex items-end gap-1 self-start">
              <ThinkingMascot size={compact ? 30 : 38} />
              <span className="mb-6">
                <ThoughtCloud compact={compact} />
              </span>
            </div>
          ) : null}
        </div>

        {/* the input bar: quick actions, what can I ask, the question, the microphone and Send */}
        <div className={`shrink-0 bg-gray-50 ${compact ? "px-2.5 pb-6 pt-1" : "px-3 pb-3 pt-1"}`}>
          <div className="flex items-center gap-0.5 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
            <span className={`grid shrink-0 place-items-center rounded-full text-gray-500 ${compact ? "size-6" : "size-7"}`}><Lightning size={icon} /></span>
            {!compact ? <span className="grid size-7 shrink-0 place-items-center rounded-full text-gray-500"><Question size={icon} /></span> : null}
            <span ref={inputRef} className={`min-w-0 flex-1 truncate px-1 ${compact ? "text-[10px]" : "text-[11.5px]"}`}>
              {typed ? (
                <span className="text-gray-900">
                  {typed}
                  <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-pulse bg-gray-900" />
                </span>
              ) : (
                <span className="text-gray-500">Ask anything...</span>
              )}
            </span>
            <span className={`grid shrink-0 place-items-center rounded-full bg-violet-50 text-[#6719FC] ${compact ? "size-6" : "size-7"}`}><Microphone size={icon} weight="fill" /></span>
            <span ref={sendRef} className={`grid shrink-0 place-items-center rounded-full transition-colors ${compact ? "size-6" : "size-7"} ${typed ? "btn-primary text-white" : "bg-gray-100 text-gray-300"}`}>
              <PaperPlaneRight size={icon} weight="bold" />
            </span>
          </div>
        </div>
      </section>

      {/* the floating mascot button at the bottom right, with its note while the chat is closed */}
      <div className={`absolute z-[25] flex flex-col items-end transition-opacity duration-200 ${compact ? "bottom-[78px] right-2" : `${bottom} ${right}`} ${open ? "opacity-0" : "opacity-100"}`}>
        {!open && bubble ? (
          <div key={bubble.title} className="buddy-pop relative mb-3 w-[230px]">
            <div className="relative flex flex-col items-start gap-1 rounded-2xl border border-violet-200/80 bg-white py-3 pl-3.5 pr-8 text-left shadow-[0_12px_32px_rgba(76,29,149,0.18)]">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold leading-4 text-gray-900">
                <span className="size-2 shrink-0 rounded-full bg-red-500" />
                {bubble.title}
              </p>
              <p className="line-clamp-2 text-[11px] leading-4 text-gray-500">{bubble.text}</p>
              {bubble.action ? <span className="mt-0.5 inline-flex h-7 items-center rounded-full bg-[#6719FC]/10 px-3 text-[11px] font-semibold text-[#6719FC]">{bubble.action}</span> : null}
            </div>
            <span className="absolute -bottom-[7px] right-[22px] size-3.5 rotate-45 rounded-br-[4px] border-b border-r border-violet-200/80 bg-white" />
          </div>
        ) : null}
        <span ref={btnRef} className={`btn-primary relative flex items-center justify-center rounded-full shadow-lg ${compact ? "size-11" : "size-14"} ${bubble ? "buddy-wiggle" : "buddy-float"}`}>
          <span className={`flex items-center justify-center rounded-full bg-white ${compact ? "size-[38px]" : "size-[50px]"}`}>
            <span className="buddy-breathe relative inline-flex mix-blend-multiply">
              <PantherVideo className={`${compact ? "size-6" : "size-[34px]"} translate-y-1 object-contain`} />
            </span>
          </span>
          <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[11px] font-bold leading-4 text-white">{bubble ? 3 : 2}</span>
        </span>
      </div>
    </div>
  );
}

export function useMascotChat(
  script: ChatScript,
  { compact = false, bubble, right = "right-3", bottom = "bottom-3" }: { compact?: boolean; bubble?: { title: string; text: string; action?: string } | null; right?: string; bottom?: string } = {},
) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const btn = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLSpanElement>(null);
  const send = useRef<HTMLSpanElement>(null);
  const close = useRef<HTMLSpanElement>(null);
  // the script is read when the chat plays, so a new object on every render does not restart anything
  const said = useRef(script);
  useEffect(() => {
    said.current = script;
  });

  const reset = useCallback(() => {
    setOpen(false);
    setTyped("");
    setMsgs([]);
    setTyping(false);
  }, []);

  /** One run of the chat, driven by the screen's own pointer. */
  const play = useCallback(
    async (hand: Hand, alive: () => boolean) => {
      const script = said.current;
      await hand.go(btn.current);
      await hand.click();
      if (!alive()) return;
      setOpen(true);
      await wait(650);
      await hand.go(input.current, 700);
      await hand.click();
      const turns = [script, ...(script.then ?? [])];
      for (const [n, turn] of turns.entries()) {
        if (n > 0) {
          await wait(1800);
          await hand.go(input.current, 700);
          await hand.click();
        }
        for (const ch of turn.ask) {
          if (!alive()) return;
          setTyped((s) => s + ch);
          await wait(42);
        }
        await wait(300);
        await hand.go(send.current, 600);
        await hand.click();
        if (!alive()) return;
        setTyped("");
        setMsgs((m) => [...m, { from: "me", text: turn.ask }]);
        await wait(400);
        setTyping(true);
        await wait(1500);
        if (!alive()) return;
        setTyping(false);
        setMsgs((m) => [...m, { from: "ai", text: turn.reply, action: turn.action }]);
      }
      await wait(3400);
      await hand.go(close.current, 700);
      await hand.click();
      if (!alive()) return;
      setOpen(false);
      await wait(400);
      setMsgs([]);
    },
    [],
  );

  const overlay = <Overlay open={open} typed={typed} msgs={msgs} typing={typing} compact={compact} bubble={bubble} btnRef={btn} inputRef={input} sendRef={send} closeRef={close} right={right} bottom={bottom} />;
  return { overlay, play, reset, open };
}
