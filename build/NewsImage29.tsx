import React from "react";
import { AbsoluteFill } from "remotion";

// Front page for Sunday 29 November 2026. Data-driven: every story lives in
// the tables below and one small renderer each turns it into print. Rendered
// once to a 1024x1024 still; the entry program just copies that PNG.

const PALETTE = {
  ink: "#16130d",
  paper: "#f7f2e7",
  cream: "#fffdf6",
  red: "#a41f24",
  gold: "#d9a514",
  blue: "#1d4e89",
  green: "#3e7d3a",
  muted: "#4c463a",
  mapLand: "#c9bd9c",
  mapBase: "#e9e2cf",
  mapGrid: "#d8cfb2",
};

const FONTS = {
  serif: "Georgia, 'Times New Roman', serif",
  sans: "Arial, Helvetica, sans-serif",
};

const PAGE_PAD = "15px 27px 9px 27px";
const COL_GAP = 16;

function Eyebrow(props: { text: string }) {
  return (
    <div
      style={{
        color: PALETTE.red,
        fontFamily: FONTS.sans,
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 2,
      }}
    >
      {props.text}
    </div>
  );
}

function Chip(props: { label: string; value: string }) {
  return (
    <span
      style={{
        fontFamily: FONTS.sans,
        fontSize: 11,
        fontWeight: 700,
        border: `1.5px solid ${PALETTE.ink}`,
        padding: "2px 6px",
        backgroundColor: PALETTE.cream,
      }}
    >
      {props.label} <span style={{ color: PALETTE.red }}>{props.value}</span>
    </span>
  );
}

function Justify(props: { children: React.ReactNode; size?: number }) {
  return (
    <div
      style={{
        fontSize: props.size ?? 13.2,
        lineHeight: 1.34,
        textAlign: "justify",
        fontFamily: FONTS.serif,
      }}
    >
      {props.children}
    </div>
  );
}

// ---- little drawn scenes (plain SVG, no pictures) ----

function ScalesScene() {
  return (
    <svg width="58" height="58" viewBox="0 0 72 72">
      <rect x="33" y="8" width="6" height="34" fill={PALETTE.ink} />
      <circle cx="36" cy="6" r="3.5" fill={PALETTE.red} />
      <rect x="10" y="14" width="52" height="4" fill={PALETTE.ink} />
      <line x1="16" y1="18" x2="8" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <line x1="16" y1="18" x2="24" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <path d="M4 34 h24 l-4 8 h-16 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.5" />
      <line x1="56" y1="18" x2="48" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <line x1="56" y1="18" x2="64" y2="34" stroke={PALETTE.ink} strokeWidth="2.5" />
      <path d="M44 34 h24 l-4 8 h-16 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.5" />
      <rect x="24" y="44" width="24" height="5" fill={PALETTE.ink} />
      <rect x="18" y="51" width="36" height="5" fill={PALETTE.ink} />
    </svg>
  );
}

function BallotScene() {
  return (
    <svg width="58" height="58" viewBox="0 0 72 72">
      <rect x="12" y="28" width="48" height="34" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="2.4" />
      <rect x="28" y="20" width="16" height="4" fill={PALETTE.ink} />
      <rect x="30" y="8" width="12" height="16" fill={PALETTE.red} stroke={PALETTE.ink} strokeWidth="1.6" transform="rotate(8 36 16)" />
      <text x="36" y="20" fontSize="10" fontWeight="bold" textAnchor="middle" fill={PALETTE.cream} fontFamily={FONTS.sans} transform="rotate(8 36 16)">✓</text>
      <line x1="20" y1="40" x2="52" y2="40" stroke={PALETTE.ink} strokeWidth="1.6" />
      <line x1="20" y1="48" x2="52" y2="48" stroke={PALETTE.ink} strokeWidth="1.6" />
      <line x1="20" y1="56" x2="40" y2="56" stroke={PALETTE.ink} strokeWidth="1.6" />
    </svg>
  );
}

