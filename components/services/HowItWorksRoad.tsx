"use client";

import { useRef, type ReactNode } from "react";
import { Check, CheckCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { screenClass } from "@/components/sections/ScreenHeading";
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/components/motion/gsap";

type Step = { title: string; text: string };

/** Sticky header height (h-[4.5rem]); the pinned stage sits right under it. */
const HEADER = 72;

/**
 * "How it works" as a highway: a yellow taxi drives along the road as you scroll and passes
 * four roadside milestone stones (one per step). Each stone lights up as the taxi reaches it and
 * a small WhatsApp-style bubble shows what happens at that step.
 *
 * - Desktop (lg+): horizontal road; the stage is pinned under the header for a short scroll
 *   when it fits in the viewport, otherwise the drive is simply scrubbed while it scrolls past.
 * - Mobile/tablet: a vertical road down the left with the same stones; scrubbed, never pinned.
 * - Reduced motion / no JS: static layout, every step and bubble visible.
 *
 * Steps carry `data-state` ("static" | "upcoming" | "current" | "done"); all styling for the
 * states is plain CSS (Tailwind group-data variants), GSAP only flips the attribute.
 */
export function HowItWorksRoad({ steps, heading, footer }: { steps: Step[]; heading: ReactNode; footer?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const items = q<HTMLElement>("[data-step]");
      const stones = q<HTMLElement>("[data-stone]");
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add({ desktop: "(min-width: 1024px)", motion: MOTION_OK }, (ctx) => {
        const { desktop, motion } = ctx.conditions as { desktop: boolean; motion: boolean };
        if (!motion) return;

        const track = q<HTMLElement>(desktop ? "[data-track-x]" : "[data-track-y]")[0];
        const taxi = q<HTMLElement>(desktop ? "[data-taxi-x]" : "[data-taxi-y]")[0];
        if (!track || !taxi) return;

        const axis = desktop ? "x" : "y";
        const size = (n: HTMLElement) => (desktop ? n.offsetWidth : n.offsetHeight);
        const travel = () => Math.max(0, size(track) - size(taxi));

        // Stone centres along the road, measured from the start of the track.
        let centres: number[] = [];
        const measure = () => {
          const t = track.getBoundingClientRect();
          centres = stones.map((s) => {
            const r = s.getBoundingClientRect();
            return desktop ? r.left + r.width / 2 - t.left : r.top + r.height / 2 - t.top;
          });
        };

        let last = "";
        const update = (p: number) => {
          // the taxi's nose (a little behind the bumper) decides which stone has been reached
          const nose = p * travel() + size(taxi) * 0.85;
          let reached = 0;
          centres.forEach((c, i) => {
            if (nose >= c) reached = i + 1;
          });
          const current = Math.max(1, reached) - 1;
          const key = `${current}`;
          if (key === last) return;
          last = key;
          items.forEach((item, i) => {
            item.dataset.state = i < current ? "done" : i === current ? "current" : "upcoming";
          });
        };

        const fits = desktop && el.offsetHeight <= window.innerHeight - HEADER + 2;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => update(tl.progress()),
          scrollTrigger: fits
            ? {
                trigger: el,
                start: `top ${HEADER}px`,
                end: () => `+=${Math.round(window.innerHeight * 0.85)}`,
                pin: true,
                anticipatePin: 1,
                scrub: 0.6,
                refreshPriority: 1,
                invalidateOnRefresh: true,
                onRefresh: measure,
              }
            : {
                trigger: track,
                start: desktop ? "top 85%" : "top 70%",
                end: desktop ? "top 30%" : "bottom 55%",
                scrub: 0.6,
                invalidateOnRefresh: true,
                onRefresh: measure,
              },
        });

        tl.fromTo(taxi, { [axis]: 0 }, { [axis]: () => travel() }, 0);
        const wheels = q("[data-wheel]");
        if (desktop && wheels.length) tl.fromTo(wheels, { rotation: 0 }, { rotation: 1440, transformOrigin: "50% 50%" }, 0);

        measure();
        update(0);
        // the pin adds scroll distance: let every other trigger on the page re-measure
        if (fits) ScrollTrigger.refresh();

        return () => {
          items.forEach((item) => {
            item.dataset.state = "static";
          });
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative overflow-hidden">
      <Container className={`relative ${screenClass}`}>
        {heading}

        <div className="reveal relative mt-6 sm:mt-8">
          {/* Desktop road: full-bleed asphalt band with edge lines and centre dashes */}
          <div data-track-x aria-hidden="true" className="absolute inset-x-0 top-[11.75rem] hidden h-11 lg:block">
            <div className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-asphalt-2">
              <span className="absolute inset-x-0 top-1 h-px bg-paper/20" />
              <span className="absolute inset-x-0 bottom-1 h-px bg-paper/20" />
              <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,var(--color-sarson)_0_28px,transparent_28px_52px)] opacity-70" />
            </div>
            <div data-taxi-x className="absolute left-0 top-0.5 z-10 w-24 will-change-transform">
              <TaxiSide />
            </div>
          </div>

          {/* Mobile road: vertical band behind the stones */}
          <div data-track-y aria-hidden="true" className="absolute bottom-6 left-2 top-0 w-8 rounded-full bg-asphalt-2 lg:hidden">
            <span className="absolute inset-y-3 left-1/2 w-1 -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-sarson)_0_18px,transparent_18px_34px)] opacity-70" />
            <div data-taxi-y className="absolute left-1 top-0 w-6 will-change-transform">
              <TaxiTop />
            </div>
          </div>

          <ol className="relative grid gap-y-6 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-6">
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-step
                data-state="static"
                className="group/step relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 lg:flex lg:flex-col lg:items-center lg:text-center"
              >
                {/* chat bubble (illustration of the step) */}
                <div
                  aria-hidden="true"
                  className="col-start-2 row-start-2 mt-2.5 flex justify-start transition-[opacity,transform] duration-300 motion-reduce:transition-none group-data-[state=upcoming]/step:translate-y-2 group-data-[state=upcoming]/step:opacity-0 group-data-[state=current]/step:-translate-y-1 lg:order-1 lg:mt-0 lg:h-[7.5rem] lg:w-full lg:items-end lg:justify-center"
                >
                  <StepBubble index={i} />
                </div>

                {/* milestone stone */}
                <div className="col-start-1 row-span-2 row-start-1 flex justify-center lg:order-2 lg:mt-3">
                  <span
                    data-stone
                    className="relative z-20 flex h-14 w-11 items-end justify-center overflow-hidden rounded-b-md rounded-t-full bg-milestone shadow-[0_6px_14px_-6px_rgb(0_0_0/0.6)] transition-[opacity,transform,box-shadow] duration-300 motion-reduce:transition-none group-data-[state=upcoming]/step:opacity-45 group-data-[state=current]/step:scale-110 group-data-[state=current]/step:shadow-[0_0_0_4px_rgb(244_180_0/0.25),0_0_26px_rgb(244_180_0/0.5)]"
                  >
                    <span className="absolute inset-x-0 top-0 h-[42%] border-b-2 border-asphalt bg-sarson transition-colors duration-300 group-data-[state=upcoming]/step:bg-asphalt-3" />
                    <span className="signage relative pb-1 text-xl font-extrabold leading-none text-asphalt">{i + 1}</span>
                  </span>
                </div>

                {/* space for the road on desktop */}
                <div aria-hidden="true" className="hidden h-11 lg:order-3 lg:block" />

                {/* the step itself (real text) */}
                <div className="col-start-2 row-start-1 transition-opacity duration-300 motion-reduce:transition-none group-data-[state=upcoming]/step:opacity-50 lg:order-4 lg:mt-3">
                  <h3 className="text-lg font-extrabold leading-tight text-paper">{step.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-on-dark-muted lg:mx-auto lg:max-w-[15rem]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {footer}
      </Container>
    </div>
  );
}

/* ---------- step illustrations: generic sample chat, no names or prices ---------- */

const outgoing = "rounded-2xl rounded-br-sm bg-sign text-paper";
const incoming = "rounded-2xl rounded-bl-sm border border-asphalt-3 bg-asphalt-2 text-paper";

function StepBubble({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div className={`max-w-[15rem] px-3.5 py-2.5 text-left text-sm shadow-lg ${outgoing}`}>
          <p className="font-semibold">Ludhiana → Shimla</p>
          <p className="text-paper/80">Sat, 6 AM · 4 people</p>
          <p className="mt-0.5 flex items-center justify-end gap-1 text-[0.75rem] text-paper/60 lg:text-[0.65rem]">
            sent <CheckCheck className="size-3.5 text-[#53bdeb]" />
          </p>
        </div>
      );
    case 1:
      return (
        <div className={`max-w-[15rem] px-3 py-2.5 text-left text-sm shadow-lg ${incoming}`}>
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.1em] lg:text-[0.7rem] lg:tracking-[0.14em] text-on-dark-muted">Which car?</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="rounded-full border border-asphalt-3 px-2.5 py-0.5 text-xs">Sedan</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-sarson px-2.5 py-0.5 text-xs font-bold text-asphalt">
              <Check className="size-3" /> SUV
            </span>
            <span className="rounded-full border border-asphalt-3 px-2.5 py-0.5 text-xs">Tempo</span>
          </div>
        </div>
      );
    case 2:
      return (
        <div className={`max-w-[15rem] px-3.5 py-2.5 text-left text-sm shadow-lg ${incoming}`}>
          <p className="flex items-center gap-1.5 font-bold text-sarson">
            Confirmed <Check className="size-4" />
          </p>
          <p className="text-paper/85">Fare &amp; driver details shared</p>
        </div>
      );
    case 3:
      return (
        <div className={`max-w-[15rem] px-3.5 py-2.5 text-left text-sm shadow-lg ${incoming}`}>
          <p className="font-semibold">Your driver is here</p>
          <p className="mt-1 flex items-center gap-2 text-[0.75rem] text-on-dark-muted lg:text-[0.7rem]">
            <span className="relative block h-1 w-20 overflow-hidden rounded-full bg-asphalt-3">
              <span className="absolute inset-y-0 left-0 w-full rounded-full bg-sarson" />
            </span>
            Sit back, enjoy
          </p>
        </div>
      );
    default:
      return null;
  }
}

