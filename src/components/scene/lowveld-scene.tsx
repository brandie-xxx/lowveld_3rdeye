"use client";

import { useId } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { palettes, type ScenePalette } from "./palettes";

export { palettes, type ScenePalette };

/**
 * An illustrated Lowveld landscape: layered hills, acacia and baobab silhouettes,
 * a lit stretch tent and festoon lights. Pure SVG, so it is crisp at any size and tiny over the wire.
 * Pass `progress` (0→1 scroll progress) to get parallax depth between layers.
 */

// Deterministic pseudo-random numbers so server and client render identically.
function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const W = 1600;
const H = 900;

function festoon(poles: number[], top: number, sag: number, bulbsPerSpan: number) {
  const wires: string[] = [];
  const bulbs: { x: number; y: number; i: number }[] = [];
  let i = 0;
  for (let p = 0; p < poles.length - 1; p++) {
    const x0 = poles[p];
    const x1 = poles[p + 1];
    const cx = (x0 + x1) / 2;
    const cy = top + sag * 2;
    wires.push(`M${x0} ${top} Q${cx} ${cy} ${x1} ${top}`);
    for (let b = 1; b < bulbsPerSpan; b++) {
      const t = b / bulbsPerSpan;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1;
      const y = (1 - t) ** 2 * top + 2 * (1 - t) * t * cy + t ** 2 * top;
      bulbs.push({ x, y, i: i++ });
    }
  }
  return { wires, bulbs };
}

/** A filled circle as path data, so many dots can share one element. */
const dot = (x: number, y: number, r: number) =>
  `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0`;

function Layer({
  progress,
  depth,
  children,
}: {
  progress?: MotionValue<number>;
  depth: number;
  children: React.ReactNode;
}) {
  const fallback = useTransform(() => 0);
  const y = useTransform(progress ?? fallback, [0, 1], [0, depth]);
  return <motion.g style={progress ? { y } : undefined}>{children}</motion.g>;
}

