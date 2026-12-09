import { assertEquals } from "@std/assert";
import {
  currentSeason,
  newYearAt,
  seasonAt,
  seasonForDay,
} from "@/services/season.ts";

Deno.test("seasonForDay: christmas runs from 10 up to and including 30 December", () => {
  assertEquals(seasonForDay(12, 9), null);
  assertEquals(seasonForDay(12, 10), "xmas");
  assertEquals(seasonForDay(12, 25), "xmas");
  assertEquals(seasonForDay(12, 30), "xmas");
});

Deno.test("seasonForDay: new year's runs from 31 December up to and including 8 January", () => {
  assertEquals(seasonForDay(12, 31), "newyear");
  assertEquals(seasonForDay(1, 1), "newyear");
  assertEquals(seasonForDay(1, 8), "newyear");
  assertEquals(seasonForDay(1, 9), null);
  assertEquals(seasonForDay(11, 20), null);
});

Deno.test("seasonAt: judges the day in Amsterdam, not UTC", () => {
  // 23:30 UTC on 9 Dec is already 00:30 on 10 Dec in Amsterdam.
  assertEquals(seasonAt(new Date("2026-12-09T23:30:00Z")), "xmas");
  // 23:30 UTC on 30 Dec is 00:30 on New Year's Eve in Amsterdam.
  assertEquals(seasonAt(new Date("2026-12-30T23:30:00Z")), "newyear");
  // 23:30 UTC on 8 Jan is already 9 Jan in Amsterdam.
  assertEquals(seasonAt(new Date("2027-01-08T23:30:00Z")), null);
});

Deno.test("currentSeason: ?season= previews a theme, or turns it off", () => {
  const xmasDay = new Date("2026-12-20T12:00:00Z");
  const july = new Date("2026-07-01T12:00:00Z");
  const url = (q: string) => new URL(`http://x/${q}`);

  assertEquals(currentSeason(url(""), xmasDay), "xmas");
  assertEquals(currentSeason(url(""), july), null);
  assertEquals(currentSeason(url("?season=newyear"), july), "newyear");
  assertEquals(currentSeason(url("?season=none"), xmasDay), null);
  assertEquals(currentSeason(url("?season=bogus"), july), null);
});

Deno.test("newYearAt: welcomes next year on the 31st and this year in January", () => {
  assertEquals(newYearAt(new Date("2026-12-31T12:00:00Z")), 2027);
  assertEquals(newYearAt(new Date("2027-01-01T12:00:00Z")), 2027);
  assertEquals(newYearAt(new Date("2027-01-08T12:00:00Z")), 2027);
  // 23:30 UTC on 31 Dec is already 2027 in Amsterdam.
  assertEquals(newYearAt(new Date("2026-12-31T23:30:00Z")), 2027);
});
