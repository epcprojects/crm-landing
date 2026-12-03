"use client";

// The legal pages' "On this page" list for phones and tablets: a fold-out under
// the title. The list itself is only built once the fold-out is opened, so the
// page's HTML carries a single contents list (the sticky one beside the text on
// laptops) and readers and crawlers do not see the contents twice.

import { useState } from "react";

type Props = {
  sections: { text: string; href: string }[];
  accent: string;
  hoverAccent: string;
};

export default function LegalMobileToc({ sections, accent, hoverAccent }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <details className="group border-y border-black/10 py-3" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-bold text-ink marker:content-none">
        On this page
        <span aria-hidden="true" className={`${accent} transition-transform group-open:rotate-45`}>+</span>
      </summary>
      {open && (
        <ol className="mt-3 max-h-64 space-y-1 overflow-y-auto border-l border-black/10 pl-3">
          {sections.map((section) => (
            <li key={section.text}>
              <a href={section.href} className={`block py-1.5 text-[13px] font-semibold leading-snug text-body ${hoverAccent}`}>
                {section.text}
              </a>
            </li>
          ))}
        </ol>
      )}
    </details>
  );
}
