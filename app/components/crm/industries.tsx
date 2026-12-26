"use client";

// The industries section: the kinds of business Endpoint Leads fits, from the "Universal Leads Management SaaS"
// document (section 3, the industry pipeline catalog: 44 workflows in 10 industries). Pick an industry on the tabs
// (each with its own 3D icon, made in Higgsfield); its workflows show as cards with their numbered steps and how the sale ends.

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Reveal from "../reveal";

type Workflow = { name: string; stages: string[]; ends: string };
type Industry = { name: string; icon: string; tone: string; items: Workflow[] };

const industries: Industry[] = [
  {
    name: "Real estate",
    icon: "/industries/real-estate.webp",
    tone: "#0BA5EC",
    items: [
      { name: "Property purchase", stages: ["Inquiry","Contacted","Requirements","Qualified","Shortlist","Visit scheduled","Visit completed","Negotiation","Token","Agreement","Won"], ends: "Verified sale" },
      { name: "Property sale", stages: ["Seller inquiry","Contacted","Details","Ownership verification","Valuation","Listing approved","Buyer matched","Negotiation","Agreement","Won"], ends: "Verified sale" },
      { name: "Rental", stages: ["Inquiry","Contacted","Tenant qualified","Match","Visit","Terms","Deposit","Lease signed"], ends: "Signed lease" },
      { name: "Project booking", stages: ["Inquiry","Qualified","Project presented","Site visit","Unit selected","Payment plan","Booking amount","Allocation"], ends: "Confirmed allocation" },
    ],
  },
  {
    name: "B2B services",
    icon: "/industries/b2b.webp",
    tone: "#6719FC",
    items: [
      { name: "Software development", stages: ["Inquiry","Discovery","Requirements","Technical assessment","Estimate","Proposal","Negotiation","Contract"], ends: "Signed contract" },
      { name: "SaaS sales", stages: ["New","Qualified","Demo scheduled","Demo completed","Trial","Evaluation","Subscription"], ends: "Activated subscription" },
      { name: "Digital marketing", stages: ["Inquiry","Audit","Discovery","Strategy","Proposal","Negotiation","Retainer"], ends: "Signed retainer" },
      { name: "IT consulting", stages: ["Inquiry","Consultation","Scope","Solution","Commercial approval","Contract"], ends: "Signed contract" },
      { name: "Accounting and taxation", stages: ["Inquiry","Consultation","Documents reviewed","Scope","Fee quote","Engagement"], ends: "Engagement confirmed" },
      { name: "Legal services", stages: ["Inquiry","Conflict check","Consultation","Assessment","Fee agreement","Engagement"], ends: "Accepted engagement" },
      { name: "Recruitment agency", stages: ["Employer inquiry","Hiring requirement","Terms","Agreement","Assignment"], ends: "Confirmed assignment" },
      { name: "Corporate training", stages: ["Inquiry","Needs assessment","Program","Quote","Approval","Booking"], ends: "Confirmed booking" },
    ],
  },
  {
    name: "Retail",
    icon: "/industries/retail.webp",
    tone: "#F79009",
    items: [
      { name: "E-commerce", stages: ["Inquiry","Product selected","Cart","Checkout","Payment confirmed","Order"], ends: "Accepted order" },
      { name: "Wholesale", stages: ["Inquiry","Business verified","Requirements","Bulk quote","Negotiation","Purchase order"], ends: "Accepted PO" },
      { name: "Furniture", stages: ["Inquiry","Requirements","Design","Measurement","Quote","Approval","Order"], ends: "Confirmed order" },
      { name: "Electronics", stages: ["Inquiry","Product match","Availability","Quote","Payment","Sale"], ends: "Completed sale" },
      { name: "Fashion", stages: ["Inquiry","Style/size","Availability","Order confirmation","Payment"], ends: "Accepted paid order" },
      { name: "Jewellery", stages: ["Inquiry","Budget qualified","Design","Quote","Negotiation","Order"], ends: "Confirmed order" },
    ],
  },
  {
    name: "Healthcare",
    icon: "/industries/healthcare.webp",
    tone: "#F04438",
    items: [
      { name: "Hospital or clinic", stages: ["Inquiry","Appointment requirement","Scheduled","Confirmed","Attended"], ends: "Attended appointment" },
      { name: "Dental clinic", stages: ["Inquiry","Consultation","Assessment","Treatment plan","Consent","Booking"], ends: "Treatment booked" },
      { name: "Aesthetic clinic", stages: ["Inquiry","Consultation","Suitability assessment","Proposal","Consent","Booking"], ends: "Confirmed booking" },
      { name: "Gym and fitness", stages: ["Inquiry","Goals","Consultation","Trial","Plan","Membership"], ends: "Membership activated" },
      { name: "Nutrition services", stages: ["Inquiry","Consultation","Assessment","Plan","Enrollment"], ends: "Enrollment" },
    ],
  },
  {
    name: "Education",
    icon: "/industries/education.webp",
    tone: "#17B26A",
    items: [
      { name: "School admissions", stages: ["Inquiry","Parent contacted","Eligibility","Campus visit","Application","Assessment","Offer","Enrollment"], ends: "Enrollment confirmed" },
      { name: "University admissions", stages: ["Inquiry","Program","Eligibility","Application","Verification","Decision","Enrollment"], ends: "Enrollment confirmed" },
      { name: "Online courses", stages: ["Inquiry","Course match","Demo","Registration","Payment","Enrollment"], ends: "Enrollment" },
      { name: "Study abroad", stages: ["Inquiry","Profile","Country","University","Application","Offer","Service conversion"], ends: "Agreed paid service" },
      { name: "Coaching academy", stages: ["Inquiry","Assessment","Batch","Trial","Registration","Fee"], ends: "Paid registration" },
    ],
  },
  {
    name: "Automotive",
    icon: "/industries/automotive.webp",
    tone: "#475467",
    items: [
      { name: "Car dealership", stages: ["Inquiry","Requirement","Shortlist","Test drive","Quote","Negotiation","Booking","Sale"], ends: "Completed sale" },
      { name: "Used car purchase", stages: ["Seller inquiry","Details","Inspection","Valuation","Offer","Agreement","Purchase"], ends: "Purchase completed" },
      { name: "Car rental", stages: ["Inquiry","Dates/vehicle","Availability","Quote","Deposit","Booking"], ends: "Confirmed booking" },
      { name: "Logistics", stages: ["Inquiry","Shipment details","Route assessment","Quote","Approval","Booking"], ends: "Shipment booked" },
    ],
  },
  {
    name: "Construction",
    icon: "/industries/construction.webp",
    tone: "#DC6803",
    items: [
      { name: "Construction company", stages: ["Inquiry","Site assessment","Requirements","BOQ","Estimate","Proposal","Negotiation","Contract"], ends: "Signed contract" },
      { name: "Interior design", stages: ["Inquiry","Consultation","Measurement","Concept","Quote","Revision","Approval","Contract"], ends: "Signed contract" },
      { name: "Solar energy", stages: ["Inquiry","Consumption assessment","Survey","Design","Quote","Approval","Order"], ends: "Confirmed order" },
      { name: "Home maintenance", stages: ["Inquiry","Problem","Inspection","Estimate","Approval","Booking"], ends: "Service booked" },
      { name: "Security systems", stages: ["Inquiry","Survey","Requirements","Design","Quote","Approval","Booking"], ends: "Installation booked" },
    ],
  },
  {
    name: "Hospitality",
    icon: "/industries/hospitality.webp",
    tone: "#EE46BC",
    items: [
      { name: "Hotel", stages: ["Inquiry","Dates/guests","Availability","Offer","Reservation","Confirmation"], ends: "Confirmed reservation" },
      { name: "Travel agency", stages: ["Inquiry","Destination/budget","Itinerary","Quote","Approval","Payment","Booking"], ends: "Confirmed booking" },
      { name: "Umrah and Hajj", stages: ["Inquiry","Requirements","Package","Eligibility/documents","Quote","Payment","Booking"], ends: "Confirmed booking" },
      { name: "Event management", stages: ["Inquiry","Requirements","Venue/services","Proposal","Negotiation","Deposit","Booking"], ends: "Confirmed booking" },
    ],
  },
  {
    name: "Finance",
    icon: "/industries/finance.webp",
    tone: "#0E9384",
    items: [
      { name: "Insurance", stages: ["Inquiry","Coverage","Eligibility","Quote","Application","Underwriting","Policy issued"], ends: "Policy issued" },
      { name: "Banking and financing", stages: ["Inquiry","Preliminary eligibility","Application","KYC","Assessment","Approval","Disbursement"], ends: "Disbursement" },
    ],
  },
  {
    name: "Manufacturing",
    icon: "/industries/manufacturing.webp",
    tone: "#875BF7",
    items: [
      { name: "Manufacturing RFQ", stages: ["Inquiry","Specifications","Feasibility","Costing","Sample approval","Quote","Purchase order"], ends: "Accepted PO" },
    ],
  },
];