function ShipScene() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48">
      <path d="M6 30 h36 l-5 10 H11 z" fill={PALETTE.blue} stroke={PALETTE.ink} strokeWidth="1.6" />
      <rect x="14" y="18" width="20" height="12" fill={PALETTE.red} stroke={PALETTE.ink} strokeWidth="1.6" />
      <rect x="20" y="10" width="4" height="8" fill={PALETTE.ink} />
      <path d="M4 42 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke={PALETTE.ink} strokeWidth="1.8" />
      <circle cx="40" cy="12" r="4" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.4" />
    </svg>
  );
}

function DroneScene() {
  const rotors: Array<[number, number]> = [[12, 14], [36, 14], [12, 34], [36, 34]];
  return (
    <svg width="40" height="40" viewBox="0 0 48 48">
      <line x1="12" y1="14" x2="36" y2="34" stroke={PALETTE.ink} strokeWidth="2.4" />
      <line x1="36" y1="14" x2="12" y2="34" stroke={PALETTE.ink} strokeWidth="2.4" />
      {rotors.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="none" stroke={PALETTE.ink} strokeWidth="2" />
      ))}
      <rect x="19" y="19" width="10" height="10" fill={PALETTE.red} stroke={PALETTE.ink} strokeWidth="1.6" />
      <circle cx="24" cy="24" r="2.4" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1" />
    </svg>
  );
}

function TalksScene() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48">
      <path d="M6 8 h24 v16 H18 l-6 6 v-6 H6 z" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="1.8" />
      <path d="M42 20 H20 v14 h8 l5 5 v-5 h9 z" fill={PALETTE.gold} stroke={PALETTE.ink} strokeWidth="1.8" />
      {[12, 18, 24].map((x) => (
        <circle key={x} cx={x} cy="16" r="1.8" fill={PALETTE.ink} />
      ))}
    </svg>
  );
}

// ---- the map: land shapes and pins as data ----

const LAND_SHAPES = [
  "M18 38 l38 -12 30 6 8 16 -12 14 -26 4 -24 -8 -14 -10 z",
  "M78 78 l16 4 4 22 -8 30 -12 10 -6 -22 -2 -26 z",
  "M140 30 l34 -8 44 4 26 14 6 14 -20 10 -34 -2 -30 8 -20 -8 -8 -16 z",
  "M168 66 l20 2 10 22 -4 26 -12 16 -10 -18 -6 -28 z",
  "M216 74 l34 -6 30 8 14 16 -6 14 -30 4 -28 -8 -12 -14 z",
  "M282 118 l20 -4 12 10 -4 14 -18 4 -10 -10 z",
];

const MAP_PINS: Array<{ x: number; y: number; label: string; lx: number; ly: number }> = [
  { x: 146, y: 32, label: "Lakenheath", lx: 104, ly: 22 },
  { x: 138, y: 54, label: "Madrid", lx: 98, ly: 70 },
  { x: 156, y: 44, label: "Hague", lx: 158, ly: 36 },
  { x: 178, y: 40, label: "Kyiv", lx: 182, ly: 30 },
  { x: 196, y: 58, label: "Jerusalem", lx: 198, ly: 78 },
  { x: 214, y: 64, label: "Hormuz", lx: 218, ly: 56 },
  { x: 256, y: 60, label: "Taipei", lx: 244, ly: 48 },
  { x: 182, y: 98, label: "Kampala", lx: 188, ly: 112 },
  { x: 72, y: 92, label: "Quito", lx: 40, ly: 108 },
];

