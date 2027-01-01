import type { Lang } from "@/lib/lang";

/**
 * Illustrated map of Pokhara: Phewa Lake, the Seti river, the main roads and
 * the areas we cover, placed roughly by their real positions
 * (lon 83.915–84.035, lat 28.17–28.295 mapped onto 300×420).
 */
type Place = { en: string; ne: string; x: number; y: number; side?: "left" | "right" };

const PLACES: Place[] = [
  { en: "Hemja", ne: "हेम्जा", x: 37, y: 50 },
  { en: "Lamachaur", ne: "लामाचौर", x: 127, y: 94 },
  { en: "Sarangkot", ne: "सराङकोट", x: 85, y: 165 },
  { en: "Bagar", ne: "बगर", x: 182, y: 181 },
  { en: "Nadipur", ne: "नदीपुर", x: 199, y: 212 },
  { en: "Chipledhunga", ne: "चिप्लेढुंगा", x: 177, y: 258, side: "left" },
  { en: "Prithvi Chowk", ne: "पृथ्वीचोक", x: 177, y: 296 },
  { en: "Lakeside", ne: "लेकसाइड", x: 110, y: 284 },
  { en: "Damside", ne: "डेमसाइड", x: 117, y: 316 },
  { en: "Birauta", ne: "बिरौटा", x: 127, y: 344 },
  { en: "Airport", ne: "विमानस्थल", x: 247, y: 322 },
];

const OFFICE = { x: 174, y: 243, en: ["Our office", "New Road"], ne: ["हाम्रो कार्यालय", "न्युरोड"] };

export function PokharaMap({ lang, label }: { lang: Lang; label: string }) {
  const name = (p: { en: string; ne: string }) => (lang === "ne" ? p.ne : p.en);
  return (
    <svg className="hl-map" viewBox="0 0 300 420" role="img" aria-label={label}>
      {/* hills */}
      <path className="hl-map__hill" d="M40 150C60 120 110 122 130 150S120 200 90 204S24 182 40 150Z" />
      <path className="hl-map__hill" d="M220 60C250 40 292 56 296 90S268 140 240 132S196 84 220 60Z" />
      <path className="hl-map__hill" d="M6 360C40 340 80 350 96 380S70 420 30 416S-12 384 6 360Z" />

      {/* Machhapuchhre on the northern horizon */}
      <g className="hl-map__peak" transform="translate(150 6)">
        <path d="M-34 26L-12 8L-4 14L6 0L14 12L34 26Z" />
        <path className="hl-map__snow" d="M-12 8L-4 14L6 0L14 12L8 11L2 15L-4 18L-8 14Z" />
        <text y="38" textAnchor="middle">
          {lang === "ne" ? "माछापुच्छ्रे ↑" : "Machhapuchhre ↑"}
        </text>
      </g>

      {/* Phewa Lake */}
      <path
        className="hl-map__lake"
        d="M14 282C24 262 52 252 78 258S108 270 113 286S104 306 84 304S52 298 36 306S8 300 14 282Z"
      />
      <text className="hl-map__water" x="56" y="284" textAnchor="middle">
        {lang === "ne" ? "फेवाताल" : "Phewa Lake"}
      </text>

      {/* Seti river */}
      <path className="hl-map__river" d="M206 0C200 50 204 90 196 130S186 200 194 240S212 300 206 350S222 400 230 420" />
      <text className="hl-map__water" transform="translate(209 116) rotate(82)">
        {lang === "ne" ? "सेती नदी" : "Seti River"}
      </text>

      {/* main roads */}
      <path className="hl-map__road" d="M20 46L60 60L100 80L127 94L150 140L170 200L180 236" />
      <path className="hl-map__road" d="M186 60L184 120L182 181L180 236L177 296L182 340L190 420" />
      <path className="hl-map__road" d="M110 300L117 316L150 306L177 296L210 304L247 322L300 336" />
      <path className="hl-map__road" d="M110 284L130 278L160 270L177 258" />
      <path className="hl-map__road hl-map__road--thin" d="M110 284L96 240L88 200L85 165" />
      <path className="hl-map__road hl-map__road--thin" d="M117 316L124 344L132 380" />

      {/* areas */}
      {PLACES.map((p) => {
        const left = p.side === "left";
        return (
          <g key={p.en} className="hl-map__place" transform={`translate(${p.x} ${p.y})`}>
            <circle r="4.5" />
            <text x={left ? -8 : 8} y="4" textAnchor={left ? "end" : "start"}>
              {name(p)}
            </text>
          </g>
        );
      })}

      {/* our office */}
      <g className="hl-map__office" transform={`translate(${OFFICE.x} ${OFFICE.y})`}>
        <circle className="hl-map__pulse" r="12" />
        <path d="M0 4C-5 -1 -8 -5 -8 -9A8 8 0 0 1 8 -9C8 -5 5 -1 0 4Z" transform="translate(0 -2)" />
        <circle cy="-11" r="3" className="hl-map__office-dot" />
        <text x="12" y="-9">
          {(lang === "ne" ? OFFICE.ne : OFFICE.en).map((line, i) => (
            <tspan key={line} x="12" dy={i === 0 ? 0 : 12}>
              {line}
            </tspan>
          ))}
        </text>
      </g>

      {/* north arrow */}
      <g className="hl-map__north" transform="translate(276 396)">
        <path d="M0 -12L6 4L0 0L-6 4Z" />
        <text y="16" textAnchor="middle">
          N
        </text>
      </g>
    </svg>
  );
}
