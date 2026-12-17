// Illustrated product images for the menu, drawn as SVG so every item gets a picture without a photo shoot.
// Drinks are all served in the white cup from the logo; bagels and muffins are drawn per flavor.

export type Bits = { color: string; n: number; shape: "dot" | "seed" | "flake" | "chunk" | "raisin" };

export type DrinkArt = {
  kind: "drink";
  liquid: string; // color of the drink's surface
  crema?: boolean; // golden espresso crema
  art?: boolean; // latte-art heart in microfoam
  foam?: boolean; // tall cappuccino-style foam cap
  swirl?: string; // logo-style swirl on the surface in this color
  shot?: boolean; // espresso shot poured into the middle ("dirty")
  ice?: boolean;
  frozen?: string; // blended slush dome in this color
  whip?: boolean; // scratch whipped cream
  drizzle?: string;
  dust?: string; // cinnamon or cocoa dusting
  straw?: string;
  steam?: boolean;
  teabag?: boolean;
  fruit?: "lemon" | "strawberry";
  small?: boolean; // 6 oz drinks and shots
};

export type BagelArt = { kind: "bagel"; dough: string; bits?: Bits[]; cheese?: string; swirl?: string; small?: boolean };
export type MuffinArt = { kind: "muffin"; top: string; liner: string; bits?: Bits[]; crumb?: string };
export type SandwichArt = { kind: "sandwich"; bun: string; seeds?: string };
export type DanishArt = { kind: "danish"; filling: string; dough?: string };
export type Art = DrinkArt | BagelArt | MuffinArt | SandwichArt | DanishArt;

const CUP_LINE = "#DCCBC6";
const CUP_SHADE = "#F1E7E3";

// Small seeded random generator so toppings land in the same place on every build.
function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function Bit({ b, x, y, r }: { b: Bits; x: number; y: number; r: () => number }) {
  const rot = Math.round(r() * 180);
  switch (b.shape) {
    case "dot":
      return <circle cx={x} cy={y} r={1.1 + r() * 0.6} fill={b.color} />;
    case "seed":
      return <ellipse cx={x} cy={y} rx={2.4} ry={1.1} fill={b.color} transform={`rotate(${rot} ${x} ${y})`} />;
    case "flake":
      return <rect x={x - 2.5} y={y - 1.5} width={5} height={3} rx={1} fill={b.color} transform={`rotate(${rot} ${x} ${y})`} />;
    case "raisin":
      return <ellipse cx={x} cy={y} rx={3} ry={2} fill={b.color} transform={`rotate(${rot} ${x} ${y})`} />;
    default:
      return <circle cx={x} cy={y} r={2.2 + r() * 1.6} fill={b.color} />;
  }
}

function Backdrop() {
  return <ellipse cx="100" cy="82" rx="90" ry="68" fill="#E6392D" fillOpacity="0.09" stroke="#5C2D91" strokeOpacity="0.18" strokeWidth="3" />;
}

