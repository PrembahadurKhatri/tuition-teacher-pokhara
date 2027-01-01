import type { Lang } from "@/lib/lang";

/**
 * Illustrated map of Pokhara Metropolitan City, from Hemja and Kaskikot in the
 * north-west to Lekhnath, Begnas and Rupa in the east, with the Annapurna range
 * and Machhapuchhre along the top. Positions follow real latitude/longitude
 * (lon 83.89–84.15, lat 28.13–28.30) at one scale, nudged a little so labels
 * do not collide.
 */
type Place = { en: string; ne: string; x: number; y: number; side?: "left" };

const PLACES: Place[] = [
  { en: "Kaskikot", ne: "कास्कीकोट", x: 44, y: 150 },
  { en: "Hemja", ne: "हेम्जा", x: 131, y: 96 },
  { en: "Sarangkot", ne: "सराङकोट", x: 172, y: 224 },
  { en: "Lamachaur", ne: "लामाचौर", x: 224, y: 165 },
  { en: "Batulechaur", ne: "बाटुलेचौर", x: 283, y: 205 },
  { en: "Bhalam", ne: "भलाम", x: 350, y: 160 },
  { en: "Bagar", ne: "बगर", x: 291, y: 244 },
  { en: "Nadipur", ne: "नदीपुर", x: 336, y: 262 },
  { en: "Lakeside", ne: "लेकसाइड", x: 196, y: 318 },
  { en: "Prithvi Chowk", ne: "पृथ्वीचोक", x: 302, y: 340 },
  { en: "Damside", ne: "डेमसाइड", x: 221, y: 362 },
  { en: "Pumdi Bhumdi", ne: "पुम्दीभुम्दी", x: 150, y: 378, side: "left" },
  { en: "Chhorepatan", ne: "छोरेपाटन", x: 196, y: 404, side: "left" },
  { en: "Birauta", ne: "बिरौटा", x: 250, y: 398 },
  { en: "Rambazar", ne: "रामबजार", x: 335, y: 420 },
  { en: "Chauthe", ne: "चौथे", x: 420, y: 402 },
  { en: "Talchowk", ne: "तालचोक", x: 520, y: 368 },
  { en: "Shishuwa", ne: "शिशुवा", x: 600, y: 346 },
];

/** Every area shown as a chip next to the map (more than fit on the map itself). */
export const AREAS: { en: string; ne: string }[] = [
  { en: "Lakeside", ne: "लेकसाइड" },
  { en: "Baidam", ne: "बैदाम" },
  { en: "Damside", ne: "डेमसाइड" },
  { en: "Pardi", ne: "पार्दी" },
  { en: "Birauta", ne: "बिरौटा" },
  { en: "Chhorepatan", ne: "छोरेपाटन" },
  { en: "Pumdi Bhumdi", ne: "पुम्दीभुम्दी" },
  { en: "Sarangkot", ne: "सराङकोट" },
  { en: "Kaskikot", ne: "कास्कीकोट" },
  { en: "Hemja", ne: "हेम्जा" },
  { en: "Lamachaur", ne: "लामाचौर" },
  { en: "Batulechaur", ne: "बाटुलेचौर" },
  { en: "Bhalam", ne: "भलाम" },
  { en: "Bagar", ne: "बगर" },
  { en: "Bhimkalipatan", ne: "भीमकालीपाटन" },
  { en: "Mahendrapul", ne: "महेन्द्रपुल" },
  { en: "New Road", ne: "न्युरोड" },
  { en: "Chipledhunga", ne: "चिप्लेढुंगा" },
  { en: "Nadipur", ne: "नदीपुर" },
  { en: "Ramghat", ne: "रामघाट" },
  { en: "Srijana Chowk", ne: "सृजनाचोक" },
  { en: "Prithvi Chowk", ne: "पृथ्वीचोक" },
  { en: "Amarsingh Chowk", ne: "अमरसिंहचोक" },
  { en: "Matepani", ne: "मातेपानी" },
  { en: "Rambazar", ne: "रामबजार" },
  { en: "Kundahar", ne: "कुँडहर" },
  { en: "Chauthe", ne: "चौथे" },
  { en: "Talchowk", ne: "तालचोक" },
  { en: "Shishuwa", ne: "शिशुवा" },
  { en: "Begnas", ne: "बेगनास" },
];

const OFFICE = { x: 282, y: 300, en: ["Our office", "New Road"], ne: ["हाम्रो कार्यालय", "न्युरोड"] };

