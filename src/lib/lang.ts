/** Shared between server and client: the language cookie and digit helper. */
export type Lang = "en" | "ne";
export const LANG_COOKIE = "ttp_lang";

export const toNepaliDigits = (s: string) => s.replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);
