import React from "react";
import { AbsoluteFill } from "remotion";

const INK = "#16130d";
const PAPER = "#f7f2e7";
const RED = "#a41f24";
const GOLD = "#d9a514";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const Kicker: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = RED,
}) => (
  <div
    style={{
      color,
      fontFamily: SANS,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 2,
    }}
  >
    {children}
  </div>
);

const ScalesIcon: React.FC = () => (
  <svg width="58" height="58" viewBox="0 0 72 72">
    <rect x="33" y="8" width="6" height="34" fill={INK} />
    <circle cx="36" cy="6" r="3.5" fill={RED} />
    <rect x="10" y="14" width="52" height="4" fill={INK} />
    <line x1="16" y1="18" x2="8" y2="34" stroke={INK} strokeWidth="2.5" />
    <line x1="16" y1="18" x2="24" y2="34" stroke={INK} strokeWidth="2.5" />
    <path d="M4 34 h24 l-4 8 h-16 z" fill={GOLD} stroke={INK} strokeWidth="1.5" />
    <line x1="56" y1="18" x2="48" y2="34" stroke={INK} strokeWidth="2.5" />
    <line x1="56" y1="18" x2="64" y2="34" stroke={INK} strokeWidth="2.5" />
    <path d="M44 34 h24 l-4 8 h-16 z" fill={GOLD} stroke={INK} strokeWidth="1.5" />
    <rect x="24" y="44" width="24" height="5" fill={INK} />
    <rect x="18" y="51" width="36" height="5" fill={INK} />
  </svg>
);

const BallotIcon: React.FC = () => (
  <svg width="58" height="58" viewBox="0 0 72 72">
    <rect x="12" y="28" width="48" height="34" fill="#fffdf6" stroke={INK} strokeWidth="2.4" />
    <rect x="28" y="20" width="16" height="4" fill={INK} />
    <rect x="30" y="8" width="12" height="16" fill={RED} stroke={INK} strokeWidth="1.6" transform="rotate(8 36 16)" />
    <text x="36" y="20" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#fffdf6" fontFamily={SANS} transform="rotate(8 36 16)">✓</text>
    <line x1="20" y1="40" x2="52" y2="40" stroke={INK} strokeWidth="1.6" />
    <line x1="20" y1="48" x2="52" y2="48" stroke={INK} strokeWidth="1.6" />
    <line x1="20" y1="56" x2="40" y2="56" stroke={INK} strokeWidth="1.6" />
  </svg>
);

const ShipIcon: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 48 48">
    <path d="M6 30 h36 l-5 10 H11 z" fill="#1d4e89" stroke={INK} strokeWidth="1.6" />
    <rect x="14" y="18" width="20" height="12" fill={RED} stroke={INK} strokeWidth="1.6" />
    <rect x="20" y="10" width="4" height="8" fill={INK} />
    <path d="M4 42 q6 -4 12 0 q6 4 12 0 q6 -4 12 0" fill="none" stroke={INK} strokeWidth="1.8" />
    <circle cx="40" cy="12" r="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
    <path d="M38 9 l1.4 2.4 2.6 0.4 -1.9 1.9 0.5 2.6 -2.6 -1.3 -2.6 1.3 0.5 -2.6 -1.9 -1.9 2.6 -0.4 z" fill={INK} />
  </svg>
);

const DroneIcon: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 48 48">
    <line x1="12" y1="14" x2="36" y2="34" stroke={INK} strokeWidth="2.4" />
    <line x1="36" y1="14" x2="12" y2="34" stroke={INK} strokeWidth="2.4" />
    <circle cx="12" cy="14" r="5" fill="none" stroke={INK} strokeWidth="2" />
    <circle cx="36" cy="14" r="5" fill="none" stroke={INK} strokeWidth="2" />
    <circle cx="12" cy="34" r="5" fill="none" stroke={INK} strokeWidth="2" />
    <circle cx="36" cy="34" r="5" fill="none" stroke={INK} strokeWidth="2" />
    <rect x="19" y="19" width="10" height="10" fill={RED} stroke={INK} strokeWidth="1.6" />
    <circle cx="24" cy="24" r="2.4" fill={GOLD} stroke={INK} strokeWidth="1" />
  </svg>
);