/* ---------- the taxi: yellow body, black roof stripe, orange roof light ---------- */

function TaxiSide() {
  return (
    <svg viewBox="0 0 96 40" className="block h-auto w-full drop-shadow-[0_6px_8px_rgb(0_0_0/0.45)]" aria-hidden="true">
      {/* speed lines */}
      <g stroke="#F4B400" strokeLinecap="round" strokeWidth="2" opacity="0.55">
        <line x1="0" y1="20" x2="7" y2="20" />
        <line x1="2" y1="26" x2="9" y2="26" />
      </g>
      {/* roof light */}
      <rect x="44" y="0.5" width="12" height="5" rx="1.5" fill="#FF4B1F" />
      {/* cabin */}
      <path d="M26 17 36 6.5h28L76 17Z" fill="#F4B400" />
      {/* black roof stripe */}
      <rect x="36" y="5" width="28" height="3" rx="1" fill="#17191E" />
      {/* windows */}
      <path d="M31 17 38.5 9.5H49V17Z" fill="#2F3B48" />
      <path d="M52 17V9.5h10.5L70 17Z" fill="#2F3B48" />
      {/* body */}
      <rect x="10" y="16" width="84" height="15" rx="6" fill="#F4B400" />
      <rect x="10" y="22" width="84" height="2.5" fill="#C98A00" />
      {/* lights */}
      <rect x="89" y="18.5" width="5" height="3.5" rx="1.5" fill="#FFFDF7" />
      <rect x="10" y="18.5" width="3.5" height="3.5" rx="1.5" fill="#B3261E" />
      {/* wheels */}
      <g data-wheel>
        <circle cx="30" cy="31" r="7" fill="#17191E" />
        <circle cx="30" cy="31" r="3" fill="#3A3E47" />
        <rect x="29.25" y="25" width="1.5" height="12" fill="#3A3E47" />
      </g>
      <g data-wheel>
        <circle cx="76" cy="31" r="7" fill="#17191E" />
        <circle cx="76" cy="31" r="3" fill="#3A3E47" />
        <rect x="75.25" y="25" width="1.5" height="12" fill="#3A3E47" />
      </g>
    </svg>
  );
}

function TaxiTop() {
  // seen from above, driving down the page
  return (
    <svg viewBox="0 0 24 44" className="block h-auto w-full drop-shadow-[0_4px_6px_rgb(0_0_0/0.5)]" aria-hidden="true">
      <rect x="1" y="1" width="22" height="42" rx="7" fill="#F4B400" />
      <rect x="4" y="7" width="16" height="5" rx="2" fill="#2F3B48" />
      <rect x="4" y="29" width="16" height="7" rx="2" fill="#2F3B48" />
      <rect x="10.5" y="12" width="3" height="17" fill="#17191E" />
      <rect x="7" y="18" width="10" height="4" rx="1.5" fill="#FF4B1F" />
      <rect x="3" y="40" width="5" height="2.5" rx="1" fill="#FFFDF7" />
      <rect x="16" y="40" width="5" height="2.5" rx="1" fill="#FFFDF7" />
    </svg>
  );
}
