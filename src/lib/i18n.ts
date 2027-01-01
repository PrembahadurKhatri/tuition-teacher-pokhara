import { cookies } from "next/headers";
import { LANG_COOKIE, type Lang } from "./lang";

export type { Lang } from "./lang";

/** The visitor's chosen language for the public pages (English by default). */
export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "ne" ? "ne" : "en";
}