export function LowveldScene({
  palette = palettes.dusk,
  progress,
  lights = true,
  tent = true,
  fireflies = true,
  className,
  seed = 7,
}: {
  palette?: ScenePalette;
  progress?: MotionValue<number>;
  lights?: boolean;
  tent?: boolean;
  fireflies?: boolean;
  className?: string;
  seed?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${uid}`;
  const rand = rng(seed);
  const stars = Array.from({ length: palette.stars }, () => ({
    x: rand() * W,
    y: rand() * 380,
    r: 0.6 + rand() * 1.4,
    d: rand() * 6,
  }));
  const flies = Array.from({ length: fireflies ? 18 : 0 }, () => ({
    x: 80 + rand() * (W - 160),
    y: 640 + rand() * 200,
    d: rand() * 8,
    dur: 5 + rand() * 6,
  }));
  const poles = [-40, 260, 560, 860, 1160, 1460, 1720];
  const { wires, bulbs } = festoon(poles, 640, 34, 9);
  const sunX = 1120;
  const sunY = 612;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn("size-full", className)}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          {palette.sky.map((c, i) => (
            <stop key={i} offset={i / (palette.sky.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
        <radialGradient id={id("glow")}>
          <stop offset="0" stopColor={palette.sunGlow} stopOpacity="0.85" />
          <stop offset="0.35" stopColor={palette.sunGlow} stopOpacity="0.25" />
          <stop offset="1" stopColor={palette.sunGlow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("bulb")}>
          <stop offset="0.22" stopColor={palette.bulb} />
          <stop offset="0.23" stopColor={palette.bulb} stopOpacity="0.75" />
          <stop offset="1" stopColor={palette.bulb} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("haze")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.haze} stopOpacity="0" />
          <stop offset="0.6" stopColor={palette.haze} stopOpacity="0.22" />
          <stop offset="1" stopColor={palette.haze} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("tentGlow")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.bulb} stopOpacity="0.95" />
          <stop offset="1" stopColor="#f08a3c" stopOpacity="0.55" />
        </linearGradient>

        {/* Umbrella thorn acacia */}
        <symbol id={id("acacia")} viewBox="0 0 200 130" overflow="visible">
          <path
            d="M6 44c18-17 54-26 94-27s78 9 94 27c-16 7-44 5-64 8-18 3-40 0-58 2-24 2-48-2-66-10Z"
            fill="currentColor"
          />
          <path d="M44 28c18-15 92-17 112 0-24 5-86 6-112 0Z" fill="currentColor" />
          <g stroke="currentColor" strokeLinecap="round" fill="none">
            <path d="M99 130c-1-24 0-44 -2-62" strokeWidth="7" />
            <path d="M97 72c-8-10-18-16-32-22" strokeWidth="4" />
            <path d="M98 70c2-8 2-14 1-22" strokeWidth="4" />
            <path d="M98 74c12-10 24-16 36-24" strokeWidth="4" />
          </g>
        </symbol>

        {/* Baobab */}
        <symbol id={id("baobab")} viewBox="0 0 200 160" overflow="visible">
          <path d="M80 160c-6-34-8-70-2-104h44c6 34 4 70-2 104Z" fill="currentColor" />
          <g stroke="currentColor" strokeLinecap="round" fill="none" strokeWidth="8">
            <path d="M84 60c-10-14-22-22-40-28" />
            <path d="M100 56c0-16-2-28-4-40" />
            <path d="M116 60c10-16 24-24 42-30" />
            <path d="M92 58c-4-12-12-20-24-30" strokeWidth="5" />
            <path d="M110 58c6-10 12-18 22-26" strokeWidth="5" />
          </g>
          <g fill="currentColor">
            <circle cx="44" cy="30" r="12" />
            <circle cx="96" cy="14" r="11" />
            <circle cx="158" cy="28" r="13" />
            <circle cx="66" cy="26" r="8" />
            <circle cx="134" cy="30" r="8" />
          </g>
        </symbol>
      </defs>

      {/* Sky */}
      <rect width={W} height={H} fill={`url(#${id("sky")})`} />
      {[0, 1, 2].map((g) => (
        <path
          key={g}
          fill="#fff"
          className="animate-twinkle"
          style={{ animationDelay: `${g * 1.3}s` }}
          d={stars
            .filter((_, i) => i % 3 === g)
            .map((s) => dot(s.x, s.y, s.r))
            .join("")}
        />
      ))}

      {/* Sun / moon */}
      <Layer progress={progress} depth={140}>
        <circle cx={sunX} cy={sunY} r={palette.sunSize * 5} fill={`url(#${id("glow")})`} />
        <circle cx={sunX} cy={sunY} r={palette.sunSize} fill={palette.sun} />
      </Layer>

      {/* Far hills */}
      <Layer progress={progress} depth={100}>
        <path
          d="M0 642c200-40 380-25 560-40s340 35 540 20 350-15 500-25V900H0Z"
          fill={palette.far}
        />
        <rect y="560" width={W} height="140" fill={`url(#${id("haze")})`} />
      </Layer>

      {/* Mid hills + distant trees */}
      <Layer progress={progress} depth={70}>
        <path d="M0 690c180-30 360-10 520-22s360 22 560 8 340-12 520-6V900H0Z" fill={palette.mid} />
        {[
          [190, 664, 0.42],
          [420, 662, 0.32],
          [690, 668, 0.5],
          [1310, 664, 0.36],
          [1500, 668, 0.44],
        ].map(([x, y, s], i) => (
          <use
            key={i}
            href={`#${id("acacia")}`}
            x={x - 100 * s}
            y={y - 130 * s}
            width={200 * s}
            height={130 * s}
            color={palette.mid}
          />
        ))}
      </Layer>

      {/* Near ground: hero trees and the lit tent */}
      <Layer progress={progress} depth={40}>
        <path d="M0 760c240-20 520-8 800-15s560 18 800 3V900H0Z" fill={palette.near} />
        {tent ? (
          <g transform="translate(840 612)">
            <rect x="40" y="70" width="400" height="66" rx="4" fill={`url(#${id("tentGlow")})`} />
            <path
              d={[77, 127, 177, 237, 297, 357, 407].map((x) => `M${x} 103v26`).join("")}
              stroke={palette.near}
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.9"
            />
            <path
              d="M0 76c40-2 70-8 96-30 26-22 34-40 44-46 10 6 18 24 44 46 26 22 58 26 96 26 38 0 70-4 96-26 26-22 34-40 44-46 10 6 18 24 44 46 26 22 50 28 76 30-20 6-60 4-100 6H120C80 82 30 82 0 76Z"
              fill={palette.near}
            />
            <path d="M140 0v136M380 0v136" stroke={palette.near} strokeWidth="5" />
          </g>
        ) : null}
        <use href={`#${id("acacia")}`} x={-40} y={540} width={420} height={273} color={palette.near} />
        <use href={`#${id("baobab")}`} x={1400} y={580} width={230} height={184} color={palette.near} />
      </Layer>

      {/* Foreground with festoon lights */}
      <Layer progress={progress} depth={10}>
        <path d="M0 832c300-16 700-6 1000-14s450 10 600 0V900H0Z" fill={palette.fg} />
        {lights ? (
          <>
            <path d={poles.map((x) => `M${x} 640V840`).join("")} stroke={palette.fg} strokeWidth="6" strokeLinecap="round" />
            <path d={wires.join("")} fill="none" stroke={palette.fg} strokeWidth="2" opacity="0.9" />
            {[0, 1, 2, 3, 4, 5, 6].map((g) => (
              <g key={g} fill={`url(#${id("bulb")})`} className="animate-twinkle-soft" style={{ animationDelay: `${g * 0.45}s` }}>
                {bulbs
                  .filter((b) => b.i % 7 === g)
                  .map((b) => (
                    <circle key={b.i} cx={b.x} cy={b.y + 7} r="16" />
                  ))}
              </g>
            ))}
          </>
        ) : null}
      </Layer>

      {/* Fireflies */}
      <g fill={palette.bulb}>
        {flies.map((f, i) => (
          <circle
            key={i}
            cx={f.x}
            cy={f.y}
            r="2.2"
            className="animate-firefly"
            style={{ animationDelay: `${f.d}s`, animationDuration: `${f.dur}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
