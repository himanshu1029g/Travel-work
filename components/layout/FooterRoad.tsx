import type { CSSProperties } from "react";
import styles from "./FooterRoad.module.css";

/**
 * Decorative road along the top of the footer: the brand taxi drives across in an endless loop
 * and overtakes a slower truck. Pure CSS (see the module file), no JavaScript.
 * With reduced motion the taxi is simply parked on the road.
 */
export function FooterRoad() {
  return (
    <div aria-hidden="true" className={styles.scene}>
      <Skyline />
      <div className={styles.road}>
        <div className={styles.dashes} />
      </div>
      <div className={styles.truckLane}>
        <Truck />
      </div>
      <div className={styles.taxiLane}>
        <Taxi />
      </div>
    </div>
  );
}

function Skyline() {
  return (
    <svg className={styles.skyline} focusable="false">
      <defs>
        {/* the hill line starts and ends at the same height so the tile repeats without a seam */}
        <pattern id="footer-skyline" width="520" height="48" patternUnits="userSpaceOnUse">
          <path d="M0 30C40 22 70 14 110 18s70 18 110 14 70-20 120-18 80 20 110 20 50 0 70-4V48H0Z" fill="#1F2229" />
          <g fill="#2A2E36">
            {/* poplars */}
            <ellipse cx="52" cy="32" rx="4" ry="15" />
            <ellipse cx="64" cy="35" rx="3.5" ry="12" />
            <ellipse cx="75" cy="33" rx="4" ry="14" />
            <ellipse cx="322" cy="34" rx="4" ry="13" />
            <ellipse cx="334" cy="31" rx="4" ry="16" />
            {/* round tree */}
            <circle cx="446" cy="32" r="9" />
            <rect x="444.5" y="38" width="3" height="10" />
            {/* dhaba with a water tank */}
            <path d="M176 48V32h44v16Z" />
            <path d="M172 32h52l-4-4h-44Z" />
            <rect x="204" y="20" width="10" height="7" rx="1.5" />
            <rect x="205.5" y="26" width="1.5" height="4" />
            <rect x="211" y="26" width="1.5" height="4" />
          </g>
          {/* lit door and window */}
          <g fill="#F4B400" opacity="0.45">
            <rect x="183" y="37" width="8" height="5" rx="0.5" />
            <rect x="203" y="37" width="7" height="11" rx="0.5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="48" fill="url(#footer-skyline)" />
    </svg>
  );
}

function Wheel({ left }: { left: CSSProperties["left"] }) {
  return (
    <svg viewBox="0 0 14 14" className={styles.wheel} style={{ left }} focusable="false">
      <circle cx="7" cy="7" r="7" fill="#0F1014" />
      <circle cx="7" cy="7" r="3.6" fill="#4A4F5A" />
      <path d="M7 1.6v10.8M1.6 7h10.8" stroke="#4A4F5A" strokeWidth="1.4" />
      <circle cx="7" cy="7" r="1.2" fill="#B9BDC6" />
    </svg>
  );
}

/** Same drawing as the taxi in "How it works" (components/services/HowItWorksRoad.tsx). */
function Taxi() {
  return (
    <div className={styles.taxi}>
      <div className={styles.body}>
        <svg viewBox="0 0 96 40" className={styles.beam} focusable="false">
          <defs>
            <linearGradient id="footer-beam">
              <stop offset="0" stopColor="#FCEFC7" stopOpacity="0.5" />
              <stop offset="0.92" stopColor="#FCEFC7" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 18.5 88 11q6 13 0 27L0 22Z" fill="url(#footer-beam)" />
        </svg>
        <svg viewBox="0 0 96 40" focusable="false">
          <g className={styles.speed} stroke="#F4B400" strokeLinecap="round" strokeWidth="2" opacity="0.55">
            <path d="M1 20h6M3 26h6" />
          </g>
          {/* roof light */}
          <rect x="44" y="0.5" width="12" height="5" rx="1.5" fill="#FF4B1F" />
          {/* cabin and black roof stripe */}
          <path d="M26 17 36 6.5h28L76 17Z" fill="#F4B400" />
          <rect x="36" y="5" width="28" height="3" rx="1" fill="#17191E" />
          {/* windows */}
          <path d="M31 17 38.5 9.5H49V17Z" fill="#2F3B48" />
          <path d="M52 17V9.5h10.5L70 17Z" fill="#2F3B48" />
          {/* body */}
          <rect x="10" y="16" width="84" height="15" rx="6" fill="#F4B400" />
          <rect x="10" y="22" width="84" height="2.5" fill="#C98A00" />
          {/* head and tail lights */}
          <rect x="89" y="18.5" width="5" height="3.5" rx="1.5" fill="#FFFDF7" />
          <rect x="10" y="18.5" width="3.5" height="3.5" rx="1.5" fill="#B3261E" />
        </svg>
      </div>
      <Wheel left="23.958%" />
      <Wheel left="71.875%" />
    </div>
  );
}

function Truck() {
  return (
    <div className={styles.truck}>
      <div className={styles.body}>
        <svg viewBox="0 0 84 40" focusable="false">
          {/* chassis */}
          <rect x="3" y="28" width="76" height="4" rx="1" fill="#0F1014" />
          {/* painted load body */}
          <rect x="2" y="6" width="52" height="23" rx="1.5" fill="#0B6B4B" />
          <path d="M2 11h52M2 24h52" stroke="#C98A00" strokeWidth="1.5" />
          <path d="m10 17.5 4-4 4 4-4 4Zm14 0 4-4 4 4-4 4Zm14 0 4-4 4 4-4 4Z" fill="#C98A00" />
          {/* cab */}
          <path d="M56 29V12q0-2 2-2h12q2 0 3 2l4 8q3 .5 3 3v6Z" fill="#C9C3B3" />
          <path d="M62 19v-6h7.5l3 6Z" fill="#2F3B48" />
          {/* head and tail lights */}
          <rect x="77.5" y="22.5" width="2.5" height="3" rx="1" fill="#FCEFC7" />
          <rect x="2" y="25.5" width="2" height="3" fill="#B3261E" />
        </svg>
      </div>
      <Wheel left="10.714%" />
      <Wheel left="28.571%" />
      <Wheel left="72.619%" />
    </div>
  );
}
