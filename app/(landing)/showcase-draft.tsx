"use client";

// A big showcase card: the logo mark on a white tile, the headline in white on a
// purple-to-peach gradient, the page's "Book a free demo" button, then the live desktop app
// with the phone app overlapping its right edge on laptops.

import CrmDashboard from "../components/crm/crm-dashboard";
import { DemoButton } from "./demo-button";
import MobileDashboard from "./mobile-dashboard";

export default function ShowcaseDraft() {
  return (
    <section className="px-4 py-6 sm:px-10 sm:py-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[26px] bg-[radial-gradient(70%_60%_at_100%_0%,#ffb38a_0%,rgba(255,179,138,0)_60%),radial-gradient(60%_60%_at_0%_100%,#3b2bd0_0%,rgba(59,43,208,0)_70%),linear-gradient(160deg,#6a5be6_0%,#8b4fd8_40%,#e0569b_75%,#ff8a5c_100%)] px-4 pt-9 sm:rounded-[34px] sm:px-10 sm:pt-12">
        {/* a fine grain so the gradient feels soft rather than flat */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:radial-gradient(#fff_0.6px,transparent_0.6px)] [background-size:4px_4px]"
        />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-3 text-center sm:gap-4">
          {/* the CRM's blinking panther mascot on a white app-icon tile */}
          <span className="grid size-16 place-items-center overflow-hidden rounded-[20px] bg-white shadow-[0_20px_40px_-16px_rgba(40,20,110,0.55),inset_0_-3px_0_rgba(17,17,19,0.06)] sm:size-[76px] sm:rounded-[22px]">
            <video
              aria-hidden="true"
              src="/option-2/panther-blink.mp4"
              poster="/option-2/panther-mascot.jpg"
              autoPlay
              muted
              loop
              playsInline
              className="size-[82%] translate-y-0.5 object-contain"
            />
          </span>
          <h2 className="text-[1.8rem] font-semibold leading-[1.06] tracking-[-0.045em] text-white text-balance sm:text-[clamp(2.1rem,3.8vw,3.1rem)]">
            Manage all your leads and team in one agentic AI system
          </h2>
          {/* the same demo button as the rest of the page, in its light form for the gradient */}
          <DemoButton raised hoverArrow>Book a free demo</DemoButton>
        </div>

        {/* the live app: the desktop screen, with the phone over its right edge on laptops */}
        <div className="relative mx-auto mt-7 max-w-[52rem] sm:mt-9">
          <div className="rounded-t-[20px] border border-b-0 border-white/40 bg-white/25 p-1.5 pb-0 backdrop-blur sm:rounded-t-[28px] sm:p-2.5 sm:pb-0">
            {/* the new dashboard, the AI at work on it; drawn smaller so the whole screen fits the card */}
            <div className="max-h-[300px] overflow-hidden rounded-t-[15px] border border-b-0 border-black/[0.05] sm:max-h-[400px] sm:rounded-t-[20px]">
              <div className="[zoom:0.72]">
                {/* only the data and its animation here: the mascot's corner is below the window, so it is left out */}
                <CrmDashboard mascot={false} />
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-4 bottom-0 hidden origin-bottom-right scale-[0.5] lg:block xl:-right-6">
            <div className="pointer-events-auto">
              <MobileDashboard active />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