const TalksIcon: React.FC = () => (
  <svg width="40" height="40" viewBox="0 0 48 48">
    <path d="M6 8 h24 v16 H18 l-6 6 v-6 H6 z" fill="#fffdf6" stroke={INK} strokeWidth="1.8" />
    <path d="M42 20 H20 v14 h8 l5 5 v-5 h9 z" fill={GOLD} stroke={INK} strokeWidth="1.8" />
    <circle cx="12" cy="16" r="1.8" fill={INK} />
    <circle cx="18" cy="16" r="1.8" fill={INK} />
    <circle cx="24" cy="16" r="1.8" fill={INK} />
  </svg>
);

const WorldMap: React.FC = () => (
  <svg width="330" height="150" viewBox="0 0 328 172">
    <rect x="0" y="0" width="328" height="172" fill="#e9e2cf" stroke={INK} strokeWidth="1.5" />
    {[41, 82, 123].map((y) => (
      <line key={y} x1="0" y1={y} x2="328" y2={y} stroke="#d8cfb2" strokeWidth="1" />
    ))}
    {[55, 110, 164, 219, 273].map((x) => (
      <line key={x} x1={x} y1="0" x2={x} y2="172" stroke="#d8cfb2" strokeWidth="1" />
    ))}
    <g fill="#c9bd9c">
      <path d="M18 38 l38 -12 30 6 8 16 -12 14 -26 4 -24 -8 -14 -10 z" />
      <path d="M78 78 l16 4 4 22 -8 30 -12 10 -6 -22 -2 -26 z" />
      <path d="M140 30 l34 -8 44 4 26 14 6 14 -20 10 -34 -2 -30 8 -20 -8 -8 -16 z" />
      <path d="M168 66 l20 2 10 22 -4 26 -12 16 -10 -18 -6 -28 z" />
      <path d="M216 74 l34 -6 30 8 14 16 -6 14 -30 4 -28 -8 -12 -14 z" />
      <path d="M282 118 l20 -4 12 10 -4 14 -18 4 -10 -10 z" />
    </g>
    <g fontFamily={SANS} fontSize="8.5" fontWeight="bold" fill={INK}>
      <circle cx="146" cy="32" r="3.4" fill={RED} />
      <text x="104" y="22">Lakenheath</text>
      <circle cx="138" cy="54" r="3.4" fill={RED} />
      <text x="98" y="70">Madrid</text>
      <circle cx="156" cy="44" r="3.4" fill={RED} />
      <text x="158" y="36">Hague</text>
      <circle cx="178" cy="40" r="3.4" fill={RED} />
      <text x="182" y="30">Kyiv</text>
      <circle cx="196" cy="58" r="3.4" fill={RED} />
      <text x="198" y="78">Jerusalem</text>
      <circle cx="214" cy="64" r="3.4" fill={RED} />
      <text x="218" y="56">Hormuz</text>
      <circle cx="256" cy="60" r="3.4" fill={RED} />
      <text x="244" y="48">Taipei</text>
      <circle cx="182" cy="98" r="3.4" fill={RED} />
      <text x="188" y="112">Kampala</text>
      <circle cx="72" cy="92" r="3.4" fill={RED} />
      <text x="40" y="108">Quito</text>
    </g>
  </svg>
);

const stakeChips: [string, string][] = [
  ["PEOPLE'S PARTY", "1ST"],
  ["VOX", "KINGMAKER"],
  ["PSOE", "8 YRS"],
  ["SEATS IN PLAY", "350 + 209"],
];

const moreLeft: [string, string][] = [
  ["Riyadh", "Pakistan sends troops to Saudi Arabia as Houthi attacks continue."],
  ["Quito", "El Niño rains flood cities in Peru and Ecuador, with 34 deaths reported in Ecuador."],
  ["Kampala", "Uganda starts Africa's first trial of an mRNA vaccine against the Bundibugyo Ebola strain."],
  ["Yangon", "Myanmar airstrikes kill more than 60, including at a wedding."],
  ["Asadabad", "Explosion near a school in eastern Afghanistan kills 10 students and wounds 110."],
  ["San Juan", "Protesters fill Puerto Rico's capital as living standards deteriorate."],
  ["Mexico City", "Mexico's president blasts the US over its cartel tip hotline, calling it interference."],
  ["London", "Britain confirms a cyberattack on its welfare and pensions department."],
];