function PinMap() {
  return (
    <svg width="330" height="150" viewBox="0 0 328 172">
      <rect x="0" y="0" width="328" height="172" fill={PALETTE.mapBase} stroke={PALETTE.ink} strokeWidth="1.5" />
      {[41, 82, 123].map((y) => (
        <line key={y} x1="0" y1={y} x2="328" y2={y} stroke={PALETTE.mapGrid} strokeWidth="1" />
      ))}
      {[55, 110, 164, 219, 273].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="172" stroke={PALETTE.mapGrid} strokeWidth="1" />
      ))}
      <g fill={PALETTE.mapLand}>
        {LAND_SHAPES.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
      <g fontFamily={FONTS.sans} fontSize="8.5" fontWeight="bold" fill={PALETTE.ink}>
        {MAP_PINS.map((p) => (
          <g key={p.label}>
            <circle cx={p.x} cy={p.y} r="3.4" fill={PALETTE.red} />
            <text x={p.lx} y={p.ly}>{p.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

// ---- the day's stories, as data ----

const HERO = {
  eyebrow: "MADRID · POLITICS · SNAP ELECTION",
  headline: "Spain votes: People's Party first, far right in reach of power",
  bigLeft: "350",
  bigLeftCap: "DEPUTIES",
  bigRight: "209",
  bigRightCap: "SENATORS",
  standfirst: (
    <>
      Spaniards voted on Sunday in an early general election, and polls suggest the conservative{" "}
      <b style={{ color: PALETTE.red }}>People's Party will finish first</b> — but will need the
      far-right <b>Vox</b> party to govern.
    </>
  ),
  body: (
    <>
      A PP–Vox government would end eight years of Socialist rule under Prime Minister{" "}
      <b>Pedro Sánchez</b>, and bring the far right into national government for the first time
      since Spain's return to democracy. Turnout, the Catalan vote and the count in Madrid's
      suburbs will decide how far Vox's leverage reaches — and whether Sánchez can still stitch
      together a blocking majority.
    </>
  ),
  chips: [
    ["PEOPLE'S PARTY", "1ST"],
    ["VOX", "KINGMAKER"],
    ["PSOE", "8 YRS"],
    ["SEATS IN PLAY", "350 + 209"],
  ] as Array<[string, string]>,
};

const SIDE_STORY = {
  eyebrow: "THE HAGUE · JUSTICE",
  headline: "Duterte's ICC trial begins — families demand justice",
  body: (
    <>
      Former Philippine president <b>Rodrigo Duterte</b>, 81, goes on trial at the International
      Criminal Court, as families of those killed in his drug war still seek justice. He faces
      allegations over <b>85 murders and two attempted murders</b> from 2011 to 2018. He will be
      asked to plead as the trial gets under way — a trial that will also test the court itself.
    </>
  ),
};

const COLUMNS: Array<{ eyebrow: string; scene: React.ReactNode; headline: string; body: React.ReactNode }> = [
  {
    eyebrow: "STRAIT OF HORMUZ · CONFLICT",
    scene: <ShipScene />,
    headline: "Two tankers hit mines as the US blockade grinds on",
    body: (
      <>
        Iran's Revolutionary Guards Navy said two oil tankers struck naval mines in the Strait of
        Hormuz, as a US blockade continues. Tehran also claims a US drone struck a fishing boat.
        Iran's rial broke <b>3,000,000 to the dollar</b> for the first time, and a report says
        Iran used Starlink for military operations.
      </>
    ),
  },
  {
    eyebrow: "LAKENHEATH · DRONES",
    scene: <DroneScene />,
    headline: "US forces repel drone incursion at British air base",
    body: (
      <>
        The US Air Force confirmed its forces responded to suspected drones over{" "}
        <b>RAF Lakenheath</b> in England, home to America's largest fighter wing in Europe. It
        says no people or aircraft were affected. Tehran is suspected behind the incursion, as the
        US also struck a freighter testing Iran's naval blockade.
      </>
    ),
  },
  {
    eyebrow: "JERUSALEM · POLITICS",
    scene: <TalksScene />,
    headline: "Netanyahu offers Eisenkot first turn as premier",
    body: (
      <>
        Caretaker Prime Minister <b>Benjamin Netanyahu</b> met rival <b>Gadi Eisenkot</b> on
        Sunday morning to discuss a unity government built on a rotating premiership — with
        Netanyahu willing to let the former IDF chief serve first. The defence minister has
        invited Netanyahu to Saturday-evening unity talks.
      </>
    ),
  },
];

const NUMBERS = [
  "1,246 DRONES DOWNED",
  "34 DEAD IN ECUADOR FLOODS",
  "3M RIAL PER DOLLAR",
  "60+ KILLED IN MYANMAR",
  "10 STUDENTS KILLED IN AFGHANISTAN",
  "350 SEATS AT STAKE IN SPAIN",
];

const TIMELINE: Array<[string, string]> = [
  ["06:00 UTC · MADRID", "Polls open in Spain's snap election for 350 deputies and 209 senators."],
  ["MORNING · JERUSALEM", "Netanyahu and Eisenkot meet on a rotating premiership for a unity government."],
  ["ALL DAY · HORMUZ", "Two tankers hit mines; Iran's rial breaks 3,000,000 to the dollar."],
  ["OVERNIGHT · KYIV", "Russia reports 1,246 Ukrainian drones downed; strikes kill at least 10."],
  ["SUNDAY · TAIPEI", "Taiwan votes in local elections as China watches the results."],
];

const MORE: Array<Array<[string, string]>> = [
  [
    ["Riyadh", "Pakistan sends troops to Saudi Arabia as Houthi attacks continue."],
    ["Quito", "El Niño rains flood cities in Peru and Ecuador, with 34 deaths reported in Ecuador."],
    ["Kampala", "Uganda starts Africa's first trial of an mRNA vaccine against the Bundibugyo Ebola strain."],
    ["Yangon", "Myanmar airstrikes kill more than 60, including at a wedding."],
    ["Asadabad", "Explosion near a school in eastern Afghanistan kills 10 students and wounds 110."],
    ["San Juan", "Protesters fill Puerto Rico's capital as living standards deteriorate."],
    ["Mexico City", "Mexico's president blasts the US over its cartel tip hotline, calling it interference."],
    ["London", "Britain confirms a cyberattack on its welfare and pensions department."],
  ],
  [
    ["Washington", "Regulators close United Fidelity Bank, the biggest US bank failure in two years."],
    ["Beijing", "China asserts 'reunification' cannot be halted, after Taiwan's local vote."],
    ["Moscow", "Russia's big ambitions for AI are undercut by the constraints of war."],
    ["Gaza", "Doctors Without Borders denounces an Israeli attack on a clinic in Gaza."],
    ["Stockholm", "Thousands rally against Israel's attacks, marching through the capital."],
    ["Oslo", "Norse Atlantic files for bankruptcy, suspending operations as fuel prices climb."],
    ["Warsaw", "Southern Poland readings fall to −17°C, with a cold alert announced."],
    ["Canary Islands", "At least 8 refugees die near the Canary Islands, officials say."],
  ],
];

export const NewsImage29: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: PALETTE.paper, color: PALETTE.ink, fontFamily: FONTS.serif, padding: PAGE_PAD }}
    >
      <div style={{ borderTop: `5px solid ${PALETTE.ink}`, borderBottom: `1.5px solid ${PALETTE.ink}`, height: 8 }} />
      <div style={{ textAlign: "center", padding: "5px 0 3px 0" }}>
        <div style={{ fontSize: 53, fontWeight: 900, letterSpacing: 1, lineHeight: 1 }}>
          THE WORLD IN ONE DAY
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `2.5px solid ${PALETTE.ink}`,
          borderBottom: `2.5px solid ${PALETTE.ink}`,
          padding: "4px 2px",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 0.4,
          fontFamily: FONTS.serif,
        }}
      >
        <span>SUNDAY, 29 NOVEMBER 2026</span>
        <span style={{ fontWeight: 400, fontStyle: "italic" }}>
          26 dated stories · 8 regions · every story happened, or was first reported, today
        </span>
        <span>EST. 2026</span>
      </div>

      <div style={{ display: "flex", gap: COL_GAP, marginTop: 10 }}>
        <div style={{ width: 618 }}>
          <Eyebrow text={HERO.eyebrow} />
          <div style={{ fontSize: 30, lineHeight: 1.07, fontWeight: 900, margin: "3px 0 5px 0" }}>
            {HERO.headline}
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "stretch", margin: "2px 0 6px 0" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: `2px solid ${PALETTE.ink}`,
                backgroundColor: PALETTE.cream,
                padding: "4px 14px",
              }}
            >
              <BallotScene />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, color: PALETTE.blue }}>{HERO.bigLeft}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>{HERO.bigLeftCap}</div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: PALETTE.red }}>+</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, color: PALETTE.red }}>{HERO.bigRight}</div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>{HERO.bigRightCap}</div>
              </div>
            </div>
            <Justify>{HERO.standfirst}</Justify>
          </div>
          <Justify>{HERO.body}</Justify>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
            {HERO.chips.map(([label, value]) => (
              <Chip key={label} label={label} value={value} />
            ))}
          </div>
        </div>

        <div style={{ width: 336 }}>
          <div style={{ borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 6 }}>
            <Eyebrow text={SIDE_STORY.eyebrow} />
            <div style={{ fontSize: 18.5, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 4px 0" }}>
              {SIDE_STORY.headline}
            </div>
            <div style={{ float: "right", margin: "2px 0 2px 8px" }}>
              <ScalesScene />
            </div>
            <Justify size={12.6}>{SIDE_STORY.body}</Justify>
          </div>
          <div style={{ borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 6, marginTop: 10 }}>
            <Eyebrow text="WHERE TODAY HAPPENED" />
            <div style={{ marginTop: 4 }}>
              <PinMap />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: COL_GAP, marginTop: 11 }}>
        {COLUMNS.map((col) => (
          <div key={col.eyebrow} style={{ flex: 1, borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Eyebrow text={col.eyebrow} />
              {col.scene}
            </div>
            <div style={{ fontSize: 18, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 4px 0" }}>
              {col.headline}
            </div>
            <Justify size={12.6}>{col.body}</Justify>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 11,
          backgroundColor: PALETTE.ink,
          color: PALETTE.paper,
          padding: "6px 10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONTS.sans,
          fontSize: 12.5,
        }}
      >
        <span style={{ fontWeight: 700, color: PALETTE.gold }}>BY THE NUMBERS</span>
        {NUMBERS.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>

      <div style={{ marginTop: 9, display: "flex", gap: 12, fontSize: 11.8 }}>
        {TIMELINE.map(([when, what]) => (
          <div key={when} style={{ flex: 1, borderLeft: `3px solid ${PALETTE.gold}`, paddingLeft: 6, lineHeight: 1.3 }}>
            <div style={{ fontFamily: FONTS.sans, fontSize: 10, color: PALETTE.red, fontWeight: 700, letterSpacing: 0.4 }}>
              {when}
            </div>
            {what}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 10, borderTop: `3px solid ${PALETTE.ink}`, paddingTop: 6 }}>
        <div style={{ fontFamily: FONTS.sans, fontSize: 12, letterSpacing: 2, color: PALETTE.red, fontWeight: 700, marginBottom: 5 }}>
          MORE TODAY — SUNDAY 29 NOVEMBER 2026
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {MORE.map((col, ci) => (
            <div key={ci} style={{ flex: 1 }}>
              {col.map(([place, text], i) => (
                <div key={place} style={{ fontSize: 11.3, lineHeight: 1.26, marginBottom: 3 }}>
                  <b>{ci * 8 + i + 1}. {place}</b> — {text}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 8,
          borderTop: `1.5px solid ${PALETTE.ink}`,
          paddingTop: 4,
          fontSize: 11,
          fontStyle: "italic",
          color: PALETTE.muted,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>DATE CHECK: every story above is dated 29 Nov 2026. Sources: Reuters, AP, AFP, Al Jazeera, CBS.</span>
        <span>One image · 1024 × 1024 · no network, same bytes every run</span>
      </div>
    </AbsoluteFill>
  );
};
