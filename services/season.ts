/**
 * Seasonal themes: the app dresses up for Christmas (10–30 December) and for
 * the turn of the year (31 December up to and including 8 January). The season is set as
 * `data-season` on <html>; everything visual lives in assets/styles.css.
 */
export type Season = "xmas" | "newyear";

const SEASONS: readonly Season[] = ["xmas", "newyear"];

/** The team is in the Netherlands, so the calendar day is Amsterdam's, not the server's. */
const TIME_ZONE = "Europe/Amsterdam";

/** The season for a calendar day; `month` is 1–12. */
export function seasonForDay(month: number, day: number): Season | null {
  if (month === 12 && day === 31) return "newyear";
  if (month === 1 && day <= 8) return "newyear";
  if (month === 12 && day >= 10) return "xmas";
  return null;
}

/** The calendar date in Amsterdam at a moment in time; `month` is 1–12. */
function amsterdamDate(
  now: Date,
): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const part = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return { year: part("year"), month: part("month"), day: part("day") };
}

/** The season at a moment in time, judged by the date in Amsterdam. */
export function seasonAt(now: Date): Season | null {
  const { month, day } = amsterdamDate(now);
  return seasonForDay(month, day);
}

/** The year being welcomed: next year on New Year's Eve, this year in January. */
export function newYearAt(now: Date): number {
  const { year, month } = amsterdamDate(now);
  return month === 12 ? year + 1 : year;
}

/**
 * The season to show: `?season=xmas|newyear|none` previews one any day of the
 * year, otherwise it follows the calendar.
 */
export function currentSeason(url: URL, now = new Date()): Season | null {
  const preview = url.searchParams.get("season");
  if (preview === "none") return null;
  if (SEASONS.includes(preview as Season)) return preview as Season;
  return seasonAt(now);
}