export function PokharaMap({ lang, label }: { lang: Lang; label: string }) {
  const name = (p: { en: string; ne: string }) => (lang === "ne" ? p.ne : p.en);
  const ne = lang === "ne";
  return (
    <svg className="hl-map" viewBox="0 0 760 560" role="img" aria-label={label}>
      {/* valley hills */}
      <path className="hl-map__hill" d="M20 200C60 160 150 170 190 210S170 280 110 282S-10 250 20 200Z" />
      <path className="hl-map__hill" d="M380 120C430 90 520 110 540 160S500 250 440 240S340 160 380 120Z" />
      <path className="hl-map__hill" d="M40 430C90 400 160 420 170 470S120 540 60 530S0 470 40 430Z" />
      <path className="hl-map__hill" d="M620 180C670 160 740 190 745 240S700 300 650 290S580 210 620 180Z" />

      {/* Annapurna range with Machhapuchhre */}
      <g className="hl-map__range">
        <path className="hl-map__range-far" d="M0 72L40 40L70 48L110 18L150 38L180 30L230 42L270 24L320 40L360 20L400 14L440 34L480 22L520 36L560 16L600 30L640 20L690 38L730 26L760 34V72Z" />
        <path d="M0 74L26 56L58 34L84 48L118 14L148 42L170 36L186 40L200 0L214 30L236 24L266 52L300 30L334 50L368 26L394 12L424 42L462 34L498 52L536 32L578 14L614 42L650 32L690 50L730 38L760 52V74Z" />
        <path
          className="hl-map__snow"
          d="M104 28L118 14L132 30L124 27L117 34L111 27ZM189 26L200 0L211 26L205 23L200 32L195 23ZM380 24L394 12L408 28L400 26L393 33L387 26ZM564 26L578 14L592 28L585 26L578 33L571 26ZM356 34L368 26L378 36L371 35L367 40Z"
        />
        <text x="200" y="66" textAnchor="middle">
          {ne ? "माछापुच्छ्रे" : "Machhapuchhre"}
        </text>
        <text x="560" y="66" textAnchor="middle">
          {ne ? "अन्नपूर्ण हिमशृङ्खला" : "Annapurna Range"}
        </text>
      </g>

      {/* lakes */}
      <path className="hl-map__lake" d="M102 322C104 300 130 288 158 292S190 300 188 316S176 338 160 346S128 368 112 358S100 340 102 322Z" />
      <text className="hl-map__water" x="146" y="326" textAnchor="middle">
        {ne ? "फेवाताल" : "Phewa Lake"}
      </text>
      <path className="hl-map__lake" d="M596 430C600 414 624 408 642 416S660 440 648 452S616 462 604 452S592 442 596 430Z" />
      <text className="hl-map__water" x="626" y="438" textAnchor="middle">
        {ne ? "बेगनास" : "Begnas"}
      </text>
      <path className="hl-map__lake" d="M650 506C656 494 676 494 684 504S688 528 676 534S648 522 650 506Z" />
      <text className="hl-map__water" x="668" y="552" textAnchor="middle">
        {ne ? "रुपाताल" : "Rupa Lake"}
      </text>

      {/* Seti river */}
      <path className="hl-map__river" d="M336 72C330 110 318 150 304 196S312 258 318 300S330 350 318 400S296 480 288 560" />
      <text className="hl-map__water" transform="translate(300 462) rotate(100)">
        {ne ? "सेती नदी" : "Seti River"}
      </text>

      {/* highways */}
      <path className="hl-map__road" d="M302 340L360 350L420 360L520 368L600 372L680 378L760 384" />
      <path className="hl-map__road" d="M302 340L282 300L291 244L262 204L224 165L131 96L40 74" />
      <path className="hl-map__road" d="M302 340L270 372L250 398L196 404L180 470L172 560" />
      <path className="hl-map__road" d="M282 300L240 312L196 318L221 362L250 398" />
      {/* local roads */}
      <path className="hl-map__road hl-map__road--thin" d="M196 318L184 270L172 224L110 190L44 150" />
      <path className="hl-map__road hl-map__road--thin" d="M291 244L283 205L350 160" />
      <path className="hl-map__road hl-map__road--thin" d="M282 300L336 262" />
      <path className="hl-map__road hl-map__road--thin" d="M330 352L335 420" />
      <path className="hl-map__road hl-map__road--thin" d="M360 350L420 402" />
      <path className="hl-map__road hl-map__road--thin" d="M600 372L600 346M600 372L616 416" />

      {/* areas */}
      {PLACES.map((p) => {
        const left = p.side === "left";
        return (
          <g key={p.en} className="hl-map__place" transform={`translate(${p.x} ${p.y})`}>
            <circle r="5" />
            <text x={left ? -10 : 10} y="4.5" textAnchor={left ? "end" : "start"}>
              {name(p)}
            </text>
          </g>
        );
      })}

      {/* airport */}
      <g className="hl-map__airport" transform="translate(372 380)">
        <path d="M0 -8L2 -2L9 1L9 3L2 2L1 7L3 9L3 10L0 9L-3 10L-3 9L-1 7L-2 2L-9 3L-9 1L-2 -2Z" />
        <text x="13" y="4">{ne ? "विमानस्थल" : "Airport"}</text>
      </g>

      {/* our office */}
      <g className="hl-map__office" transform={`translate(${OFFICE.x} ${OFFICE.y})`}>
        <circle className="hl-map__pulse" r="16" />
        <path d="M0 5C-7 -1 -10 -6 -10 -11A10 10 0 0 1 10 -11C10 -6 7 -1 0 5Z" transform="translate(0 -3)" />
        <circle cy="-14" r="3.5" className="hl-map__office-dot" />
        <text x="14" y="-12">
          {(ne ? OFFICE.ne : OFFICE.en).map((line, i) => (
            <tspan key={line} x="14" dy={i === 0 ? 0 : 14}>
              {line}
            </tspan>
          ))}
        </text>
      </g>

      {/* north arrow */}
      <g className="hl-map__north" transform="translate(730 520)">
        <path d="M0 -14L7 5L0 0L-7 5Z" />
        <text y="20" textAnchor="middle">
          N
        </text>
      </g>
    </svg>
  );
}
