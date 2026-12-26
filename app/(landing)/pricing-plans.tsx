"use client";

// The plan cards, built from the CRM's plan list: Basic, Standard and Premium,
// in the same card design as before, with Monthly / Yearly tabs above. What each card shows comes straight from the
// plan data below (users, WhatsApp numbers, social accounts, features, AI
// credit and what is charged separately). Plans sold online link to sign-up;
// plans sold through the team open the demo form.

import { useState } from "react";
import { Check, Gift } from "@phosphor-icons/react/dist/ssr";
import { DemoButton } from "./demo-button";
import { siteConfig } from "../site-config";

type Plan = {
  code: string;
  name: string;
  bestFor: string;
  howToBuy: "online" | "sales";
  pricePerMonth: number;
  pricePerYear: number;
  usersFrom: number;
  /** null: no upper limit */
  usersIncluded: number | null;
  /** null: no limit; 0: not included */
  whatsappNumbers: number | null;
  facebookPages: number | null;
  instagramAccounts: number | null;
  youtubeChannels: number | null;
  socialInbox: boolean;
  aiLeadCapture: boolean;
  postScheduling: boolean;
  aiCreditPerMonth: number;
  chargedSeparately: string;
  recommended: boolean;
};

// from the CRM's plan list, shown cheapest first so the recommended plan sits in the middle
const plans: Plan[] = [
  {
    code: "basic",
    name: "Basic",
    bestFor: "Small businesses managing their leads and team",
    howToBuy: "online",
    pricePerMonth: 5000,
    pricePerYear: 50000,
    usersFrom: 1,
    usersIncluded: 5,
    whatsappNumbers: 0,
    facebookPages: 0,
    instagramAccounts: 0,
    youtubeChannels: 0,
    socialInbox: false,
    aiLeadCapture: false,
    postScheduling: false,
    aiCreditPerMonth: 0,
    chargedSeparately: "Nothing else.",
    recommended: false,
  },
  {
    code: "standard",
    name: "Standard",
    bestFor: "Growing sales teams that also post and advertise",
    howToBuy: "online",
    pricePerMonth: 12000,
    pricePerYear: 120000,
    usersFrom: 6,
    usersIncluded: 15,
    whatsappNumbers: 2,
    facebookPages: 3,
    instagramAccounts: 3,
    youtubeChannels: 3,
    socialInbox: true,
    aiLeadCapture: true,
    postScheduling: true,
    aiCreditPerMonth: 2000,
    chargedSeparately: "WhatsApp message fees (billed by Meta) and advertising spend.",
    recommended: true,
  },
  {
    code: "premium",
    name: "Premium",
    bestFor: "Several branches or larger teams",
    howToBuy: "sales",
    pricePerMonth: 25000,
    pricePerYear: 250000,
    usersFrom: 16,
    usersIncluded: null,
    whatsappNumbers: null,
    facebookPages: null,
    instagramAccounts: null,
    youtubeChannels: null,
    socialInbox: true,
    aiLeadCapture: true,
    postScheduling: true,
    aiCreditPerMonth: 0,
    chargedSeparately: "WhatsApp message fees (billed by Meta) and advertising spend.",
    recommended: false,
  },
];

const money = (n: number) => `Rs ${n.toLocaleString("en-US")}`;

/** "2 WhatsApp numbers", "Unlimited Facebook pages", or null when not included. */
function count(n: number | null, one: string, many: string) {
  if (n === 0) return null;
  if (n === null) return `Unlimited ${many}`;
  return `${n} ${n === 1 ? one : many}`;
}

function rows(p: Plan) {
  const users = p.usersIncluded === null ? `${p.usersFrom} or more users` : `${p.usersFrom} to ${p.usersIncluded} users`;
  return [
    { label: users, on: true },
    { label: count(p.whatsappNumbers, "WhatsApp number", "WhatsApp numbers") ?? "WhatsApp numbers", on: p.whatsappNumbers !== 0 },
    { label: count(p.facebookPages, "Facebook page", "Facebook pages") ?? "Facebook pages", on: p.facebookPages !== 0 },
    { label: count(p.instagramAccounts, "Instagram account", "Instagram accounts") ?? "Instagram accounts", on: p.instagramAccounts !== 0 },
    { label: count(p.youtubeChannels, "YouTube channel", "YouTube channels") ?? "YouTube channels", on: p.youtubeChannels !== 0 },
    { label: "Social inbox", on: p.socialInbox },
    { label: "AI lead capture", on: p.aiLeadCapture },
    { label: "Post scheduling", on: p.postScheduling },
    ...(p.aiCreditPerMonth > 0 ? [{ label: `${p.aiCreditPerMonth.toLocaleString("en-US")} AI credit per month`, on: true }] : []),
  ];
}