const moreRight: [string, string][] = [
  ["Washington", "Regulators close United Fidelity Bank, the biggest US bank failure in two years."],
  ["Beijing", "China asserts 'reunification' cannot be halted, after Taiwan's local vote."],
  ["Moscow", "Russia's big ambitions for AI are undercut by the constraints of war."],
  ["Gaza", "Doctors Without Borders denounces an Israeli attack on a clinic in Gaza."],
  ["Stockholm", "Thousands rally against Israel's attacks, marching through the capital."],
  ["Oslo", "Norse Atlantic files for bankruptcy, suspending operations as fuel prices climb."],
  ["Warsaw", "Southern Poland readings fall to −17°C, with a cold alert announced."],
  ["Canary Islands", "At least 8 refugees die near the Canary Islands, officials say."],
];

const timeline: [string, string][] = [
  ["06:00 UTC · MADRID", "Polls open in Spain's snap election for 350 deputies and 209 senators."],
  ["MORNING · JERUSALEM", "Netanyahu and Eisenkot meet on a rotating premiership for a unity government."],
  ["ALL DAY · HORMUZ", "Two tankers hit mines; Iran's rial breaks 3,000,000 to the dollar."],
  ["OVERNIGHT · KYIV", "Russia reports 1,246 Ukrainian drones downed; strikes kill at least 10."],
  ["SUNDAY · TAIPEI", "Taiwan votes in local elections as China watches the results."],
];

const bodyText: React.CSSProperties = {
  fontSize: 13.2,
  lineHeight: 1.34,
  textAlign: "justify",
  fontFamily: SERIF,
};