const total = industries.reduce((n, g) => n + g.items.length, 0);

/** The steps as simple pills, two lines at most; the rest fold into a "+4" pill that shows them all when tapped. */
function StagePills({ stages }: { stages: string[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [fit, setFit] = useState(stages.length);
  const [open, setOpen] = useState(false);
  // measure with every pill shown (an inline style beats the "hidden" class), keep the ones on the first two lines,
  // leaving room for the "+N" pill, then put the styles back. It only measures again when the width changes,
  // so it never loops.
  useLayoutEffect(() => {
    const el = list.current;
    if (!el || open) return;
    let width = -1;
    const measure = () => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      const items = [...el.querySelectorAll<HTMLElement>("[data-pill]")];
      const plus = el.querySelector<HTMLElement>("[data-plus]");
      items.forEach((li) => (li.style.display = "block"));
      if (plus) plus.style.display = "none";
      const tops = [...new Set(items.map((li) => li.offsetTop))].sort((x, y) => x - y);
      const n = tops.length <= 2 ? stages.length : Math.max(1, items.filter((li) => li.offsetTop <= tops[1]).length - 1);
      items.forEach((li) => (li.style.display = ""));
      if (plus) plus.style.display = "";
      setFit(n);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [stages, open]);
  const hidden = open ? 0 : stages.length - fit;
  return (
    <ol ref={list} className={`flex flex-wrap gap-1.5 ${open ? "" : "max-h-[58px] overflow-hidden"}`}>
      {stages.map((st, j) => (
        <li key={st + j} data-pill className={`rounded-full bg-[#f6f7f9] px-2.5 py-1 text-[12.5px] text-[#3d3d44] ${!open && j >= fit ? "hidden" : ""}`}>
          {st}
        </li>
      ))}
      {hidden > 0 && (
        <li data-plus>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Show ${hidden} more steps`}
            className="rounded-full bg-[#f1edff] px-2.5 py-1 text-[12.5px] font-semibold text-[#6719FC] transition-colors hover:bg-[#e6ddff]"
          >
            +{hidden}
          </button>
        </li>
      )}
    </ol>
  );
}

export function Industries() {
  const [active, setActive] = useState(0);
  const g = industries[active];
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  // on phones the tab row scrolls sideways: keep the chosen tab in view
  useEffect(() => {
    const tab = tabs.current[active];
    const row = tab?.parentElement;
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);
  return (
    <section id="industries" className="scroll-mt-28 px-4 py-8 sm:px-10 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-10">
        {/* heading styled like the other sections: grey pill, green underline on one word */}
        <div className="flex flex-col items-start gap-3 text-left sm:items-center sm:gap-5 sm:text-center">
          <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-[12.5px] font-medium text-[#111113] sm:text-[13px]">Industries</span>
          <h2 className="text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.04em] text-balance sm:text-[clamp(2.1rem,4.4vw,3.5rem)]">
            Made for the way<br className="hidden sm:block" />{" "}
            <span className="relative inline-block">
              your industry
              <svg aria-hidden="true" viewBox="0 0 240 20" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-3 left-0 h-[0.3em] w-full">
                <defs>
                  <linearGradient id="industries-underline" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#4ade80" />
                    <stop offset="1" stopColor="#16a34a" />
                  </linearGradient>
                </defs>
                <path d="M4 14 C 60 6, 150 4, 236 9" pathLength={1} fill="none" stroke="url(#industries-underline)" strokeWidth="6" strokeLinecap="round" className="underline-draw" />
              </svg>
            </span>{" "}
            sells
          </h2>
          <p className="max-w-[40rem] text-[15px] text-[#5b5b63] sm:text-[17px]">
            {total} sales workflows across {industries.length} industries. Pick yours to see the steps a lead goes through, from the first enquiry to the sale.
          </p>
        </div>

        {/* the industry tabs, each icon in its industry's colour; they wrap on laptops and scroll sideways on phones */}
        <div role="tablist" aria-label="Industries" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden">
          {industries.map((x, i) => (
            <button
              key={x.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`inline-flex flex-none items-center gap-2 rounded-full border py-2 pl-3 pr-4 text-[14px] font-medium transition-colors duration-200 ${
                active === i ? "border-[#6719FC] bg-[#6719FC] text-white shadow-[0_10px_24px_-12px_rgba(103,25,252,0.6)]" : "border-[#e6e8ec] bg-white text-[#3d3d44] hover:border-[#c9b8ff]"
              }`}
            >
              <Image src={x.icon} alt="" width={48} height={48} className="size-5 drop-shadow-[0_2px_3px_rgba(17,17,19,0.14)]" />
              {x.name}
            </button>
          ))}
        </div>

        {/* the chosen industry: its name and count, then one card per workflow */}
        <div role="tabpanel" aria-label={g.name} className="rounded-[24px] bg-[#f6f7f9] p-3 sm:rounded-[28px] sm:p-5">
          <div className="flex items-center gap-3 px-2 pb-3 pt-1 sm:pb-4">
            <Image src={g.icon} alt="" width={96} height={96} className="size-11 drop-shadow-[0_4px_6px_rgba(17,17,19,0.14)]" />
            <p className="text-[16px] font-semibold tracking-[-0.01em] text-[#111113] sm:text-[18px]">{g.name}</p>
            <span className="ml-auto rounded-full bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#5b5b63] shadow-[0_0_0_1px_rgba(16,24,40,0.06)]">
              {g.items.length} {g.items.length === 1 ? "workflow" : "workflows"}
            </span>
          </div>
          <Reveal key={g.name} className="grid gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
            {g.items.map((w, i) => (
              <article
                key={w.name}
                className="pw-in flex flex-col gap-3.5 rounded-[18px] bg-white p-5 shadow-[0_0_0_1px_rgba(16,24,40,0.05)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(16,24,40,0.08),0_18px_36px_-24px_rgba(16,24,40,0.35)]"
                style={{ "--i": i } as CSSProperties}
              >
                <h3 className="border-b border-black/[0.07] pb-3 text-[16.5px] font-semibold leading-snug tracking-[-0.015em] text-[#111113] sm:text-[18px]">{w.name}</h3>
                {/* the steps as simple pills */}
                <StagePills stages={w.stages} />
                <p className="mt-auto flex items-center gap-2.5 rounded-2xl bg-[#ecfdf3] py-2 pl-2 pr-3 text-[13px] text-[#067647]">
                  <Image src="/industries/won.webp" alt="" width={64} height={64} className="size-8 flex-none drop-shadow-[0_3px_4px_rgba(17,17,19,0.14)]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[#079455]">Ends with</span>
                    <span className="flex items-center gap-1.5 font-semibold leading-tight text-[#054f31]">
                      {w.ends}
                      <Image src="/industries/verified-green.webp" alt="Verified" width={40} height={40} className="size-4 flex-none" />
                    </span>
                  </span>
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