/** Months a year's price saves against twelve monthly payments (2 for every plan today). */
function monthsSaved(p: Plan) {
  return Math.round((p.pricePerMonth * 12 - p.pricePerYear) / p.pricePerMonth);
}

export default function PricingPlans() {
  const [yearly, setYearly] = useState(false);
  const saved = Math.min(...plans.map(monthsSaved));
  return (
    <div className="flex flex-col items-center gap-6 sm:gap-10">
      {/* Monthly / Yearly tabs: the cards show the matching price from the plan data */}
      <div role="tablist" aria-label="Billing period" className="inline-flex items-center rounded-full border border-black/[0.06] bg-[#f3f4f6] p-1">
        {[
          { label: "Monthly", on: !yearly, set: false },
          { label: "Yearly", on: yearly, set: true },
        ].map((o) => (
          <button
            key={o.label}
            type="button"
            role="tab"
            aria-selected={o.on}
            onClick={() => setYearly(o.set)}
            className={`inline-flex h-10 items-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors ${
              o.on ? "bg-[#111113] text-white shadow-[0_6px_14px_-8px_rgba(17,17,19,0.6)]" : "text-[#3d3d44] hover:text-[#111113]"
            }`}
          >
            {o.label}
            {o.set && saved > 0 && (
              // plain white with green text; on the selected black tab it turns to frosted glass with white text
              <span
                className={`inline-flex items-center gap-1 rounded-full py-0.5 pl-1.5 pr-2 text-[11.5px] font-semibold transition-colors ${
                  o.on ? "bg-white/20 text-white backdrop-blur-md" : "bg-white text-[#16a34a]"
                }`}
              >
                <Gift weight="fill" className="size-3.5" />
                {saved} months free
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="mx-auto grid w-full max-w-xl items-stretch gap-3 sm:gap-4 lg:max-w-none lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.code}
            className={`flex flex-col gap-5 rounded-[22px] p-5 sm:gap-6 sm:rounded-[26px] sm:p-7 ${
              plan.recommended
                ? "border border-[#c9c1f5] bg-[linear-gradient(180deg,#d9d3fb_0%,#efecfd_55%,#f6f1ea_100%)] shadow-[0_30px_60px_-36px_rgba(73,57,210,0.45)]"
                : "border border-black/[0.06] bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-medium text-[#5b5b63]">Endpoint {plan.name}</p>
              {plan.recommended && <span className="rounded-full bg-[#12b76a] px-2.5 py-1 text-[11px] font-semibold text-white">Recommended</span>}
            </div>
            <div>
              <p className="text-[30px] font-semibold leading-none tracking-[-0.04em] sm:text-[36px]">
                {money(yearly ? plan.pricePerYear : plan.pricePerMonth)}
                <span className="text-[15px] font-medium tracking-normal text-[#5b5b63]"> / {yearly ? "year" : "month"}</span>
              </p>
              <p className="mt-2 text-[14px] text-[#5b5b63] sm:mt-3 sm:text-[15px]">{plan.bestFor}</p>
            </div>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {rows(plan)
                .filter((r) => r.on)
                .map((r) => (
                  <li key={r.label} className="flex items-center gap-2.5 text-[14px] sm:text-[15px]">
                    <Check weight="bold" className="size-4 flex-none text-[#111113]" /> {r.label}
                  </li>
                ))}
            </ul>
            <p className="text-[13px] leading-snug text-[#5b5b63]">
              <span className="font-medium text-[#3d3d44]">Charged separately:</span> {plan.chargedSeparately}
            </p>
            <div className="mt-auto">
              {plan.howToBuy === "online" ? (
                <a
                  href={siteConfig.signUpHref}
                  className={`inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-[15px] font-medium transition-colors ${
                    plan.recommended ? "bg-[#111113] text-white hover:bg-[#2a2a2e]" : "bg-[#f3f0eb] text-[#111113] hover:bg-[#ebe6df]"
                  }`}
                >
                  Get started
                </a>
              ) : (
                <DemoButton full light={!plan.recommended}>
                  Talk to sales
                </DemoButton>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