function Drink({ a, seed }: { a: DrinkArt; seed: string }) {
  const r = rng(seed);
  const surfaceDots = (color: string, n: number, rx: number, ry: number, cy: number) =>
    Array.from({ length: n }, (_, i) => {
      const t = Math.sqrt(r()) * 0.9;
      const th = r() * Math.PI * 2;
      return <circle key={i} cx={100 + Math.cos(th) * rx * t} cy={cy + Math.sin(th) * ry * t} r={0.9 + r() * 0.7} fill={color} opacity={0.75} />;
    });
  const whipTop = a.frozen ? 34 : 50;

  return (
    <>
      <Backdrop />
      <g transform={a.small ? "translate(100 132) scale(0.72) translate(-100 -132)" : undefined}>
        {a.steam && (
          <g fill="none" stroke="#9E7B7A" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round">
            <path d="M82 44 C74 34 90 28 82 16" />
            <path d="M100 40 C92 28 108 22 100 8" />
            <path d="M118 44 C110 34 126 28 118 16" />
          </g>
        )}
        <ellipse cx="100" cy="136" rx="50" ry="6" fill="#2B1414" opacity="0.12" />
        {/* handle */}
        <path d="M156 74 C188 68 190 106 146 114" fill="none" stroke={CUP_LINE} strokeWidth="13" strokeLinecap="round" />
        <path d="M156 74 C188 68 190 106 146 114" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        {/* body, flared like the cups in the logo */}
        <path d="M36 62 C38 102 60 128 80 131 L120 131 C140 128 162 102 164 62 Z" fill="#FFFFFF" stroke={CUP_LINE} strokeWidth="2" />
        <path d="M164 62 C162 102 140 128 120 131 L112 131 C132 124 151 100 153 62 Z" fill={CUP_SHADE} />
        <path d="M50 70 C52 92 62 110 74 120" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
        <ellipse cx="100" cy="131" rx="24" ry="3.5" fill={CUP_SHADE} />
        {/* rim and drink */}
        <ellipse cx="100" cy="62" rx="64" ry="14" fill="#FFFFFF" stroke={CUP_LINE} strokeWidth="2" />
        <ellipse cx="100" cy="63" rx="58" ry="10.5" fill={a.liquid} />
        {a.crema && (
          <>
            <ellipse cx="100" cy="63" rx="55" ry="9.5" fill="#B9763F" />
            <ellipse cx="96" cy="62" rx="30" ry="5" fill="#D29A5B" opacity="0.8" />
            {surfaceDots("#7A4422", 14, 50, 8, 63)}
          </>
        )}
        {a.art && (
          <>
            <ellipse cx="100" cy="63" rx="55" ry="9.5" fill="#FFFFFF" opacity="0.12" />
            <path d="M100 70 C86 64 80 58 88 55 C93 53 98 56 100 59 C102 56 107 53 112 55 C120 58 114 64 100 70 Z" fill="#FBF1E4" />
            <path d="M100 59 L100 70" stroke={a.liquid} strokeWidth="1.2" />
          </>
        )}
        {a.swirl && <path d="M70 64 C70 56 96 54 106 59 C114 63 104 68 96 66 C90 64 94 60 100 61" fill="none" stroke={a.swirl} strokeWidth="3.5" strokeLinecap="round" />}
        {a.shot && (
          <>
            <ellipse cx="100" cy="63" rx="17" ry="4.5" fill="#4A2414" />
            <ellipse cx="100" cy="62.5" rx="9" ry="2.4" fill="#2E140A" />
          </>
        )}
        {a.foam && (
          <>
            <path d="M42 63 C46 44 154 44 158 63 C150 72 50 72 42 63 Z" fill="#FBF3E8" stroke="#EADCCD" strokeWidth="1.5" />
            <ellipse cx="94" cy="54" rx="26" ry="4" fill="#FFFFFF" opacity="0.8" />
          </>
        )}
        {a.ice && (
          <g stroke="#FFFFFF" strokeWidth="1.5">
            <rect x="62" y="54" width="18" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.55" transform="rotate(-14 71 61)" />
            <rect x="88" y="52" width="17" height="13" rx="4" fill="#FFFFFF" fillOpacity="0.5" transform="rotate(10 96 58)" />
            <rect x="112" y="56" width="16" height="12" rx="4" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-6 120 62)" />
          </g>
        )}
        {a.straw && (
          <>
            <line x1="122" y1="62" x2="146" y2="6" stroke={a.straw} strokeWidth="8" strokeLinecap="round" />
            <line x1="125" y1="56" x2="144" y2="12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          </>
        )}
        {a.frozen && (
          <>
            <path d="M40 64 C36 46 56 34 74 36 C84 24 118 24 128 36 C146 34 166 46 160 64 C150 74 50 74 40 64 Z" fill={a.frozen} />
            <path d="M58 46 C66 38 80 38 86 40" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
            {Array.from({ length: 26 }, (_, i) => {
              const x = 50 + r() * 100;
              const y = 40 + r() * 28;
              return <circle key={i} cx={x} cy={y} r={0.9 + r()} fill="#FFFFFF" opacity={0.35} />;
            })}
          </>
        )}
        {a.whip && (
          <g transform={`translate(0 ${whipTop - 50})`}>
            <path
              d="M50 62 C42 52 54 42 66 44 C66 32 84 26 94 32 C100 18 124 22 126 34 C138 30 156 40 150 52 C158 56 154 64 148 64 C130 68 70 68 50 62 Z"
              fill="#FFFBF5"
              stroke="#EADCCD"
              strokeWidth="1.5"
            />
            <path d="M66 52 C80 46 92 50 98 44 M104 40 C112 36 120 42 126 38 M84 60 C100 56 118 60 136 54" fill="none" stroke="#EADCCD" strokeWidth="1.5" strokeLinecap="round" />
            {a.drizzle && (
              <path d="M58 52 L74 40 L80 56 L96 30 L104 54 L118 32 L124 56 L140 42 L144 56" fill="none" stroke={a.drizzle} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            )}
          </g>
        )}
        {a.dust && surfaceDots(a.dust, 22, a.whip || a.frozen ? 40 : 46, a.whip || a.frozen ? 8 : 7, a.whip ? whipTop - 6 : a.foam ? 55 : 62)}
        {a.drizzle && !a.whip && <path d="M66 62 C80 56 90 66 104 60 C116 56 124 64 136 60" fill="none" stroke={a.drizzle} strokeWidth="2.5" strokeLinecap="round" />}
        {a.teabag && (
          <>
            <path d="M74 62 C66 50 50 50 44 58 L36 92" fill="none" stroke="#9E7B7A" strokeWidth="1.2" />
            <rect x="27" y="90" width="18" height="15" rx="2" fill="#F4B02A" stroke="#C98B12" strokeWidth="1" />
            <rect x="31" y="94" width="10" height="2" rx="1" fill="#FFFFFF" opacity="0.7" />
          </>
        )}
        {a.fruit === "lemon" && (
          <g transform="translate(150 50)">
            <circle r="14" fill="#F4D03F" stroke="#E0B21F" strokeWidth="2" />
            <circle r="10" fill="#FBE98A" />
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <line key={d} x1="0" y1="0" x2={Math.cos((d * Math.PI) / 180) * 10} y2={Math.sin((d * Math.PI) / 180) * 10} stroke="#F4D03F" strokeWidth="1.5" />
            ))}
          </g>
        )}
        {a.fruit === "strawberry" && (
          <g transform="translate(148 40) rotate(18)">
            <path d="M0 -10 C12 -12 16 0 10 10 C6 18 -6 18 -10 10 C-16 0 -12 -12 0 -10 Z" fill="#E6392D" />
            {[[-4, -2], [4, -3], [0, 4], [-5, 8], [5, 8]].map(([x, y]) => (
              <ellipse key={`${x}${y}`} cx={x} cy={y} rx="0.9" ry="1.4" fill="#FBE98A" />
            ))}
            <path d="M-8 -11 L-2 -8 L0 -15 L2 -8 L8 -11 L4 -6 L-4 -6 Z" fill="#3E8E41" />
          </g>
        )}
      </g>
    </>
  );
}

