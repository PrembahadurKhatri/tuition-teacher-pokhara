/**
 * Areas of Pokhara Metropolitan City we cover, grouped into zones.
 * `near` names the dot on the illustrated map that stands in for areas too
 * small to have their own dot.
 */
export type Zone = "north" | "centre" | "lake" | "east";

export const ZONES: Zone[] = ["north", "centre", "lake", "east"];

export type Area = { slug: string; en: string; ne: string; zone: Zone; near: string };

const a = (slug: string, en: string, ne: string, zone: Zone, near = slug): Area => ({ slug, en, ne, zone, near });

export const AREAS: Area[] = [
  a("hemja", "Hemja", "हेम्जा", "north"),
  a("kaskikot", "Kaskikot", "कास्कीकोट", "north"),
  a("sarangkot", "Sarangkot", "सराङकोट", "north"),
  a("lamachaur", "Lamachaur", "लामाचौर", "north"),
  a("batulechaur", "Batulechaur", "बाटुलेचौर", "north"),
  a("bhalam", "Bhalam", "भलाम", "north"),

  a("bagar", "Bagar", "बगर", "centre"),
  a("bhimkalipatan", "Bhimkalipatan", "भीमकालीपाटन", "centre", "bagar"),
  a("mahendrapul", "Mahendrapul", "महेन्द्रपुल", "centre", "office"),
  a("new-road", "New Road", "न्युरोड", "centre", "office"),
  a("chipledhunga", "Chipledhunga", "चिप्लेढुंगा", "centre", "office"),
  a("nadipur", "Nadipur", "नदीपुर", "centre"),
  a("ramghat", "Ramghat", "रामघाट", "centre", "office"),
  a("srijana-chowk", "Srijana Chowk", "सृजनाचोक", "centre", "prithvi-chowk"),
  a("prithvi-chowk", "Prithvi Chowk", "पृथ्वीचोक", "centre"),
  a("amarsingh-chowk", "Amarsingh Chowk", "अमरसिंहचोक", "centre", "office"),
  a("matepani", "Matepani", "मातेपानी", "centre", "nadipur"),

  a("lakeside", "Lakeside", "लेकसाइड", "lake"),
  a("baidam", "Baidam", "बैदाम", "lake", "lakeside"),
  a("damside", "Damside", "डेमसाइड", "lake"),
  a("pardi", "Pardi", "पार्दी", "lake", "birauta"),
  a("birauta", "Birauta", "बिरौटा", "lake"),
  a("chhorepatan", "Chhorepatan", "छोरेपाटन", "lake"),
  a("pumdi-bhumdi", "Pumdi Bhumdi", "पुम्दीभुम्दी", "lake"),

  a("rambazar", "Rambazar", "रामबजार", "east"),
  a("kundahar", "Kundahar", "कुँडहर", "east", "rambazar"),
  a("chauthe", "Chauthe", "चौथे", "east"),
  a("talchowk", "Talchowk", "तालचोक", "east"),
  a("shishuwa", "Shishuwa", "शिशुवा", "east"),
  a("begnas", "Begnas", "बेगनास", "east", "shishuwa"),
];

export const ZONE_OF: Record<string, Zone> = Object.fromEntries(AREAS.map((x) => [x.slug, x.zone]));
