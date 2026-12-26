"use client";

// The header's "Watch explainer video" button: a black pill with a play icon
// that opens the explainer video in a popup over the page. The popup closes on
// the close button, a click outside the video, or the Escape key, and the video
// stops when it closes.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "@phosphor-icons/react/dist/ssr";

const SRC = "/videos/explainer.mp4";

export function ExplainerVideoButton({ full = false, light = false }: { full?: boolean; /** the white pill beside "Book a free demo" */ light?: boolean }) {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const scrollY = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = scrollY;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          light
            ? "group inline-flex h-11 flex-none items-center gap-2.5 rounded-full bg-white/80 pl-1.5 pr-4 text-[15px] font-medium text-[#111113] shadow-[0_0_0_1px_rgba(17,17,19,0.08)] backdrop-blur transition-colors hover:bg-white"
            : `group inline-flex h-10 flex-none items-center justify-center gap-2 rounded-full bg-[#111113] pl-1.5 pr-4 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2a2e] ${full ? "w-full" : ""}`
        }
      >
        <span className={`grid place-items-center rounded-full transition-transform duration-300 group-hover:scale-110 ${light ? "size-8 bg-[#111113] text-white" : "size-7 bg-white/15"}`}>
          <Play weight="fill" className="size-3.5" />
        </span>
        Watch explainer video
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Explainer video"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] grid place-items-center bg-[#0b0b0d]/80 p-4 backdrop-blur-sm sm:p-8"
          >
            <div onClick={(e) => e.stopPropagation()} className="relative">
              <button
                ref={closeRef}
                type="button"
                aria-label="Close video"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75"
              >
                <X weight="bold" className="size-5" />
              </button>
              <video
                ref={videoRef}
                src={SRC}
                controls
                autoPlay
                playsInline
                className="block max-h-[85vh] w-auto max-w-[calc(100vw-2rem)] rounded-2xl bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
