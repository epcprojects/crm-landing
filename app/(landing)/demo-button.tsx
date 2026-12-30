"use client";

// Option 2's black pill button. It opens the talk-to-us sheet, the same one
// the home page uses, so every "demo" button leads to one place.

import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { useContact } from "../components/contact";

export function DemoButton({
  children,
  size = "md",
  light = false,
  full = false,
  raised = false,
  hoverArrow = true,
}: {
  children: ReactNode;
  size?: "sm" | "md";
  light?: boolean;
  full?: boolean;
  /** a clean white pill with a soft shadow under it, for coloured backgrounds */
  raised?: boolean;
  /** an arrow slides in on hover */
  hoverArrow?: boolean;
}) {
  const { openSheet } = useContact();
  return (
    <button
      type="button"
      onClick={() => openSheet("", "")}
      className={`group inline-flex flex-none items-center justify-center rounded-full font-medium transition-[background-color,box-shadow,transform] duration-200 ${
        size === "sm" ? "h-10 px-4 text-[14px]" : "h-11 px-5 text-[15px]"
      } ${full ? "w-full" : ""} ${
        raised
          ? "bg-white text-[#111113] shadow-[0_14px_30px_-10px_rgba(17,17,19,0.45),0_2px_6px_rgba(17,17,19,0.08)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(17,17,19,0.5),0_2px_6px_rgba(17,17,19,0.1)]"
          : light
            ? "bg-[#f3f0eb] text-[#111113] hover:bg-[#ebe6df]"
            : "bg-[#111113] text-white hover:bg-[#2a2a2e]"
      }`}
    >
      {children}
      {hoverArrow ? (
        <span aria-hidden="true" className="ml-0 inline-flex w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:w-4 group-hover:opacity-100">
          <ArrowRight weight="bold" className="size-4 flex-none" />
        </span>
      ) : null}
    </button>
  );
}