function Bagel({ a, seed }: { a: BagelArt; seed: string }) {
  const r = rng(seed);
  const s = a.small ? 0.86 : 1;
  const RX = 66 * s;
  const RY = 38 * s;
  const ring = () => {
    const th = r() * Math.PI * 2;
    const t = 0.42 + r() * 0.48;
    return [100 + Math.cos(th) * RX * t, 90 + Math.sin(th) * RY * t] as const;
  };
  return (
    <>
      <Backdrop />
      <ellipse cx="100" cy="112" rx="88" ry="30" fill="#FFFFFF" stroke="#E4CBC7" strokeWidth="2" />
      <ellipse cx="100" cy="112" rx="70" ry="22" fill="none" stroke="#F1E3DF" strokeWidth="2" />
      <ellipse cx="100" cy="102" rx={RX} ry={RY} fill="#2B1414" opacity="0.1" />
      {/* side of the bagel, then the top */}
      <ellipse cx="100" cy="98" rx={RX} ry={RY} fill="#9A5A26" />
      <ellipse cx="100" cy="90" rx={RX} ry={RY} fill={a.dough} />
      <ellipse cx="100" cy="86" rx={RX * 0.72} ry={RY * 0.62} fill="#FFFFFF" opacity="0.16" />
      {a.swirl && (
        <g fill="none" stroke={a.swirl} strokeWidth="3" strokeLinecap="round" opacity="0.8">
          <ellipse cx="100" cy="90" rx={RX * 0.62} ry={RY * 0.62} strokeDasharray="40 16" />
          <ellipse cx="100" cy="90" rx={RX * 0.8} ry={RY * 0.8} strokeDasharray="30 22" />
        </g>
      )}
      {a.cheese &&
        Array.from({ length: 7 }, (_, i) => {
          const [x, y] = ring();
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={7 + r() * 5} ry={3.5 + r() * 2} fill={a.cheese} opacity="0.9" />
              <circle cx={x + 2} cy={y} r={1.6} fill="#9A5A26" opacity="0.7" />
            </g>
          );
        })}
      {a.bits?.flatMap((b, bi) =>
        Array.from({ length: b.n }, (_, i) => {
          const [x, y] = ring();
          return <Bit key={`${bi}-${i}`} b={b} x={x} y={y} r={r} />;
        }),
      )}
      {/* hole */}
      <ellipse cx="100" cy="91" rx={17 * s} ry={9 * s} fill="#7A4422" />
      <ellipse cx="100" cy="94" rx={15 * s} ry={7 * s} fill="#FFFFFF" />
    </>
  );
}

