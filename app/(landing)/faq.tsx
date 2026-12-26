"use client";

// Option 2 FAQ, laid out like the reference: a centred heading with a green
// underline, a "Talk to us" card with a clay chat-and-headset icon on the left, and the
// questions as a clean divided list on the right. Same questions and answers
// as the home page FAQ, kept here so the home page is untouched.

import Image from "next/image";
import { useState } from "react";
import { Plus, Question } from "@phosphor-icons/react/dist/ssr";
import OpenContact from "../components/open-contact";

const items = [
  {
    q: "What is Endpoint Leads?",
    a: "It is an agentic AI system that helps any business manage its leads, team and projects in one place.",
  },
  {
    q: "What does agentic AI mean?",
    a: "It means the AI can do tasks for you, such as replying to a customer or adding a lead. It does not only give information.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "No. You can type or speak to the CRM Assistant in simple words.",
  },
  {
    q: "Will the AI replace my team?",
    a: "No. It handles routine work, so your team has more time for customers and sales.",
  },
  {
    q: "Do I stay in control?",
    a: "Yes. You decide who can approve content and tasks, and what happens next.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. You can use the mobile app or your browser.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-28 px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:gap-16">
        {/* heading */}
        {/* left-aligned on phones, in line with the card below; centred from tablets up */}
        <div className="flex flex-col items-start gap-3 text-left sm:items-center sm:gap-5 sm:text-center">
          <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-[12.5px] font-medium text-[#111113] sm:text-[13px]">FAQ</span>
          <h2 id="faq-heading" className="text-[1.75rem] sm:text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-balance">
            Common{" "}
            <span className="relative inline-block">
              questions
              <svg aria-hidden="true" viewBox="0 0 240 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-3 left-0 h-[0.3em] w-full">
                <defs>
                  <linearGradient id="faq-underline" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#4ade80" />
                    <stop offset="1" stopColor="#16a34a" />
                  </linearGradient>
                </defs>
                <path d="M4 14 C 60 6, 150 4, 236 9" pathLength={1} fill="none" stroke="url(#faq-underline)" strokeWidth="6" strokeLinecap="round" className="underline-draw" />
              </svg>
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-5 sm:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-12">
          {/* talk to us */}
          <div className="flex flex-col items-start gap-3 rounded-[20px] bg-[#f3f0eb] p-5 sm:gap-5 sm:rounded-[24px] sm:p-7">
            <Image src="/option-2/help-chat-w.webp" alt="" width={128} height={128} className="size-16 mix-blend-multiply sm:size-24" />
            <div className="mt-1 flex flex-col gap-1.5 sm:mt-4 sm:gap-2">
              <h3 className="text-[19px] font-medium tracking-[-0.02em] text-[#111113] sm:text-[22px]">Talk to us</h3>
              <p className="text-[15px] leading-relaxed text-[#5b5b63]">
                Our team is here to help. Send us a message and we will reply shortly.
              </p>
            </div>
            <OpenContact className="inline-flex h-10 items-center gap-2 rounded-xl border border-black/[0.08] bg-white px-4 text-[14px] font-medium text-[#111113] shadow-[0_1px_2px_rgba(17,17,19,0.06)] transition-colors hover:border-[#111113]">
              Contact us <Question className="size-4" />
            </OpenContact>
          </div>

          {/* questions */}
          <ul className="flex flex-col">
            {items.map((item, index) => {
              const isOpen = open === index;
              return (
                <li key={item.q} className="border-b border-black/[0.08]">
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="group flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] sm:gap-6 font-medium text-[#111113] sm:py-6 sm:text-[17px]"
                    >
                      {item.q}
                      <Plus
                        aria-hidden="true"
                        className={`size-5 flex-none text-[#6b6b72] transition-transform duration-300 group-hover:text-[#111113] ${isOpen ? "rotate-45" : ""}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${index}`}
                    role="region"
                    aria-labelledby={`faq-q-${index}`}
                    className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[36rem] pb-4 pr-6 text-[14px] leading-relaxed text-[#5b5b63] sm:pb-6 sm:pr-10 sm:text-[15px]">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
