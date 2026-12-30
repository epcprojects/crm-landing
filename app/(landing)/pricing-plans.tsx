"use client";

// The plan cards, built from the CRM's plan list: Basic, Standard and Premium,
// in the same card design as before, with Monthly / Yearly tabs above. What each card shows comes straight from the
// plan data below (users, WhatsApp numbers, social accounts, features, AI
// credit and what is charged separately). Plans sold online link to sign-up;
// plans sold through the team open the demo form.

import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Check, Gift, Sparkle, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "../components/crm/crm-ui";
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

/** YouTube's red play button, drawn small like the other brand marks. */
function YouTubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="#FF0000" />
      <path d="M10 8.8v6.4l5.6-3.2z" fill="#fff" />
    </svg>
  );
}

type Row = { icon: ReactNode; label: string };

/** A plan's features in groups, as the CRM's plan cards show them: Team, Social media, AI credits and Other features. */
function groups(p: Plan): { title: string; rows: Row[] }[] {
  const users = p.usersIncluded === null ? `${p.usersFrom} or more users` : `${p.usersFrom} to ${p.usersIncluded} users`;
  const social: Row[] = [
    { icon: <WhatsAppIcon size={16} />, label: count(p.whatsappNumbers, "WhatsApp number", "WhatsApp numbers") ?? "" },
    { icon: <FacebookIcon size={16} />, label: count(p.facebookPages, "Facebook page", "Facebook pages") ?? "" },
    { icon: <InstagramIcon size={16} />, label: count(p.instagramAccounts, "Instagram account", "Instagram accounts") ?? "" },
    { icon: <YouTubeIcon size={16} />, label: count(p.youtubeChannels, "YouTube channel", "YouTube channels") ?? "" },
  ].filter((r) => r.label);
  const tick = <Check weight="bold" className="size-4 text-[#111113]" />;
  const other: Row[] = [
    { icon: tick, label: "Leads and CRM" },
    { icon: tick, label: "Teams and calling" },
    ...(p.socialInbox ? [{ icon: tick, label: "Social inbox" }] : []),
    ...(p.aiLeadCapture ? [{ icon: tick, label: "AI lead capture" }] : []),
    ...(p.postScheduling ? [{ icon: tick, label: "Post scheduling" }] : []),
  ];
  return [
    { title: "Team", rows: [{ icon: <UsersThree weight="duotone" className="size-4 text-[#6719FC]" />, label: users }] },
    ...(social.length ? [{ title: "Social media", rows: social }] : []),
    ...(p.aiCreditPerMonth > 0
      ? [{ title: "AI credits", rows: [{ icon: <Sparkle weight="fill" className="size-4 text-[#6719FC]" />, label: `Rs ${p.aiCreditPerMonth.toLocaleString("en-US")} AI credit / month` }] }]
      : []),
    { title: "Other features", rows: other },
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
            className={`flex flex-col gap-4 rounded-[22px] p-5 sm:gap-5 sm:rounded-[26px] sm:p-6 ${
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
            {/* the features in groups, each under a small heading with a thin line above */}
            <div className="flex flex-col">
              {groups(plan).map((g) => (
                <div key={g.title} className={`flex flex-col gap-1.5 border-t py-2.5 first:pt-3 ${plan.recommended ? "border-[#6719FC]/15" : "border-black/[0.07]"}`}>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8e8e97]">{g.title}</p>
                  <ul className="flex flex-col gap-1.5">
                    {g.rows.map((r) => (
                      <li key={r.label} className="flex items-center gap-2 text-[13.5px] sm:text-[14px]">
                        <span className="grid size-4.5 flex-none place-items-center">{r.icon}</span>
                        {r.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-[13px] leading-snug text-[#5b5b63]">
              <span className="font-medium text-[#3d3d44]">Charged separately:</span> {plan.chargedSeparately}
            </p>
            <div className="mt-auto">
              {plan.howToBuy === "online" ? (
                <a
                  href={siteConfig.signUpHref}
                  className={`group inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-[15px] font-medium transition-colors ${
                    plan.recommended ? "bg-[#111113] text-white hover:bg-[#2a2a2e]" : "bg-[#f3f0eb] text-[#111113] hover:bg-[#ebe6df]"
                  }`}
                >
                  Get started
                  {/* an arrow slides in on hover, as on the demo buttons */}
                  <span aria-hidden="true" className="ml-0 inline-flex w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:w-4 group-hover:opacity-100">
                    <ArrowRight weight="bold" className="size-4 flex-none" />
                  </span>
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