function Muffin({ a, seed }: { a: MuffinArt; seed: string }) {
  const r = rng(seed);
  const dome = () => {
    for (;;) {
      const x = 56 + r() * 88;
      const y = 46 + r() * 50;
      if (((x - 100) / 44) ** 2 + ((y - 74) / 24) ** 2 < 1) return [x, y] as const;
    }
  };
  return (
    <>
      <Backdrop />
      <ellipse cx="100" cy="142" rx="46" ry="6" fill="#2B1414" opacity="0.12" />
      {/* paper liner */}
      <path d="M56 94 L70 140 L130 140 L144 94 Z" fill={a.liner} />
      {[64, 74, 84, 94, 104, 114, 124, 134].map((x) => (
        <line key={x} x1={x} y1="96" x2={70 + ((x - 56) / 88) * 60} y2="140" stroke="#000000" strokeOpacity="0.12" strokeWidth="2" />
      ))}
      {/* top */}
      <path d="M50 98 C38 90 44 66 62 62 C68 42 94 34 108 42 C128 34 158 52 152 72 C164 80 160 98 146 100 C120 106 80 106 50 98 Z" fill={a.top} />
      <path d="M50 98 C80 106 120 106 146 100 C140 106 60 108 50 98 Z" fill="#000000" opacity="0.15" />
      <path d="M64 66 C70 52 86 46 98 48" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.22" />
      {a.crumb &&
        Array.from({ length: 30 }, (_, i) => {
          const [x, y] = dome();
          return <circle key={i} cx={x} cy={y - 2} r={2.5 + r() * 3} fill={a.crumb} stroke="#000000" strokeOpacity="0.08" />;
        })}
      {a.bits?.flatMap((b, bi) =>
        Array.from({ length: b.n }, (_, i) => {
          const [x, y] = dome();
          return <Bit key={`${bi}-${i}`} b={b} x={x} y={y} r={r} />;
        }),
      )}
    </>
  );
}

