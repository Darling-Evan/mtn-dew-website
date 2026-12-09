export function siteAssetPath(src: string): string {
  return src.startsWith("/") && !src.startsWith("//")
    ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`
    : src;
}

export const HIDE_CHROME_PATHS = new Set([
  "/flavors/pitch-black",
  "/flavors/baja-blast",
  "/flavors/dew-usa",
  "/liquor/baja-blast-mix",
]);

export const TRANSPARENT_NAV_PATHS = new Set([
  "/flavors",
  "/amp",
  "/rise-energy",
  "/kickstart",
  "/game-fuel",
]);

export const CONTACT_EMAIL = "snaggysum1@gmail.com";