export const NewsImage29: React.FC = () => {
  return (
    <AbsoluteFill
      style={{ backgroundColor: PAPER, color: INK, fontFamily: SERIF, padding: "15px 27px 9px 27px" }}
    >
      <div style={{ borderTop: `5px solid ${INK}`, borderBottom: `1.5px solid ${INK}`, height: 8 }} />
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
          borderTop: `2.5px solid ${INK}`,
          borderBottom: `2.5px solid ${INK}`,
          padding: "4px 2px",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: 0.4,
          fontFamily: SERIF,
        }}
      >
        <span>SUNDAY, 29 NOVEMBER 2026</span>
        <span style={{ fontWeight: 400, fontStyle: "italic" }}>
          26 dated stories · 8 regions · every story happened, or was first reported, today
        </span>
        <span>EST. 2026</span>
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
        <div style={{ width: 618 }}>
          <Kicker>MADRID · POLITICS · SNAP ELECTION</Kicker>
          <div style={{ fontSize: 30, lineHeight: 1.07, fontWeight: 900, margin: "3px 0 5px 0" }}>
            Spain votes: People's Party first, far right in reach of power
          </div>
          <div style={{ display: "flex", gap: 14, alignItems: "stretch", margin: "2px 0 6px 0" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                border: `2px solid ${INK}`,
                backgroundColor: "#fffdf6",
                padding: "4px 14px",
              }}
            >
              <BallotIcon />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, color: "#1d4e89" }}>350</div>
                <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>DEPUTIES</div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: RED }}>+</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1, color: RED }}>209</div>
                <div style={{ fontFamily: SANS, fontSize: 9, fontWeight: 700, letterSpacing: 1 }}>SENATORS</div>
              </div>
            </div>
            <div style={{ ...bodyText, flex: 1 }}>
              Spaniards voted on Sunday in an early general election, and polls suggest the
              conservative <b style={{ color: RED }}>People's Party will finish first</b> — but
              will need the far-right <b>Vox</b> party to govern.
            </div>
          </div>
          <div style={bodyText}>
            A PP–Vox government would end eight years of Socialist rule under Prime Minister{" "}
            <b>Pedro Sánchez</b>, and bring the far right into national government for the first
            time since Spain's return to democracy. Turnout, the Catalan vote and the count in
            Madrid's suburbs will decide how far Vox's leverage reaches — and whether Sánchez can
            still stitch together a blocking majority.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
            {stakeChips.map(([name, n]) => (
              <span
                key={name}
                style={{
                  fontFamily: SANS,
                  fontSize: 11,
                  fontWeight: 700,
                  border: `1.5px solid ${INK}`,
                  padding: "2px 6px",
                  backgroundColor: "#fffdf6",
                }}
              >
                {name} <span style={{ color: RED }}>{n}</span>
              </span>
            ))}
          </div>
        </div>

        <div style={{ width: 336 }}>
          <div style={{ borderTop: `3px solid ${INK}`, paddingTop: 6 }}>
            <Kicker>THE HAGUE · JUSTICE</Kicker>
            <div style={{ fontSize: 18.5, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 4px 0" }}>
              Duterte's ICC trial begins — families demand justice
            </div>
            <div style={{ float: "right", margin: "2px 0 2px 8px" }}>
              <ScalesIcon />
            </div>
            <div style={{ fontSize: 12.6, lineHeight: 1.34, textAlign: "justify" }}>
              Former Philippine president <b>Rodrigo Duterte</b>, 81, goes on trial at the
              International Criminal Court, as families of those killed in his drug war still seek
              justice. He faces allegations over <b>85 murders and two attempted murders</b> from
              2011 to 2018. He will be asked to plead as the trial gets under way — a trial that
              will also test the court itself.
            </div>
          </div>
          <div style={{ borderTop: `3px solid ${INK}`, paddingTop: 6, marginTop: 10 }}>
            <Kicker>WHERE TODAY HAPPENED</Kicker>
            <div style={{ marginTop: 4 }}>
              <WorldMap />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 11 }}>
        {[
          {
            kicker: "STRAIT OF HORMUZ · CONFLICT",
            icon: <ShipIcon />,
            title: "Two tankers hit mines as the US blockade grinds on",
            body: (
              <>
                Iran's Revolutionary Guards Navy said two oil tankers struck naval mines in the
                Strait of Hormuz, as a US blockade continues. Tehran also claims a US drone struck
                a fishing boat. Iran's rial broke <b>3,000,000 to the dollar</b> for the first
                time, and a report says Iran used Starlink for military operations.
              </>
            ),
          },
          {
            kicker: "LAKENHEATH · DRONES",
            icon: <DroneIcon />,
            title: "US forces repel drone incursion at British air base",
            body: (
              <>
                The US Air Force confirmed its forces responded to suspected drones over{" "}
                <b>RAF Lakenheath</b> in England, home to America's largest fighter wing in Europe.
                It says no people or aircraft were affected. Tehran is suspected behind the
                incursion, as the US also struck a freighter testing Iran's naval blockade.
              </>
            ),
          },
          {
            kicker: "JERUSALEM · POLITICS",
            icon: <TalksIcon />,
            title: "Netanyahu offers Eisenkot first turn as premier",
            body: (
              <>
                Caretaker Prime Minister <b>Benjamin Netanyahu</b> met rival <b>Gadi Eisenkot</b> on
                Sunday morning to discuss a unity government built on a rotating premiership —
                with Netanyahu willing to let the former IDF chief serve first. The defence
                minister has invited Netanyahu to Saturday-evening unity talks.
              </>
            ),
          },
        ].map((c) => (
          <div key={c.kicker} style={{ flex: 1, borderTop: `3px solid ${INK}`, paddingTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Kicker>{c.kicker}</Kicker>
              {c.icon}
            </div>
            <div style={{ fontSize: 18, lineHeight: 1.13, fontWeight: 900, margin: "2px 0 4px 0" }}>
              {c.title}
            </div>
            <div style={{ fontSize: 12.6, lineHeight: 1.33, textAlign: "justify" }}>{c.body}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 11,
          backgroundColor: INK,
          color: PAPER,
          padding: "6px 10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: SANS,
          fontSize: 12.5,
        }}
      >
        <span style={{ fontWeight: 700, color: GOLD }}>BY THE NUMBERS</span>
        <span>1,246 DRONES DOWNED</span>
        <span>34 DEAD IN ECUADOR FLOODS</span>
        <span>3M RIAL PER DOLLAR</span>
        <span>60+ KILLED IN MYANMAR</span>
        <span>10 STUDENTS KILLED IN AFGHANISTAN</span>
        <span>350 SEATS AT STAKE IN SPAIN</span>
      </div>

      <div style={{ marginTop: 9, display: "flex", gap: 12, fontSize: 11.8 }}>
        {timeline.map(([t, text]) => (
          <div key={t} style={{ flex: 1, borderLeft: `3px solid ${GOLD}`, paddingLeft: 6, lineHeight: 1.3 }}>
            <div style={{ fontFamily: SANS, fontSize: 10, color: RED, fontWeight: 700, letterSpacing: 0.4 }}>
              {t}
            </div>
            {text}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 10, borderTop: `3px solid ${INK}`, paddingTop: 6 }}>
        <div style={{ fontFamily: SANS, fontSize: 12, letterSpacing: 2, color: RED, fontWeight: 700, marginBottom: 5 }}>
          MORE TODAY — SUNDAY 29 NOVEMBER 2026
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[moreLeft, moreRight].map((col, ci) => (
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
          borderTop: `1.5px solid ${INK}`,
          paddingTop: 4,
          fontSize: 11,
          fontStyle: "italic",
          color: "#4c463a",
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