function Sandwich({ a, seed }: { a: SandwichArt; seed: string }) {
  const r = rng(seed);
  return (
    <>
      <Backdrop />
      <ellipse cx="100" cy="128" rx="88" ry="24" fill="#FFFFFF" stroke="#E4CBC7" strokeWidth="2" />
      <ellipse cx="100" cy="126" rx="62" ry="9" fill="#2B1414" opacity="0.12" />
      {/* bottom half */}
      <path d="M40 112 C40 124 160 124 160 112 L160 104 L40 104 Z" fill="#9A5A26" />
      <ellipse cx="100" cy="104" rx="60" ry="9" fill="#F3D9A8" />
      {/* sausage patty, egg, cheese */}
      <ellipse cx="100" cy="98" rx="58" ry="8" fill="#8A4A2A" />
      <path d="M38 92 C50 84 70 96 84 88 C96 82 112 94 126 86 C140 80 156 90 164 90 C162 98 40 100 38 92 Z" fill="#FFF8EC" />
      <ellipse cx="96" cy="89" rx="16" ry="4" fill="#F4B02A" />
      <path d="M44 86 L156 86 L150 96 L142 86 L120 98 L104 86 L84 96 L66 86 L54 94 Z" fill="#F2C14E" />
      {/* top half */}
      <path d="M40 86 C40 52 160 52 160 86 C150 92 50 92 40 86 Z" fill={a.bun} />
      <path d="M58 70 C68 60 86 56 100 57" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
      {a.seeds &&
        Array.from({ length: 22 }, (_, i) => {
          const x = 52 + r() * 96;
          const y = 64 + r() * 20;
          return <ellipse key={i} cx={x} cy={y} rx={4 + r() * 4} ry={2 + r() * 1.5} fill={a.seeds} opacity="0.85" />;
        })}
    </>
  );
}

function Danish({ a, seed }: { a: DanishArt; seed: string }) {
  const r = rng(seed);
  const dough = a.dough ?? "#D99A4E";
  return (
    <>
      <Backdrop />
      <ellipse cx="100" cy="116" rx="86" ry="28" fill="#FFFFFF" stroke="#E4CBC7" strokeWidth="2" />
      <ellipse cx="100" cy="108" rx="58" ry="26" fill="#2B1414" opacity="0.1" />
      {/* flaky pastry ring */}
      <ellipse cx="100" cy="100" rx="58" ry="30" fill="#A8642A" />
      <ellipse cx="100" cy="96" rx="58" ry="30" fill={dough} />
      {[0.86, 0.7].map((t) => (
        <ellipse key={t} cx="100" cy="96" rx={58 * t} ry={30 * t} fill="none" stroke="#A8642A" strokeWidth="2" strokeDasharray="22 10" opacity="0.6" />
      ))}
      {/* filling and icing */}
      <ellipse cx="100" cy="95" rx="26" ry="13" fill={a.filling} />
      <ellipse cx="94" cy="91" rx="10" ry="4" fill="#FFFFFF" opacity="0.3" />
      <path
        d={`M52 ${84 + r() * 6} C70 104 82 74 100 ${98 + r() * 6} C116 116 130 78 148 ${92 + r() * 6}`}
        fill="none"
        stroke="#FFFBF5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M60 106 C76 90 90 116 108 100 C124 88 134 108 144 102" fill="none" stroke="#FFFBF5" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

const ART = { drink: Drink, bagel: Bagel, muffin: Muffin, sandwich: Sandwich, danish: Danish } as const;

export function ProductArt({ art, name, className }: { art: Art; name: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 160" role="img" aria-label={`Illustration of ${name}`} className={className}>
      {(() => {
        const C = ART[art.kind] as (p: { a: Art; seed: string }) => React.JSX.Element;
        return <C a={art} seed={name} />;
      })()}
    </svg>
  );
}
